// symptomDB.js — Symptom-to-Condition Knowledge Base
// All data is in-memory only. No external requests are made.

export const CONDITIONS = [
  {
    id: "common_cold",
    condition: "Common Cold",
    symptoms: ["runny nose", "sneezing", "sore throat", "mild fever", "cough", "nasal congestion", "watery eyes", "fatigue"],
    risk: "low",
    selfCare: [
      "Rest and stay hydrated — drink plenty of fluids.",
      "Use OTC decongestants or antihistamines if needed.",
      "Gargle with warm salt water for sore throat relief.",
      "Use saline nasal spray to ease congestion."
    ],
    monitoring: [
      "If fever rises above 38.5 °C or lasts more than 3 days, consult a doctor.",
      "Worsening symptoms after 10 days warrant a medical evaluation."
    ],
    seekCare: false
  },
  {
    id: "influenza",
    condition: "Influenza (Flu)",
    symptoms: ["high fever", "chills", "muscle aches", "fatigue", "headache", "cough", "sore throat", "runny nose", "body pain", "weakness"],
    risk: "medium",
    selfCare: [
      "Rest completely and drink plenty of fluids.",
      "OTC pain relievers (paracetamol/ibuprofen) to manage fever and aches.",
      "Avoid contact with others to prevent spread."
    ],
    monitoring: [
      "Difficulty breathing, persistent chest pain, or confusion requires immediate medical attention.",
      "High-risk groups (elderly, young children, immunocompromised) should see a doctor promptly."
    ],
    seekCare: false
  },
  {
    id: "covid_like",
    condition: "COVID-19–Like Illness",
    symptoms: ["fever", "cough", "shortness of breath", "loss of smell", "loss of taste", "fatigue", "body aches", "sore throat", "headache", "chills"],
    risk: "medium",
    selfCare: [
      "Isolate and rest at home.",
      "Monitor your oxygen levels if you have a pulse oximeter.",
      "Stay well hydrated and use OTC fever reducers."
    ],
    monitoring: [
      "Seek immediate care if oxygen saturation drops below 94%, or you develop severe breathlessness.",
      "Consider testing for COVID-19 as early as possible."
    ],
    seekCare: false
  },
  {
    id: "bronchitis",
    condition: "Acute Bronchitis",
    symptoms: ["persistent cough", "cough", "mucus", "chest discomfort", "fatigue", "mild fever", "wheezing", "shortness of breath"],
    risk: "medium",
    selfCare: [
      "Drink warm fluids and use a humidifier.",
      "Avoid smoke and irritants.",
      "OTC cough suppressants may provide relief."
    ],
    monitoring: [
      "If symptoms persist beyond 3 weeks or you develop high fever, see a doctor.",
      "Wheezing or breathlessness should be evaluated promptly."
    ],
    seekCare: false
  },
  {
    id: "pneumonia",
    condition: "Pneumonia",
    symptoms: ["high fever", "chills", "cough", "chest pain", "shortness of breath", "rapid breathing", "fatigue", "sweating", "mucus", "confusion"],
    risk: "high",
    selfCare: [
      "Pneumonia usually requires professional medical evaluation and possibly antibiotics.",
      "Rest and maintain fluid intake while awaiting care."
    ],
    monitoring: [
      "Do not delay — see a doctor as soon as possible.",
      "Elderly patients or those with comorbidities should seek emergency care."
    ],
    seekCare: true
  },
  {
    id: "strep_throat",
    condition: "Strep Throat",
    symptoms: ["severe sore throat", "sore throat", "difficulty swallowing", "fever", "swollen lymph nodes", "red tonsils", "white patches on tonsils", "headache", "stomach ache"],
    risk: "medium",
    selfCare: [
      "Gargle with warm salt water.",
      "Use OTC pain relievers and throat lozenges.",
      "Stay hydrated with warm drinks."
    ],
    monitoring: [
      "A throat swab test can confirm strep; antibiotics are often needed.",
      "If fever is very high or difficulty swallowing is severe, see a doctor promptly."
    ],
    seekCare: false
  },
  {
    id: "asthma",
    condition: "Asthma Attack",
    symptoms: ["wheezing", "shortness of breath", "chest tightness", "cough", "difficulty breathing", "rapid breathing"],
    risk: "high",
    selfCare: [
      "Use your prescribed rescue inhaler immediately.",
      "Sit upright and remain calm.",
      "Remove yourself from any known triggers (smoke, dust, allergens)."
    ],
    monitoring: [
      "If the inhaler provides no relief within 15 minutes, seek emergency care.",
      "Recurring attacks require a reassessment of your asthma management plan."
    ],
    seekCare: true
  },
  {
    id: "gastritis",
    condition: "Gastritis",
    symptoms: ["stomach pain", "nausea", "vomiting", "bloating", "loss of appetite", "indigestion", "burning sensation", "belching"],
    risk: "low",
    selfCare: [
      "Eat smaller, more frequent meals and avoid spicy or acidic foods.",
      "OTC antacids or H2 blockers can provide relief.",
      "Avoid NSAIDs (ibuprofen/aspirin) which can worsen symptoms."
    ],
    monitoring: [
      "Blood in vomit or black tarry stools requires immediate medical attention.",
      "Persistent symptoms beyond 2 weeks — consult a gastroenterologist."
    ],
    seekCare: false
  },
  {
    id: "food_poisoning",
    condition: "Food Poisoning / Gastroenteritis",
    symptoms: ["nausea", "vomiting", "diarrhea", "stomach cramps", "fever", "weakness", "loss of appetite", "stomach pain"],
    risk: "low",
    selfCare: [
      "Stay hydrated with ORS or clear fluids.",
      "Eat bland foods (toast, rice, bananas) once you can tolerate them.",
      "Avoid dairy, fatty, and spicy foods temporarily."
    ],
    monitoring: [
      "Signs of severe dehydration (extreme thirst, no urination, dizziness) — seek care.",
      "Blood in stool or fever above 38.5 °C — see a doctor."
    ],
    seekCare: false
  },
  {
    id: "ibs",
    condition: "Irritable Bowel Syndrome (IBS)",
    symptoms: ["abdominal pain", "bloating", "diarrhea", "constipation", "cramping", "mucus in stool", "gas", "stomach cramps"],
    risk: "low",
    selfCare: [
      "Keep a food diary to identify and avoid triggers.",
      "Eat a high-fibre diet and drink plenty of water.",
      "Regular exercise and stress management can reduce flares."
    ],
    monitoring: [
      "Unintended weight loss, blood in stool, or new symptoms in adults over 50 — consult a doctor.",
      "IBS is a chronic condition best managed with a gastroenterologist."
    ],
    seekCare: false
  },
  {
    id: "appendicitis",
    condition: "Appendicitis",
    symptoms: ["sharp abdominal pain", "pain around navel", "right lower abdominal pain", "nausea", "vomiting", "fever", "loss of appetite", "rebound tenderness"],
    risk: "high",
    selfCare: [
      "Do NOT take laxatives or apply heat to the abdomen.",
      "Seek emergency medical care immediately."
    ],
    monitoring: [
      "This is a medical emergency. Go to the emergency room without delay."
    ],
    seekCare: true
  },
  {
    id: "tension_headache",
    condition: "Tension Headache",
    symptoms: ["headache", "head pain", "pressure on forehead", "neck stiffness", "scalp tenderness", "fatigue", "mild light sensitivity"],
    risk: "low",
    selfCare: [
      "OTC pain relievers (paracetamol or ibuprofen) are usually effective.",
      "Apply a cold or warm compress to your forehead.",
      "Rest in a quiet, dark room and stay hydrated."
    ],
    monitoring: [
      "Headaches that are sudden and severe ('thunderclap'), or associated with fever and stiff neck, require emergency evaluation.",
      "Chronic daily headaches should be reviewed by a neurologist."
    ],
    seekCare: false
  },
  {
    id: "migraine",
    condition: "Migraine",
    symptoms: ["throbbing headache", "headache", "nausea", "vomiting", "light sensitivity", "sound sensitivity", "visual aura", "blurred vision", "dizziness"],
    risk: "low",
    selfCare: [
      "Rest in a dark, quiet room.",
      "Cold or warm compresses on the forehead or neck.",
      "Triptans or OTC pain relievers at the onset of symptoms can help."
    ],
    monitoring: [
      "First-ever severe headache, or headache with neurological symptoms — seek immediate evaluation.",
      "Frequent migraines (4+ per month) should be managed with a neurologist."
    ],
    seekCare: false
  },
  {
    id: "hypertension",
    condition: "Hypertension (High Blood Pressure)",
    symptoms: ["headache", "dizziness", "blurred vision", "chest pain", "shortness of breath", "flushing", "nosebleed", "pounding heartbeat"],
    risk: "high",
    selfCare: [
      "Reduce salt intake, maintain a healthy weight, and exercise regularly.",
      "Limit alcohol and avoid smoking.",
      "Manage stress through relaxation techniques."
    ],
    monitoring: [
      "Measure your blood pressure regularly.",
      "Hypertension requires proper medical diagnosis and possibly medication — see a doctor."
    ],
    seekCare: true
  },
  {
    id: "angina",
    condition: "Angina / Possible Cardiac Event",
    symptoms: ["chest pain", "chest tightness", "chest pressure", "left arm pain", "jaw pain", "shortness of breath", "sweating", "nausea", "dizziness", "palpitations"],
    risk: "high",
    selfCare: [
      "Stop all activity and rest immediately.",
      "If prescribed, use your nitroglycerine spray or tablet."
    ],
    monitoring: [
      "⚠️ URGENT: These symptoms may indicate a heart attack. Call emergency services (112/911) NOW.",
      "Do not drive yourself — call for help immediately."
    ],
    seekCare: true
  },
  {
    id: "allergic_reaction",
    condition: "Allergic Reaction",
    symptoms: ["rash", "hives", "itching", "swelling", "runny nose", "watery eyes", "sneezing", "skin redness", "welts"],
    risk: "low",
    selfCare: [
      "Avoid the identified allergen.",
      "OTC antihistamines (cetirizine, loratadine) can relieve symptoms.",
      "Apply a cool compress to itchy skin areas."
    ],
    monitoring: [
      "Throat swelling, difficulty breathing, or sudden drop in blood pressure — seek emergency care IMMEDIATELY (anaphylaxis).",
      "Identify your trigger with an allergist."
    ],
    seekCare: false
  },
  {
    id: "anaphylaxis",
    condition: "Anaphylaxis (Severe Allergic Reaction)",
    symptoms: ["throat swelling", "difficulty breathing", "lip swelling", "face swelling", "hives", "rash", "dizziness", "rapid pulse", "loss of consciousness", "vomiting"],
    risk: "high",
    selfCare: [
      "Use an epinephrine auto-injector (EpiPen) if available.",
      "Call emergency services IMMEDIATELY."
    ],
    monitoring: [
      "⚠️ LIFE-THREATENING EMERGENCY. Do not wait — call 112/911 right now."
    ],
    seekCare: true
  },
  {
    id: "eczema",
    condition: "Eczema (Atopic Dermatitis)",
    symptoms: ["dry skin", "itchy skin", "rash", "redness", "flaking skin", "skin patches", "cracking skin"],
    risk: "low",
    selfCare: [
      "Moisturize skin frequently with fragrance-free emollients.",
      "Avoid hot showers, harsh soaps, and known triggers.",
      "OTC hydrocortisone cream can help during flare-ups."
    ],
    monitoring: [
      "Infections (skin oozing, crusting, warmth) — see a doctor for antibiotics.",
      "Severe or widespread eczema should be managed by a dermatologist."
    ],
    seekCare: false
  },
  {
    id: "uti",
    condition: "Urinary Tract Infection (UTI)",
    symptoms: ["burning urination", "frequent urination", "painful urination", "pelvic pain", "cloudy urine", "blood in urine", "strong urine odour", "lower back pain", "urgency"],
    risk: "medium",
    selfCare: [
      "Drink plenty of water to flush bacteria.",
      "Avoid bladder irritants: caffeine, alcohol, spicy food.",
      "Cranberry juice may provide mild symptomatic relief."
    ],
    monitoring: [
      "UTIs typically require antibiotic treatment — see a doctor for a urine test and prescription.",
      "Fever, chills, or upper back/flank pain may indicate a kidney infection (pyelonephritis) — seek prompt care."
    ],
    seekCare: false
  },
  {
    id: "diabetes_symptoms",
    condition: "Possible Diabetes / Blood Sugar Irregularity",
    symptoms: ["excessive thirst", "frequent urination", "blurred vision", "fatigue", "slow wound healing", "unexplained weight loss", "tingling hands", "tingling feet"],
    risk: "medium",
    selfCare: [
      "Monitor your dietary sugar and carbohydrate intake.",
      "Maintain regular physical activity.",
      "Regular blood sugar monitoring is advisable."
    ],
    monitoring: [
      "These symptoms warrant a fasting blood glucose test — consult your doctor.",
      "Diabetes is manageable but requires professional diagnosis and management."
    ],
    seekCare: false
  },
  {
    id: "sprain",
    condition: "Muscle Strain / Sprain",
    symptoms: ["joint pain", "swelling", "bruising", "limited movement", "tenderness", "muscle pain", "limping", "pain on movement"],
    risk: "low",
    selfCare: [
      "Follow R.I.C.E: Rest, Ice, Compression, Elevation.",
      "OTC anti-inflammatory pain relievers (ibuprofen) can help.",
      "Avoid bearing weight on the injured area."
    ],
    monitoring: [
      "If you suspect a fracture (severe swelling, bone deformity, inability to bear any weight), get an X-ray.",
      "No improvement after 5–7 days — see a physiotherapist."
    ],
    seekCare: false
  },
  {
    id: "arthritis",
    condition: "Arthritis (Inflammatory or Osteoarthritis)",
    symptoms: ["joint pain", "joint stiffness", "morning stiffness", "swollen joints", "reduced range of motion", "joint redness", "fatigue", "joint warmth"],
    risk: "medium",
    selfCare: [
      "Low-impact exercise (swimming, cycling) to maintain joint mobility.",
      "Apply hot/cold packs to affected joints.",
      "OTC NSAIDs can reduce pain and swelling."
    ],
    monitoring: [
      "Prolonged morning stiffness (>1 hour), multiple joints, or rapid progression — see a rheumatologist.",
      "Blood tests can distinguish types of arthritis."
    ],
    seekCare: false
  },
  {
    id: "anxiety",
    condition: "Anxiety / Panic Attack",
    symptoms: ["rapid heartbeat", "palpitations", "shortness of breath", "chest tightness", "sweating", "trembling", "dizziness", "fear", "numbness", "tingling"],
    risk: "low",
    selfCare: [
      "Practice slow, deep diaphragmatic breathing (4-7-8 technique).",
      "Ground yourself using the 5-4-3-2-1 sensory technique.",
      "Reduce caffeine intake and get adequate sleep."
    ],
    monitoring: [
      "Rule out cardiac causes if you have chest pain — see a doctor.",
      "Frequent panic attacks or anxiety that disrupts daily life — consider speaking to a mental health professional."
    ],
    seekCare: false
  },
  {
    id: "conjunctivitis",
    condition: "Conjunctivitis (Pink Eye)",
    symptoms: ["red eyes", "pink eye", "eye discharge", "itchy eyes", "watery eyes", "burning eyes", "gritty feeling in eyes", "swollen eyelids"],
    risk: "low",
    selfCare: [
      "Wash hands frequently and avoid touching your eyes.",
      "Clean eye discharge with a clean, damp cloth.",
      "Avoid wearing contact lenses until fully resolved."
    ],
    monitoring: [
      "Bacterial conjunctivitis may need antibiotic eye drops — see a doctor.",
      "Severe eye pain or vision changes — seek prompt medical attention."
    ],
    seekCare: false
  },
  {
    id: "dehydration",
    condition: "Dehydration",
    symptoms: ["excessive thirst", "dark urine", "dizziness", "dry mouth", "headache", "fatigue", "confusion", "rapid heartbeat", "sunken eyes", "weakness"],
    risk: "medium",
    selfCare: [
      "Drink water or ORS (Oral Rehydration Solution) steadily.",
      "Avoid alcohol and caffeine.",
      "Move to a cool environment if heat is a factor."
    ],
    monitoring: [
      "Severe dehydration (confusion, no urination for 8+ hours, fainting) — seek emergency care.",
      "Dehydration in infants and elderly individuals can be rapidly dangerous."
    ],
    seekCare: false
  }
];

