// chatbot.js — Conversation Controller & UI Renderer
// State machine: GREETING → COLLECTING → CLARIFYING → ANALYZING → RESULTS → IDLE

import {
  extractSymptoms,
  getRedFlags,
  analyseSymptoms,
  needsClarification,
  getNextClarifyingQuestion,
  assessOverallRisk,
  resetClarifying,
} from './aiEngine.js';

// ─── State ────────────────────────────────────────────────────────────────────
let state = 'GREETING';
let collectedSymptoms = [];
let rawInputHistory = [];
let clarifyCount = 0;
const MAX_CLARIFY = 2; // Maximum rounds of clarification before we proceed anyway

// ─── DOM references ───────────────────────────────────────────────────────────
const chatMessages   = document.getElementById('chat-messages');
const userInput      = document.getElementById('user-input');
const btnSend        = document.getElementById('btn-send');
const btnNewSession  = document.getElementById('btn-new-session');

// ─── Utility: scroll to bottom ────────────────────────────────────────────────
function scrollToBottom() {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ─── Render: User message bubble ─────────────────────────────────────────────
function renderUserMessage(text) {
  const row = document.createElement('div');
  row.className = 'message-row user';
  row.innerHTML = `
    <div class="avatar user-avatar" aria-hidden="true">You</div>
    <div class="bubble user-bubble" role="text">${escapeHtml(text)}</div>
  `;
  chatMessages.appendChild(row);
  scrollToBottom();
}

// ─── Render: AI message bubble ────────────────────────────────────────────────
function renderAIMessage(htmlContent) {
  const row = document.createElement('div');
  row.className = 'message-row ai';
  row.innerHTML = `
    <div class="avatar ai-avatar" aria-hidden="true">AI</div>
    <div class="bubble ai-bubble" role="text">${htmlContent}</div>
  `;
  chatMessages.appendChild(row);
  scrollToBottom();
}

// ─── Render: Typing indicator ─────────────────────────────────────────────────
function showTypingIndicator() {
  const row = document.createElement('div');
  row.className = 'message-row ai';
  row.id = 'typing-row';
  row.innerHTML = `
    <div class="avatar ai-avatar" aria-hidden="true">AI</div>
    <div class="bubble ai-bubble typing-indicator" aria-label="AI is typing">
      <span></span><span></span><span></span>
    </div>
  `;
  chatMessages.appendChild(row);
  scrollToBottom();
  return row;
}

function removeTypingIndicator() {
  const row = document.getElementById('typing-row');
  if (row) row.remove();
}

// ─── Render: Results card set ──────────────────────────────────────────────────
function renderResults(results, redFlags) {
  const hasUrgent = redFlags.length > 0 || results.some(r => r.condition.seekCare && r.label === 'High');

  const container = document.createElement('div');
  container.className = 'message-row ai';

  let innerHtml = `<div class="avatar ai-avatar" aria-hidden="true">AI</div><div class="results-container">`;

  // Urgent alert banner
  if (hasUrgent) {
    innerHtml += `
      <div class="urgent-alert" role="alert">
        <div class="urgent-icon">🚨</div>
        <div>
          <div class="urgent-title">Seek Professional Care Now</div>
          <div class="urgent-body">Based on the symptoms you described, we strongly recommend consulting a healthcare professional or visiting an emergency facility without delay. Do not rely solely on this tool for high-risk symptoms.</div>
        </div>
      </div>
    `;
  }

  if (results.length === 0) {
    innerHtml += `
      <div class="bubble ai-bubble">
        I wasn't able to identify a specific pattern from the symptoms you described. Please try describing your symptoms in more detail, or consider consulting a healthcare professional for a proper evaluation.
      </div>
    `;
  } else {
    innerHtml += `<div class="results-header">Possible Conditions — Ranked by Likelihood</div>`;

    results.forEach((result, idx) => {
      const { condition, percent, label } = result;
      const labelLower = label.toLowerCase();

      // Guidance section
      const isSeekCare = condition.seekCare || (label === 'High' && condition.risk === 'high');
      const guidanceLabel = isSeekCare
        ? `<div class="guidance-label seek-care">⚠️ Professional Consultation Recommended</div>`
        : `<div class="guidance-label">💊 Self-Care & Monitoring</div>`;

      const selfCareItems = condition.selfCare.map(t => `<li>${escapeHtml(t)}</li>`).join('');
      const monitorItems = condition.monitoring.map(t => `<li>${escapeHtml(t)}</li>`).join('');

      innerHtml += `
        <div class="condition-card">
          <div class="card-header">
            <span class="condition-rank">#${idx + 1}</span>
            <span class="condition-name">${escapeHtml(condition.condition)}</span>
            <span class="conf-badge ${labelLower}" title="${percent}% confidence">
              <span class="conf-dot"></span>${label}
            </span>
          </div>
          <div class="conf-bar-wrapper">
            <div class="conf-bar-track">
              <div class="conf-bar-fill ${labelLower}" data-percent="${percent}" style="width:0%"></div>
            </div>
            <span class="conf-percent">${percent}%</span>
          </div>
          <div class="guidance-section">
            ${guidanceLabel}
            <ul class="guidance-list">
              ${selfCareItems}
              ${monitorItems}
            </ul>
          </div>
        </div>
      `;
    });

    // Disclaimer note
    innerHtml += `
      <div class="result-disclaimer">
        <strong>⚕️ Important:</strong> These results represent possible conditions based on symptom pattern matching and are for <em>awareness purposes only</em>. They are not a medical diagnosis. Confidence scores reflect statistical likelihood, not certainty. Please consult a qualified healthcare professional for proper evaluation and treatment.
      </div>
    `;
  }

  innerHtml += `</div>`;
  container.innerHTML = innerHtml;
  chatMessages.appendChild(container);
  scrollToBottom();

  // Animate confidence bars after a short delay
  setTimeout(() => {
    container.querySelectorAll('.conf-bar-fill').forEach(bar => {
      const pct = bar.dataset.percent;
      bar.style.width = pct + '%';
    });
  }, 150);
}

// ─── Render: Welcome screen ───────────────────────────────────────────────────
function renderWelcome() {
  const row = document.createElement('div');
  row.className = 'message-row ai';
  row.innerHTML = `
    <div class="avatar ai-avatar" aria-hidden="true">AI</div>
    <div class="bubble ai-bubble welcome-card">
      <h2>👋 Hello! I'm HealthCheck AI</h2>
      <p>I'm here to help you understand your symptoms by identifying possible conditions with confidence levels and guidance. Tell me how you're feeling — in your own words — and I'll analyse your symptoms.</p>
      <p style="font-size:0.8rem;color:var(--text-muted);">Try describing symptoms like: <em>"I have a headache, fever and sore throat"</em></p>
      <div class="welcome-tags">
        <button class="welcome-tag" data-symptom="I have a fever, headache, and sore throat">🤒 Fever & Headache</button>
        <button class="welcome-tag" data-symptom="I have chest pain and shortness of breath">❤️ Chest Pain</button>
        <button class="welcome-tag" data-symptom="I have nausea, vomiting, and stomach pain">🤢 Stomach Issues</button>
        <button class="welcome-tag" data-symptom="I have a runny nose, sneezing and mild cough">🤧 Cold Symptoms</button>
        <button class="welcome-tag" data-symptom="I have joint pain, morning stiffness and swollen joints">🦴 Joint Pain</button>
        <button class="welcome-tag" data-symptom="I have a rash, itching, and red eyes">🌿 Skin & Eye Issues</button>
      </div>
    </div>
  `;
  chatMessages.appendChild(row);
  scrollToBottom();

  // Quick-fill buttons
  row.querySelectorAll('.welcome-tag').forEach(btn => {
    btn.addEventListener('click', () => {
      userInput.value = btn.dataset.symptom;
      userInput.focus();
      handleSend();
    });
  });
}

// ─── HTML escape utility ──────────────────────────────────────────────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ─── Core message handler ─────────────────────────────────────────────────────
async function handleMessage(text) {
  if (!text.trim()) return;
  btnSend.disabled = true;

  renderUserMessage(text);
  rawInputHistory.push(text);

  // Accumulate symptoms from every user message
  const newSymptoms = extractSymptoms(text);
  newSymptoms.forEach(s => {
    if (!collectedSymptoms.includes(s)) collectedSymptoms.push(s);
  });

  const redFlagsFound = getRedFlags(collectedSymptoms, rawInputHistory.join(' '));

  // Simulate AI "thinking" delay (1000–1500 ms)
  const typingRow = showTypingIndicator();
  await delay(1000 + Math.random() * 500);
  removeTypingIndicator();

  // ── STATE MACHINE ──────────────────────────────────────────────────────────
  if (state === 'GREETING') {
    state = 'COLLECTING';
  }

  // Red-flags detected → skip clarification, go straight to analysis
  if (redFlagsFound.length > 0) {
    state = 'ANALYZING';
  }

  if (state === 'COLLECTING' || state === 'CLARIFYING') {
    if (needsClarification(collectedSymptoms) && clarifyCount < MAX_CLARIFY) {
      // Ask a clarifying question
      clarifyCount++;
      state = 'CLARIFYING';
      const question = getNextClarifyingQuestion();
      renderAIMessage(question);
    } else {
      // Enough symptoms found (or max clarify rounds reached)
      state = 'ANALYZING';
    }
  }

  if (state === 'ANALYZING') {
    // Run analysis
    if (collectedSymptoms.length === 0) {
      renderAIMessage("I wasn't able to identify any specific symptoms from what you described. Could you try rephrasing? For example: <em>\"I have a fever, headache, and runny nose.\"</em>");
      state = 'COLLECTING';
      clarifyCount = 0;
    } else {
      renderAIMessage(`I've noted the following symptoms: <strong>${collectedSymptoms.join(', ')}</strong>. Let me analyse these for you…`);

      // Second typing pause for "analysis"
      const typingRow2 = showTypingIndicator();
      await delay(1200 + Math.random() * 600);
      removeTypingIndicator();

      const results = analyseSymptoms(collectedSymptoms);
      const overallRisk = assessOverallRisk(results);

      renderResults(results, redFlagsFound);

      // Follow-up
      await delay(700);
      let followUp = '';
      if (overallRisk === 'high' || redFlagsFound.length > 0) {
        followUp = "Based on the analysis, I recommend seeking medical attention promptly. Do you have any further questions, or would you like to check different symptoms? (Start a new session to begin again.)";
      } else if (overallRisk === 'medium') {
        followUp = "The results suggest conditions worth monitoring. If symptoms worsen or you develop new ones, please consult a doctor. You can start a new session to check different symptoms.";
      } else {
        followUp = "The results suggest lower-risk conditions. Follow the self-care tips and monitor your progress. If you feel worse, consult a healthcare professional. Start a new session to check other symptoms.";
      }
      renderAIMessage(followUp);
      state = 'IDLE';
    }
  }

  if (state === 'IDLE') {
    // In idle state, accept follow-up messages as new symptom queries
    if (text.trim().length > 5) {
      // Accept follow-up questions naturally
      renderAIMessage("You can <strong>start a new session</strong> using the button at the top to check a fresh set of symptoms. If you have a general question about health, please consult a qualified healthcare professional directly.");
    }
  }

  btnSend.disabled = false;
  userInput.focus();
}

// ─── Delay helper ─────────────────────────────────────────────────────────────
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ─── handleSend: read input and dispatch ──────────────────────────────────────
export function handleSend() {
  const text = userInput.value.trim();
  if (!text) return;
  userInput.value = '';
  autoResizeTextarea();
  handleMessage(text);
}

// ─── Auto-resize textarea ─────────────────────────────────────────────────────
export function autoResizeTextarea() {
  userInput.style.height = 'auto';
  userInput.style.height = Math.min(userInput.scrollHeight, 120) + 'px';
}

// ─── Reset session ────────────────────────────────────────────────────────────
export function resetSession() {
  state = 'GREETING';
  collectedSymptoms = [];
  rawInputHistory = [];
  clarifyCount = 0;
  resetClarifying();
  chatMessages.innerHTML = '';
  renderWelcome();
  userInput.value = '';
  autoResizeTextarea();
  userInput.focus();
}

// ─── Initialise ───────────────────────────────────────────────────────────────
export function init() {
  renderWelcome();

  btnSend.addEventListener('click', handleSend);

  userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  });

  userInput.addEventListener('input', autoResizeTextarea);

  btnNewSession.addEventListener('click', () => {
    if (confirm('Start a new session? This will clear the current conversation.')) {
      resetSession();
    }
  });
}
