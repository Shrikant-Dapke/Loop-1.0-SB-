// aiEngine.js — AI Symptom Analysis Engine
// Handles NLP extraction, Jaccard scoring, clarification logic, and risk assessment.

import { CONDITIONS, RED_FLAG_SYMPTOMS, SYMPTOM_ALIASES } from './symptomDB.js';

// ─── NLP: Tokenise and extract canonical symptoms from free text ──────────────

/**
 * Normalises a text string: lowercase, strip punctuation, trim.
 * @param {string} text
 * @returns {string}
 */
function normalise(text) {
  return text.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * Extract canonical symptom strings from a user message.
 * Strategy:
 *   1. Normalise the input.
 *   2. Check multi-word aliases first (longest match wins).
 *   3. Then check individual symptom keywords from condition database.
 * @param {string} userText
 * @returns {string[]} deduped array of matched symptom strings
 */
export function extractSymptoms(userText) {
  const norm = normalise(userText);
  const found = new Set();

  // --- Step 1: match aliases (sorted by length descending for greedy match) ---
  const aliasEntries = Object.entries(SYMPTOM_ALIASES).sort((a, b) => b[0].length - a[0].length);
  for (const [alias, canonical] of aliasEntries) {
    if (norm.includes(alias)) {
      found.add(canonical);
    }
  }

  // --- Step 2: match canonical symptom words/phrases from the condition DB ---
  const allSymptoms = new Set();
  for (const cond of CONDITIONS) {
    for (const s of cond.symptoms) allSymptoms.add(s);
  }
  // Sort descending by length so multi-word phrases are tried first
  const symptomList = [...allSymptoms].sort((a, b) => b.length - a.length);
  for (const sym of symptomList) {
    if (norm.includes(sym)) {
      found.add(sym);
    }
  }

  return [...found];
}

// ─── Red-flag detection ───────────────────────────────────────────────────────

/**
 * Returns true if any red-flag symptom keyword appears in the user text.
 * @param {string} userText
 * @returns {boolean}
 */
export function hasRedFlags(userText) {
  const norm = normalise(userText);
  return RED_FLAG_SYMPTOMS.some(flag => norm.includes(flag));
}

/**
 * Returns which red-flag symptoms were found.
 * @param {string[]} symptoms - already-extracted symptom list
 * @param {string} rawText
 * @returns {string[]}
 */
export function getRedFlags(symptoms, rawText) {
  const norm = normalise(rawText);
  const flagged = RED_FLAG_SYMPTOMS.filter(flag =>
    norm.includes(flag) || symptoms.includes(flag)
  );
  return [...new Set(flagged)];
}

// ─── Scoring: Jaccard Similarity ─────────────────────────────────────────────

/**
 * Compute Jaccard similarity between user symptom set and a condition's symptoms.
 * J(A, B) = |A ∩ B| / |A ∪ B|
 * We weight the intersection score by condition symptom coverage to reward broad matches.
 * @param {string[]} userSymptoms
 * @param {string[]} conditionSymptoms
 * @returns {number} score 0–1
 */
function jaccardScore(userSymptoms, conditionSymptoms) {
  if (userSymptoms.length === 0 || conditionSymptoms.length === 0) return 0;

  const userSet = new Set(userSymptoms);
  const condSet = new Set(conditionSymptoms);

  const intersection = [...userSet].filter(s => condSet.has(s)).length;
  const union = new Set([...userSet, ...condSet]).size;

  const jaccard = intersection / union;
  // Coverage: how much of the condition's key symptoms the user has reported
  const coverage = intersection / condSet.size;

  // Weighted blend: 55% Jaccard + 45% coverage
  return jaccard * 0.55 + coverage * 0.45;
}

// ─── Confidence labelling ─────────────────────────────────────────────────────

/**
 * Convert a 0–1 score into a percentage and label.
 * Thresholds are calibrated to produce useful uncertainty communication.
 * @param {number} score
 * @returns {{ percent: number, label: 'High' | 'Medium' | 'Low' }}
 */
function toConfidence(score) {
  // Scale to a realistic 15–95 % range (never 100% — responsible AI)
  const percent = Math.round(15 + score * 80);
  let label;
  if (percent >= 62) label = 'High';
  else if (percent >= 42) label = 'Medium';
  else label = 'Low';
  return { percent, label };
}

// ─── Main analysis function ───────────────────────────────────────────────────

/**
 * Analyse extracted symptoms and return a ranked list of possible conditions.
 * @param {string[]} symptoms
 * @returns {{ condition: object, percent: number, label: string }[]}
 *   Sorted descending by percent. Returns top 5 results with score > threshold.
 */
export function analyseSymptoms(symptoms) {
  if (symptoms.length === 0) return [];

  const scored = CONDITIONS.map(cond => {
    const rawScore = jaccardScore(symptoms, cond.symptoms);
    const { percent, label } = toConfidence(rawScore);
    return { condition: cond, rawScore, percent, label };
  });

  // Keep only conditions with meaningful overlap (raw score > 0.05)
  const filtered = scored.filter(r => r.rawScore > 0.05);

  // Sort by score descending
  filtered.sort((a, b) => b.rawScore - a.rawScore);

  // Return top 5
  return filtered.slice(0, 5);
}

// ─── Clarifying questions ─────────────────────────────────────────────────────

const CLARIFYING_QUESTIONS = [
  "Could you describe your symptoms in a bit more detail? For example, are you experiencing any fever, pain, or fatigue?",
  "How long have you been feeling this way? And is it getting better, worse, or staying the same?",
  "Are you experiencing any other symptoms such as nausea, dizziness, shortness of breath, or rash?",
  "Can you tell me where the discomfort is located — for example, chest, head, stomach, or joints?",
  "Are your symptoms mild, moderate, or severe? Do they come and go, or are they constant?",
  "Do you have any other symptoms that you haven't mentioned yet, like changes in appetite, sleep problems, or skin changes?",
];

let clarifyingIndex = 0;

/**
 * Reset clarifying question rotation (called on new session).
 */
export function resetClarifying() {
  clarifyingIndex = 0;
}

/**
 * Return the next clarifying question in the rotation.
 * @returns {string}
 */
export function getNextClarifyingQuestion() {
  const q = CLARIFYING_QUESTIONS[clarifyingIndex % CLARIFYING_QUESTIONS.length];
  clarifyingIndex++;
  return q;
}

/**
 * Decide if we need to ask for clarification.
 * Clarification is needed if fewer than 2 symptoms were identified.
 * @param {string[]} symptoms
 * @returns {boolean}
 */
export function needsClarification(symptoms) {
  return symptoms.length < 2;
}

// ─── Overall risk assessment ──────────────────────────────────────────────────

/**
 * Determine overall risk level from top-ranked results.
 * @param {{ condition: object }[]} results
 * @returns {'low' | 'medium' | 'high'}
 */
export function assessOverallRisk(results) {
  if (results.length === 0) return 'low';
  const topRisks = results.slice(0, 3).map(r => r.condition.risk);
  if (topRisks.includes('high')) return 'high';
  if (topRisks.includes('medium')) return 'medium';
  return 'low';
}