// Red-flag keywords that trigger an urgent consultation alert regardless of condition scoring
export const RED_FLAG_SYMPTOMS = [
  "chest pain", "chest tightness", "chest pressure",
  "shortness of breath", "difficulty breathing", "can't breathe",
  "loss of consciousness", "fainting", "fainted",
  "severe bleeding", "coughing blood", "blood in vomit",
  "sudden numbness", "sudden weakness", "sudden confusion",
  "throat swelling", "anaphylaxis",
  "suicidal thoughts", "self harm"
];

// Symptom alias map — maps common variations to canonical symptom strings
export const SYMPTOM_ALIASES = {
  "running nose": "runny nose",
  "blocked nose": "nasal congestion",
  "stuffy nose": "nasal congestion",
  "congestion": "nasal congestion",
  "sneeze": "sneezing",
  "temp": "fever",
  "temperature": "fever",
  "high temp": "high fever",
  "warm": "mild fever",
  "ache": "body aches",
  "aches": "body aches",
  "muscle ache": "muscle aches",
  "body ache": "body aches",
  "tired": "fatigue",
  "tiredness": "fatigue",
  "exhausted": "fatigue",
  "weak": "weakness",
  "weakness": "weakness",
  "throat": "sore throat",
  "throat pain": "sore throat",
  "pain in throat": "sore throat",
  "head pain": "headache",
  "pain in head": "headache",
  "migraine": "throbbing headache",
  "tummy pain": "stomach pain",
  "belly pain": "abdominal pain",
  "tummy ache": "stomach cramps",
  "vomit": "vomiting",
  "threw up": "vomiting",
  "throwing up": "vomiting",
  "loose motions": "diarrhea",
  "loose stool": "diarrhea",
  "watery stool": "diarrhea",
  "heart racing": "rapid heartbeat",
  "heart pounding": "pounding heartbeat",
  "racing heart": "rapid heartbeat",
  "palpitation": "palpitations",
  "short of breath": "shortness of breath",
  "breathless": "shortness of breath",
  "can't breathe": "difficulty breathing",
  "cannot breathe": "difficulty breathing",
  "wheeze": "wheezing",
  "phlegm": "mucus",
  "sputum": "mucus",
  "itching": "itchy skin",
  "itch": "itchy skin",
  "rashes": "rash",
  "skin rash": "rash",
  "peeing a lot": "frequent urination",
  "urinating a lot": "frequent urination",
  "pain when peeing": "painful urination",
  "burning pee": "burning urination",
  "joint ache": "joint pain",
  "joint stiff": "joint stiffness",
  "stiff joints": "joint stiffness",
  "eye redness": "red eyes",
  "red eye": "red eyes",
  "pink eyes": "pink eye",
  "no smell": "loss of smell",
  "can't smell": "loss of smell",
  "no taste": "loss of taste",
  "can't taste": "loss of taste",
  "thirsty": "excessive thirst",
  "very thirsty": "excessive thirst"
};
