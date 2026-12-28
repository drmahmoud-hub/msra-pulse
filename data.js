// Original, UK NICE & GMC Good Medical Practice aligned MSRA study bank.
// Covers both Clinical Problem Solving (CPS) and Professional Dilemma (PD).

window.MSRA_DATA = {
  meta: {
    version: "1.0.0",
    disclaimer:
      "Original practice material aligned with UK NICE and GMC Good Medical Practice principles. Not affiliated with NHS England, HEE, or the RCGP."
  },

  questions: [
    // ==================== CPS: CARDIOLOGY ====================
    {
      id: "cps-card-1",
      paper: "CPS",
      type: "sba",
      topic: "Cardiology",
      difficulty: "Core",
      stem: "A 58-year-old man of Black African heritage attends his GP surgery for a routine review. Clinic blood pressure is 154/96 mmHg, and subsequent ambulatory BP monitoring averages 148/92 mmHg. He has no diabetes, CKD, or established cardiovascular disease. Urine ACR is normal. According to NICE NG136, which first-line antihypertensive should be initiated?",
      options: [
        "Ramipril",
        "Amlodipine",
        "Bendroflumethiazide",
        "Bisoprolol",
        "Losartan"
      ],
      correctIndex: 1,
      explanation:
        "Under NICE NG136, for adults aged 55 or over OR of Black African or African-Caribbean family origin (at any age) without type 2 diabetes, offer a calcium channel blocker (CCB) such as amlodipine first-line. ACE inhibitors/ARBs are first-line if under 55 (non-Black origin) or if type 2 diabetes is present.",
      pearl: "NICE NG136 Step 1: <55 & non-Black OR T2DM = ACEi/ARB; ≥55 OR Black African/Caribbean (no T2DM) = CCB."
    },
    {
      id: "cps-card-2",
      paper: "CPS",
      type: "sba",
      topic: "Cardiology",
      difficulty: "Core",
      stem: "A 72-year-old woman is newly diagnosed with asymptomatic persistent atrial fibrillation. Her past medical history includes hypertension (on amlodipine) and type 2 diabetes mellitus. Renal function is normal (CrCl 68 mL/min). What is the most appropriate next step regarding stroke prevention?",
      options: [
        "Offer aspirin 75 mg daily",
        "No anticoagulation required; review in 6 months",
        "Offer a DOAC (e.g. apixaban or rivaroxaban)",
        "Offer clopidogrel 75 mg daily",
        "Refer for urgent left atrial appendage occlusion"
      ],
      correctIndex: 2,
      explanation:
        "Her CHA2DS2-VASc score is 4 (Age 65–74 = 1, Hypertension = 1, Diabetes = 1, Female sex = 1). NICE recommends offering anticoagulation (DOAC first-line unless contraindicated) to men with a score ≥2 and women with a score ≥3 (and considering it in men with score 1). Aspirin is NOT recommended for stroke prevention in AF.",
      pearl: "In AF, NEVER offer aspirin monotherapy for stroke prevention. Use CHA2DS2-VASc & ORBIT bleeding score."
    },
    {
      id: "cps-card-3",
      paper: "CPS",
      type: "sba",
      topic: "Cardiology",
      difficulty: "Intermediate",
      stem: "A 66-year-old man presents with progressive exertional dyspnoea and ankle swelling. Echocardiogram shows left ventricular ejection fraction of 34%. He is already taking ramipril 5 mg BD and bisoprolol 5 mg OD with persistent symptoms. Which drug class should be added next as part of guideline-directed therapy for heart failure with reduced ejection fraction (HFrEF)?",
      options: [
        "Calcium channel blocker (amlodipine)",
        "Mineralocorticoid receptor antagonist (e.g. eplerenone or spironolactone)",
        "Digoxin",
        "Ivabradine",
        "Bendroflumethiazide"
      ],
      correctIndex: 1,
      explanation:
        "The foundational 'four pillars' of HFrEF therapy are an ACEi/ARB (or ARNI), a beta-blocker (bisoprolol/carvedilol/nebivolol), an MRA (spironolactone/eplerenone), and an SGLT2 inhibitor (dapagliflozin/empagliflozin). Monitor potassium and renal function closely when starting an MRA.",
      pearl: "HFrEF 4 pillars: ACEi/ARNI + Beta-blocker + MRA + SGLT2 inhibitor. Non-dihydropyridine CCBs worsen HFrEF."
    },

    // ==================== CPS: RESPIRATORY ====================
    {
      id: "cps-resp-1",
      paper: "CPS",
      type: "sba",
      topic: "Respiratory",
      difficulty: "Core",
      stem: "A 34-year-old woman presents with episodic wheeze and dry cough worse at night. Spirometry shows obstructive pattern with significant bronchodilator reversibility and raised FeNO (54 ppb). According to updated UK NICE/BTS/SIGN asthma guidance (2024), what is the preferred initial maintenance and reliever approach?",
      options: [
        "Short-acting beta-agonist (salbutamol) alone as needed",
        "Low-dose inhaled corticosteroid (ICS)/formoterol used as needed (AIR therapy)",
        "Oral prednisolone course for 7 days followed by SABA",
        "Long-acting muscarinic antagonist (LAMA) monotherapy",
        "Montelukast monotherapy"
      ],
      correctIndex: 1,
      explanation:
        "Updated NICE/BTS/SIGN (2024) asthma guidelines move away from SABA-only treatment for adults and young people aged ≥12. First-line therapy is low-dose ICS/formoterol taken as needed (anti-inflammatory reliever, AIR), progressing to low-dose MART if uncontrolled.",
      pearl: "No SABA-only treatment in newly diagnosed adult asthma under NICE/BTS/SIGN 2024 — use low-dose ICS/formoterol."
    },
    {
      id: "cps-resp-2",
      paper: "CPS",
      type: "sba",
      topic: "Respiratory",
      difficulty: "Core",
      stem: "A 64-year-old ex-smoker with COPD presents with a 3-day history of worsening dyspnoea, increased sputum volume, and yellow-green purulent sputum. Observations: HR 94, RR 20, SpO2 91% on air (baseline 90–92%), T 37.9°C. He is speaking in full sentences. What is the most appropriate community management?",
      options: [
        "Immediate oral prednisolone 30 mg OD for 5 days + oral antibiotic (e.g. amoxicillin or doxycycline) + increase bronchodilators",
        "High-flow oxygen via non-rebreathe mask targeting SpO2 98%",
        "Increase salbutamol inhaler only; withhold steroids and antibiotics",
        "Immediate IV hydrocortisone and urgent ambulance for intubation",
        "Oral azithromycin prophylaxis for 3 months"
      ],
      correctIndex: 0,
      explanation:
        "This is a moderate acute exacerbation of COPD with purulent sputum and increased volume/dyspnoea. Standard UK outpatient management is increased bronchodilators, oral prednisolone 30 mg daily for 5 days, and a 5-day antibiotic course (e.g. amoxicillin, doxycycline, or clarithromycin). Target SpO2 in COPD is 88–92%.",
      pearl: "COPD exacerbation: Prednisolone 30 mg × 5 days + antibiotic if purulent sputum/clinical signs + target SpO2 88–92%."
    },

    // ==================== CPS: ENDOCRINOLOGY ====================
    {
      id: "cps-endo-1",
      paper: "CPS",
      type: "sba",
      topic: "Endocrinology",
      difficulty: "Core",
      stem: "A 57-year-old man with type 2 diabetes mellitus (HbA1c 64 mmol/mol on metformin 1 g BD) has a history of myocardial infarction 2 years ago. BMI is 31 kg/m². eGFR is 72 mL/min. Which medication should be added next?",
      options: [
        "Gliclazide",
        "Pioglitazone",
        "An SGLT2 inhibitor with proven cardiovascular benefit (e.g. empagliflozin)",
        "Sitagliptin",
        "Basal insulin"
      ],
      correctIndex: 2,
      explanation:
        "Per NICE NG28, patients with type 2 diabetes and established atherosclerotic cardiovascular disease (or heart failure/high CV risk) should receive an SGLT2 inhibitor with proven cardiovascular benefit alongside metformin—even if HbA1c were at target. Watch for euglycaemic DKA during acute illness ('sick day rules').",
      pearl: "T2DM + CVD/HF/CKD (ACR ≥3) = add SGLT2i early. Stop SGLT2i during acute illness/dehydration (euglycaemic DKA)."
    },
    {
      id: "cps-endo-2",
      paper: "CPS",
      type: "sba",
      topic: "Endocrinology",
      difficulty: "Intermediate",
      stem: "A 42-year-old woman presents with tiredness, weight gain, constipation, and dry skin. Blood tests show: TSH 7.8 mU/L (ref 0.4–4.0), Free T4 15.2 pmol/L (ref 10–22). She has no goitre and is not pregnant or planning pregnancy. What is the most appropriate next step?",
      options: [
        "Start levothyroxine 100 micrograms daily immediately",
        "Start carbimazole 20 mg daily",
        "Repeat TSH, free T4, and check TPO antibodies in 3–6 months",
        "Urgent 2-week-wait referral to endocrinology",
        "Arrange an urgent thyroid radioiodine uptake scan"
      ],
      correctIndex: 2,
      explanation:
        "This is subclinical hypothyroidism (raised TSH 4–10 mU/L with normal free T4). In non-pregnant adults under 65 with TSH <10, NICE recommends repeating TSH/FT4 in 3–6 months and checking thyroid peroxidase (TPO) antibodies. A 6-month trial of levothyroxine can be considered if symptomatic with TSH 4–10, especially if younger.",
      pearl: "Subclinical hypothyroidism: TSH >10 on 2 occasions usually warrants levothyroxine; TSH 4–10 → retest in 3–6 months + TPO Abs."
    },

    // ==================== CPS: GASTROENTEROLOGY ====================
    {
      id: "cps-gi-1",
      paper: "CPS",
      type: "sba",
      topic: "Gastroenterology",
      difficulty: "Core",
      stem: "A 63-year-old man presents with 6 weeks of unexplained weight loss (5 kg), epigastric discomfort, and early satiety. He has no dysphagia or anaemia. What is the single most appropriate next action according to NICE NG12?",
      options: [
        "Trial of omeprazole 20 mg daily for 4 weeks and review",
        "Non-invasive H. pylori stool antigen test and treat if positive",
        "Direct-access urgent upper GI endoscopy (2-week-wait suspected cancer pathway)",
        "Routine abdominal ultrasound in 6 weeks",
        "Reassure and advise dietary modification"
      ],
      correctIndex: 2,
      explanation:
        "NICE NG12 recommends direct-access upper GI endoscopy (within 2 weeks) for adults aged ≥55 with weight loss AND upper abdominal pain, reflux, OR dyspepsia — and at ANY age if dysphagia is present.",
      pearl: "Upper GI 2WW endoscopy: Dysphagia (any age) OR age ≥55 + weight loss + (upper abdo pain / reflux / dyspepsia)."
    },
    {
      id: "cps-gi-2",
      paper: "CPS",
      type: "sba",
      topic: "Gastroenterology",
      difficulty: "Core",
      stem: "A 29-year-old woman presents with bloating, iron deficiency anaemia, and fatigue. You suspect coeliac disease. She has been avoiding wheat and barley for the past 3 months. What must you advise before ordering serum tissue transglutaminase (tTG-IgA) antibodies?",
      options: [
        "Order total IgA and tTG-IgA today; diet does not affect serology",
        "Reintroduce gluten into at least one meal daily for at least 6 weeks before testing",
        "Start oral steroids for 2 weeks then check endoscopy",
        "Check HLA-DQ2/DQ8 first; positive result confirms coeliac disease",
        "Start a strict lactose-free diet for 6 weeks"
      ],
      correctIndex: 1,
      explanation:
        "Both serology (tTG-IgA plus total IgA to exclude IgA deficiency) and duodenal biopsy require ongoing gluten exposure to avoid false negatives. NICE advises eating gluten in more than one meal every day for at least 6 weeks prior to testing.",
      pearl: "Coeliac testing: Always check total IgA + tTG-IgA while eating gluten (≥1–2 meals/day for ≥6 weeks)."
    },

    // ==================== CPS: NEUROLOGY ====================
    {
      id: "cps-neuro-1",
      paper: "CPS",
      type: "sba",
      topic: "Neurology",
      difficulty: "Core",
      stem: "A 38-year-old man experiences a sudden, transient episode of right arm weakness and slurred speech lasting 20 minutes while at work. He is now completely back to baseline. Observations: BP 146/88, HR 76 regular. He is not on anticoagulants. What is the single most appropriate immediate step?",
      options: [
        "Arrange routine outpatient neurology clinic in 4 weeks",
        "Start aspirin 300 mg immediately and refer urgently to be seen within 24 hours by a specialist TIA clinic",
        "Perform an urgent CT head in the community before giving any antiplatelet",
        "Tell him he may continue driving his car to the clinic tomorrow",
        "Start warfarin immediately"
      ],
      correctIndex: 1,
      explanation:
        "For suspected TIA with symptoms within the last 7 days, NICE NG128 advises starting aspirin 300 mg daily immediately (unless contraindicated) and referring for specialist assessment within 24 hours. He must NOT drive for at least 1 month after a single TIA.",
      pearl: "Suspected TIA (<7 days): Aspirin 300 mg STAT + specialist review within 24 h. Do NOT use ABCD2 to delay. No driving ≥1 month."
    },
    {
      id: "cps-neuro-2",
      paper: "CPS",
      type: "sba",
      topic: "Neurology",
      difficulty: "Intermediate",
      stem: "A 68-year-old woman presents with new-onset unilateral temporal headache, jaw claudication when chewing, and morning shoulder stiffness. ESR is 86 mm/h. This morning she had a brief episode of visual blurring in her right eye. What is the most appropriate immediate management?",
      options: [
        "Arrange temporal artery biopsy and await result before starting steroids",
        "Start oral prednisolone 40 mg daily and review in 1 week",
        "Same-day urgent ophthalmology/rheumatology assessment and immediate high-dose IV methylprednisolone",
        "Prescribe naproxen 500 mg BD and review ESR in 2 weeks",
        "Arrange urgent outpatient CT head"
      ],
      correctIndex: 2,
      explanation:
        "This is giant cell (temporal) arteritis (GCA) WITH evolving visual symptoms—a sight-threatening emergency. Give high-dose glucocorticoids immediately (IV methylprednisolone when visual loss/amaurosis fugax is present) and refer same-day to ophthalmology. NEVER delay steroids for a temporal artery biopsy.",
      pearl: "GCA: No visual symptoms → prednisolone 40–60 mg PO STAT; Visual symptoms → IV methylprednisolone + same-day ophthalmology!"
    },

    // ==================== CPS: PSYCHIATRY ====================
    {
      id: "cps-psych-1",
      paper: "CPS",
      type: "sba",
      topic: "Psychiatry",
      difficulty: "Core",
      stem: "A 24-year-old man is brought to the Emergency Department by police after walking on a motorway bridge expressing fixed beliefs that spies are broadcasting thoughts into his head. He refuses all assessment and attempts to leave. He has no prior psychiatric history. Which Mental Health Act 1983 section allows detention for up to 28 days for assessment?",
      options: [
        "Section 2",
        "Section 3",
        "Section 5(2)",
        "Section 136",
        "Section 4"
      ],
      correctIndex: 0,
      explanation:
        "Section 2 authorises detention for up to 28 days for assessment (with or without treatment), requiring 2 doctors (1 section 12 approved) and an AMHP. Section 3 is up to 6 months for treatment. Section 5(2) is a 72-hour doctor's holding power for existing inpatients only. Section 136 is police power to take a person from a public place to a place of safety (up to 24 h).",
      pearl: "MHA quick check: S2 = 28d assessment; S3 = 6m treatment; S5(2) = 72h inpatient doctor hold; S136 = police public place (24h)."
    },
    {
      id: "cps-psych-2",
      paper: "CPS",
      type: "sba",
      topic: "Psychiatry",
      difficulty: "Core",
      stem: "A 45-year-old woman with bipolar disorder taking lithium carbonate presents with coarse hand tremor, ataxia, vomiting, and drowsiness following 3 days of gastroenteritis and starting ibuprofen for back pain. Serum lithium is 2.1 mmol/L. Which mechanism explains her presentation?",
      options: [
        "Hepatic enzyme induction by ibuprofen",
        "Decreased renal lithium clearance caused by NSAID use and dehydration",
        "Serotonin syndrome from lithium accumulation",
        "Direct allergic cross-reaction between lithium and NSAIDs",
        "Hypercalcaemia-induced dehydration alone"
      ],
      correctIndex: 1,
      explanation:
        "Lithium has a narrow therapeutic window (0.4–1.0 mmol/L; levels >1.5 mmol/L suggest toxicity). NSAIDs, ACE inhibitors, and thiazide diuretics—as well as dehydration/low sodium—reduce renal excretion of lithium and precipitate toxicity.",
      pearl: "Lithium toxicity triggers: Dehydration, NSAIDs, ACEi/ARBs, Thiazides. Coarse tremor + ataxia + confusion = medical emergency."
    },

    // ==================== CPS: PAEDIATRICS ====================
    {
      id: "cps-paed-1",
      paper: "CPS",
      type: "sba",
      topic: "Paediatrics",
      difficulty: "Core",
      stem: "A 2-month-old baby girl is brought to primary care by her mother with a temperature of 38.4°C measured at home and confirmed on tympanic/axillary thermometer. She is feeding slightly less well than usual but has no rash or respiratory distress. According to NICE NG143 (Fever in under 5s), what is the correct action?",
      options: [
        "Reassure, give paracetamol, and review in 24 hours",
        "Prescribe oral amoxicillin and send a urine dipstick",
        "Immediate emergency admission to paediatrics (red flag)",
        "Perform a throat swab and advise plenty of fluids",
        "Advise tepid sponging and return if fever persists >3 days"
      ],
      correctIndex: 2,
      explanation:
        "Under NICE NG143 traffic light system, ANY fever ≥38.0°C in an infant aged under 3 months is a RED feature requiring immediate urgent hospital/paediatric assessment (sepsis work-up). Note: fever ≥39.0°C in ages 3–6 months is also RED.",
      pearl: "NICE Fever Traffic Light: <3 months with T ≥38°C = RED (immediate admission). 3–6 months with T ≥39°C = RED."
    },
    {
      id: "cps-paed-2",
      paper: "CPS",
      type: "sba",
      topic: "Paediatrics",
      difficulty: "Core",
      stem: "A 2-year-old boy presents with a harsh 'barking' cough, mild hoarseness, and inspiratory stridor only when crying. At rest he has no stridor, no recession, and SpO2 is 97%. What is the single best treatment?",
      options: [
        "Oral dexamethasone single dose (0.15 mg/kg)",
        "Oral amoxicillin for 7 days",
        "Nebulised salbutamol",
        "Throat examination with tongue depressor to rule out epiglottitis",
        "IM adrenaline immediately"
      ],
      correctIndex: 0,
      explanation:
        "This is mild-to-moderate viral croup (laryngotracheobronchitis). NICE CKS recommends a single dose of oral dexamethasone (0.15 mg/kg) for ALL children with croup regardless of severity. Avoid examining the throat forcefully if epiglottitis is suspected, and nebulised adrenaline is reserved for severe croup/stridor at rest.",
      pearl: "Croup: Single dose oral dexamethasone (0.15 mg/kg) for ALL severities. Severe croup adds nebulised adrenaline + O2."
    },

    // ==================== CPS: O&G ====================
    {
      id: "cps-og-1",
      paper: "CPS",
      type: "sba",
      topic: "O&G",
      difficulty: "Core",
      stem: "A 28-year-old woman with a BMI of 32 kg/m² requests the combined oral contraceptive pill (COCP). She is a non-smoker, normotensive (118/74), and has a history of migraine WITH visual aura. According to UKMEC, what is the classification for COCP use?",
      options: [
        "UKMEC 1 — No restriction",
        "UKMEC 2 — Advantages outweigh risks",
        "UKMEC 3 — Risks usually outweigh advantages",
        "UKMEC 4 — Unacceptable health risk (contraindicated)",
        "Permitted if she takes low-dose aspirin alongside it"
      ],
      correctIndex: 3,
      explanation:
        "Migraine WITH aura at any age is a UKMEC 4 contraindication to combined hormonal contraception (COCP, patch, ring) due to significantly increased risk of ischaemic stroke. Progestogen-only methods (POP, implant, IUS/IUD) are generally suitable alternatives.",
      pearl: "Key UKMEC 4 COCP contraindications: Migraine WITH aura, smoker ≥35 smoking ≥15/day, BMI ≥35 (UKMEC 3), history of VTE/stroke, <6 weeks postpartum breastfeeding."
    },
    {
      id: "cps-og-2",
      paper: "CPS",
      type: "sba",
      topic: "O&G",
      difficulty: "Intermediate",
      stem: "A 30-year-old woman at 7 weeks gestation presents with mild right iliac fossa pain and scant brown vaginal bleeding. Observations: BP 116/72, HR 78. Urine pregnancy test is positive. Which investigation is essential as the next step?",
      options: [
        "Reassure and repeat urine pregnancy test in 2 weeks",
        "Same-day referral to Early Pregnancy Unit (EPU) for transvaginal ultrasound",
        "Perform digital speculum and bimanual examination forcefully to check adnexae",
        "Prescribe tranexamic acid and oral progestogen",
        "Urgent abdominal CT scan"
      ],
      correctIndex: 1,
      explanation:
        "Any pregnant woman with abdominal pain and/or vaginal bleeding in early pregnancy must be assessed for ectopic pregnancy until excluded. If haemodynamically stable, refer urgently to the Early Pregnancy Unit for a transvaginal ultrasound scan (TVUSS). If unstable or signs of peritonism, call 999/immediate resuscitation.",
      pearl: "Pain + bleeding + positive hCG = ectopic until proven otherwise. Stable → EPU (TVUSS); Unstable → immediate ED resuscitation."
    },

    // ==================== CPS: DERMATOLOGY & MSK ====================
    {
      id: "cps-derm-1",
      paper: "CPS",
      type: "sba",
      topic: "Dermatology",
      difficulty: "Core",
      stem: "A 56-year-old woman notices an enlarging pigmented lesion on her calf over 3 months. It has irregular borders, mixed brown/black/red pigment, and measures 9 mm in diameter. How should you manage this in primary care?",
      options: [
        "Punch biopsy the centre of the lesion in GP surgery",
        "Freeze with liquid nitrogen cryotherapy",
        "Urgent 2-week-wait suspected skin cancer referral for dermatology assessment",
        "Photograph and review in 3 months",
        "Prescribe topical hydrocortisone 1% cream"
      ],
      correctIndex: 2,
      explanation:
        "Suspected malignant melanoma (ABCDE criteria / weighted 7-point checklist score ≥3) requires an urgent suspected cancer (2-week-wait) referral. Do NOT perform shave/punch biopsy or cryotherapy in primary care as Breslow thickness is crucial for staging.",
      pearl: "Suspected melanoma → NEVER punch/shave biopsy in GP. Refer on 2WW suspected cancer pathway for full excision biopsy."
    },
    {
      id: "cps-msk-1",
      paper: "CPS",
      type: "sba",
      topic: "MSK & Rheumatology",
      difficulty: "Core",
      stem: "A 49-year-old man wakes with severe pain, swelling, and erythema of the first metatarsophalangeal joint. He takes bendroflumethiazide for hypertension. Which is the most appropriate first-line treatment for this acute flare (normal renal function, no peptic ulcer disease)?",
      options: [
        "Start allopurinol 300 mg daily immediately",
        "Oral NSAID (e.g. naproxen) with gastroprotection (PPI) or colchicine",
        "Oral flucloxacillin monotherapy",
        "Stop bendroflumethiazide and advise rest only",
        "IV methylprednisolone"
      ],
      correctIndex: 1,
      explanation:
        "This is acute gout (podagra). NICE NG219 recommends an NSAID (with PPI), colchicine, or a short course of oral corticosteroid for an acute flare. Do NOT start or stop urate-lowering therapy (allopurinol/febuxostat) during an acute flare—wait 2–4 weeks after settlement.",
      pearl: "Acute gout: NSAID/colchicine/steroid. Wait 2–4 weeks after flare settles to start allopurinol (with flare prophylaxis)."
    },

    // ==================== CPS: ENT & OPHTHALMOLOGY ====================
    {
      id: "cps-ent-1",
      paper: "CPS",
      type: "sba",
      topic: "ENT & Ophthalmology",
      difficulty: "Core",
      stem: "A 69-year-old woman presents with sudden severe unilateral eye pain, blurred vision, haloes around lights, headache, and vomiting. On examination the right eye is red with a hazy cornea and a fixed mid-dilated pupil. What is the diagnosis?",
      options: [
        "Acute anterior uveitis",
        "Acute angle-closure glaucoma",
        "Bacterial conjunctivitis",
        "Episcleritis",
        "Subconjunctival haemorrhage"
      ],
      correctIndex: 1,
      explanation:
        "Painful red eye + hazy cornea + fixed mid-dilated pupil + nausea/vomiting + haloes is classic acute angle-closure glaucoma — an ophthalmic emergency requiring immediate same-day hospital referral (topical pilocarpine, acetazolamide, timolol) to prevent permanent blindness.",
      pearl: "Acute angle-closure glaucoma = 'rock-hard' red eye, hazy cornea, FIXED mid-dilated pupil, haloes + vomiting → emergency!"
    },
    {
      id: "cps-ent-2",
      paper: "CPS",
      type: "sba",
      topic: "ENT & Ophthalmology",
      difficulty: "Intermediate",
      stem: "A 32-year-old man wakes up with sudden complete inability to move the right side of his face, including inability to raise his eyebrow or tightly close his right eye. Limb power and speech are normal. Otoscopy shows no vesicles. What is the best initial treatment?",
      options: [
        "Oral prednisolone within 72 hours of symptom onset + eye protection (lubricants/taping)",
        "Urgent CT head and IV thrombolysis",
        "Oral aciclovir monotherapy",
        "No treatment needed; avoid eye drops",
        "Urgent referral to neurosurgery"
      ],
      correctIndex: 0,
      explanation:
        "Forehead involvement indicates a lower motor neuron (LMN) facial nerve palsy — Bell's palsy. NICE recommends oral prednisolone within 72 hours of onset (e.g. 50 mg daily for 10 days or 25 mg BD for 10 days) plus artificial tears and eye taping at night to prevent exposure keratitis. Note: vesicles in the ear canal would suggest Ramsay Hunt syndrome (add antiviral).",
      pearl: "LMN (Bell's palsy) affects forehead; UMN (stroke) spares forehead. Give prednisolone <72h + eye protection."
    },

    // ==================== CPS: RENAL & INFECTIOUS DISEASE ====================
    {
      id: "cps-ren-1",
      paper: "CPS",
      type: "sba",
      topic: "Renal & Urology",
      difficulty: "Core",
      stem: "A 66-year-old man presents with visible painless haematuria on two occasions over the past week. He has no dysuria or fever. What is the most appropriate next step according to NICE NG12?",
      options: [
        "Treat empirically for UTI with nitrofurantoin",
        "Urgent 2-week-wait suspected urological cancer referral (bladder cancer pathway)",
        "Repeat urine dipstick in 4 weeks",
        "Arrange routine PSA only",
        "Advise increased oral fluid intake and reassure"
      ],
      correctIndex: 1,
      explanation:
        "In patients aged ≥45 with unexplained visible haematuria without UTI (or visible haematuria persisting after successful UTI treatment), NICE NG12 mandates an urgent suspected cancer (2-week-wait) referral for bladder cancer.",
      pearl: "Bladder cancer 2WW: Age ≥45 + unexplained visible haematuria (no UTI); OR age ≥60 + non-visible haematuria + dysuria/high WCC."
    },
    {
      id: "cps-id-1",
      paper: "CPS",
      type: "sba",
      topic: "Infectious Disease",
      difficulty: "Core",
      stem: "A 22-year-old non-pregnant woman presents with dysuria and urinary frequency for 2 days. She is systemically well with no loin pain or fever. Urine dipstick is positive for nitrites and leukocytes. eGFR is 92 mL/min. Which is the preferred first-line antibiotic under NICE guidance?",
      options: [
        "Nitrofurantoin 100 mg modified-release BD for 3 days",
        "Ciprofloxacin 500 mg BD for 7 days",
        "Amoxicillin 500 mg TDS for 7 days",
        "Co-amoxiclav 625 mg TDS for 7 days",
        "Nitrofurantoin 100 mg MR BD for 14 days"
      ],
      correctIndex: 0,
      explanation:
        "First-line NICE treatment for uncomplicated lower UTI in non-pregnant women (with eGFR ≥45 mL/min) is nitrofurantoin 100 mg MR BD for 3 days (or trimethoprim 200 mg BD for 3 days if low risk of resistance). Men and pregnant women receive 7-day courses.",
      pearl: "Uncomplicated UTI: Non-pregnant women = 3 days nitrofurantoin (avoid if eGFR <45; trimethoprim if low resistance risk). Men/pregnant = 7 days."
    },

    // ==================== CPS: HAEMATOLOGY ====================
    {
      id: "cps-haem-1",
      paper: "CPS",
      type: "sba",
      topic: "Haematology",
      difficulty: "Core",
      stem: "A 61-year-old man is found to have Hb 96 g/L, MCV 71 fL, and ferritin 8 µg/L. He has no obvious GI bleeding and takes no NSAIDs. What is the single most important next step alongside starting iron replacement?",
      options: [
        "Check vitamin B12 and folate and review in 6 months",
        "Urgent suspected cancer (2WW) GI referral for bidirectional investigation (OGD & FIT/colonoscopy pathway)",
        "Start lifelong oral ferrous sulfate without further investigation",
        "Assume dietary deficiency and advise red meat intake",
        "Arrange bone marrow biopsy"
      ],
      correctIndex: 1,
      explanation:
        "Unexplained iron deficiency anaemia (IDA) in men of ANY age or post-menopausal women requires urgent exclusion of occult GI malignancy (gastric/colorectal cancer), even in the absence of overt GI symptoms.",
      pearl: "IDA in men or post-menopausal women = GI cancer until excluded (don't just prescribe iron and forget!)."
    },

    // ==================== PD: RANKING SCENARIOS (REAL SJT PROXIMITY SCORING) ====================
    {
      id: "pd-rank-1",
      paper: "PD",
      type: "ranking",
      topic: "Patient Safety & Raising Concerns",
      difficulty: "Core",
      stem: "You are an FY2 doctor on a busy medical ward. During handover, you notice that the specialty registrar on call (Dr Patel) smells faintly of alcohol, appears slightly unsteady, and is about to review an acutely unwell patient. Rank the following actions in order of appropriateness (1 = most appropriate, 5 = least appropriate).",
      options: [
        {
          id: "A",
          text: "Speak privately with Dr Patel right away to express your concern and ask him to step away from patient care while you contact the on-call consultant.",
          idealRank: 1,
          rationale: "Directly addresses immediate patient safety calmly, professionally, and privately while ensuring appropriate senior escalation."
        },
        {
          id: "B",
          text: "Immediately inform the on-call consultant of your observation so patient care is safely covered and the concern is managed formally.",
          idealRank: 2,
          rationale: "Crucial escalation to protect patients, though speaking briefly/privately with the colleague first (when safe) is ideal courtesy; if unsafe, go straight to consultant."
        },
        {
          id: "C",
          text: "Tell the ward nurse in charge privately that you have a concern and ask her to hold off asking Dr Patel to perform procedures until a senior attends.",
          idealRank: 3,
          rationale: "Helps contain immediate clinical risk, though discussing suspicions with nursing staff without direct senior escalation risks gossip and isn't a definitive solution."
        },
        {
          id: "D",
          text: "Observe Dr Patel from a distance during the ward round and only report it if he actually makes a clinical error.",
          idealRank: 4,
          rationale: "Unacceptable risk to patient safety — you must act BEFORE harm occurs, not wait for an error."
        },
        {
          id: "E",
          text: "Ignore the smell as he may have used mouthwash and is under a lot of stress; say nothing to anyone.",
          idealRank: 5,
          rationale: "Fails your fundamental GMC duty to protect patients from risk of harm posed by a colleague's health or conduct."
        }
      ],
      explanation:
        "Under GMC Good Medical Practice, patient safety always comes first. If you suspect a colleague is impaired on duty, act promptly and proportionately: address the immediate safety risk, speak calmly if appropriate, and escalate to the supervising/on-call consultant immediately.",
      pearl: "GMC Raising Concerns: Immediate patient safety first → don't wait for harm → escalate to senior/on-call consultant → document objectively."
    },
    {
      id: "pd-rank-2",
      paper: "PD",
      type: "ranking",
      topic: "Confidentiality",
      difficulty: "Core",
      stem: "A 17-year-old boy attends your GP surgery for STI screening. He tests positive for chlamydia and refuses to tell his parents, who are registered at the same practice. Later that afternoon, his mother calls reception demanding to know what happened during his appointment because she 'still pays for everything'. Rank the actions in order of appropriateness.",
      options: [
        {
          id: "A",
          text: "Politely inform the mother that you cannot confirm whether her son attended or discuss any details without his consent due to confidentiality.",
          idealRank: 1,
          rationale: "Upholds legal and GMC confidentiality rules. Even confirming attendance breaches confidentiality."
        },
        {
          id: "B",
          text: "Ask reception to tell the mother that any queries about her son's care must be raised directly with him, and document the call.",
          idealRank: 2,
          rationale: "Maintains confidentiality appropriately, though it slightly misses offering a brief empathetic boundary directly as the clinician."
        },
        {
          id: "C",
          text: "Call the boy afterwards to let him know his mother enquired and offer further support around partner notification and follow-up.",
          idealRank: 3,
          rationale: "Supportive of the patient, though secondary to immediately protecting confidentiality during the mother's call."
        },
        {
          id: "D",
          text: "Confirm that he attended for a minor issue but refuse to mention chlamydia.",
          idealRank: 4,
          rationale: "Still a breach of confidentiality — confirming attendance and hinting at the reason discloses protected information."
        },
        {
          id: "E",
          text: "Explain to the mother that he has chlamydia because he is under 18 and she deserves to know.",
          idealRank: 5,
          rationale: "Serious unlawful breach of confidentiality. Patients aged 16–17 (and Gillick-competent under-16s) have the same right to confidentiality as adults."
        }
      ],
      explanation:
        "A 17-year-old is presumed competent and has full confidentiality rights unless there is a serious risk of harm/safeguarding concern or legal obligation. Never disclose—or even confirm attendance—to parents without consent.",
      pearl: "GMC Confidentiality: Do NOT confirm attendance, test, or diagnosis without consent. Age 16+ presumed competent."
    },
    {
      id: "pd-rank-3",
      paper: "PD",
      type: "ranking",
      topic: "Probity & Duty of Candour",
      difficulty: "Core",
      stem: "You are a surgical trainee running behind in clinic. When prescribing analgesia on discharge for a patient, you realise 2 hours later that you wrote penicillin-based co-amoxiclav instead of a non-penicillin alternative for a patient with a documented mild rash allergy. The patient has left the hospital with the prescription. Rank the actions in order of appropriateness.",
      options: [
        {
          id: "A",
          text: "Telephone the patient immediately to advise them not to take the medication, apologise honestly, arrange a safe replacement, and inform your senior.",
          idealRank: 1,
          rationale: "Protects the patient immediately, follows Duty of Candour (open, honest apology), fixes the prescription, and involves senior oversight."
        },
        {
          id: "B",
          text: "Contact the hospital/community pharmacy urgently to verify whether the script was dispensed while also informing your supervising consultant.",
          idealRank: 2,
          rationale: "Helpful step to prevent dispensing, though contacting the patient directly must not be delayed if they already have the prescription."
        },
        {
          id: "C",
          text: "Submit a clinical incident report (Datix) and reflect on how to prevent future prescribing errors after resolving the immediate risk.",
          idealRank: 3,
          rationale: "Essential governance/learning step once immediate patient safety and Duty of Candour have been handled."
        },
        {
          id: "D",
          text: "Update the clinic letter silently to list the correct allergy and hope the patient notices the label before taking the tablets.",
          idealRank: 4,
          rationale: "Fails to protect the patient from imminent harm and breaches honesty/Duty of Candour."
        },
        {
          id: "E",
          text: "Do nothing since the documented allergy was only a mild rash and not anaphylaxis.",
          idealRank: 5,
          rationale: "Completely unacceptable — risks a severe allergic reaction and conceals a prescribing error."
        }
      ],
      explanation:
        "Duty of Candour requires being open, honest, and apologetic when things go wrong. Always prioritise stopping harm first (call patient), provide a safe alternative, notify your senior, and log an incident report for system learning.",
      pearl: "Duty of Candour steps: 1) Prevent/mitigate harm immediately 2) Apologise & explain honestly 3) Escalate 4) Incident report & reflect."
    },
    {
      id: "pd-rank-4",
      paper: "PD",
      type: "ranking",
      topic: "Communication & Team Working",
      difficulty: "Core",
      stem: "An angry relative approaches you at the nurses' station shouting that his elderly mother has waited 4 hours for pain relief and nobody cares. Other patients and visitors are staring. Rank your actions from most to least appropriate.",
      options: [
        {
          id: "A",
          text: "Remain calm, acknowledge his frustration empathetically, invite him into a quiet side room to listen, and check immediately on his mother's analgesia.",
          idealRank: 1,
          rationale: "De-escalates safely, preserves privacy/dignity, shows empathy, AND addresses the patient's clinical need promptly."
        },
        {
          id: "B",
          text: "Apologise sincerely for the delay, ask the nurse looking after his mother for an immediate update, and assure him she will be reviewed urgently.",
          idealRank: 2,
          rationale: "Very good immediate clinical action and apology, though moving the conversation to a quiet area also protects confidentiality."
        },
        {
          id: "C",
          text: "Ask him politely to lower his voice so other patients aren't disturbed, then explain why the ward is short-staffed today.",
          idealRank: 3,
          rationale: "Setting boundaries is reasonable, but making excuses about staffing feels defensive and doesn't address his mother's pain."
        },
        {
          id: "D",
          text: "Hand him a hospital complaints leaflet and tell him to email PALS if he is unhappy.",
          idealRank: 4,
          rationale: "Dismissive in the moment; ignores both his distress and his mother's urgent need for analgesia."
        },
        {
          id: "E",
          text: "Shout back that he is being rude to hardworking staff and tell him to leave the ward or you'll call security.",
          idealRank: 5,
          rationale: "Escalates conflict unprofessionally. Security is only appropriate if there is an actual threat of violence/aggression that cannot be de-escalated."
        }
      ],
      explanation:
        "In conflict scenarios, de-escalate with a calm tone, move to a private space, validate feelings without being defensive, and focus on solving the patient's immediate clinical problem.",
      pearl: "Angry relative formula: Calm tone + Private space + Empathy/apology + Immediate action for patient (avoid blaming staff/system)."
    },
    {
      id: "pd-rank-5",
      paper: "PD",
      type: "ranking",
      topic: "Consent & Capacity",
      difficulty: "Core",
      stem: "An 82-year-old man with mild dementia is admitted with urosepsis and needs IV antibiotics and fluids. He insists on leaving hospital right now because 'the milkman is coming'. He cannot recall that he has an infection or understand the risk of dying if untreated, even after clear simple explanation. Rank the actions in order of appropriateness.",
      options: [
        {
          id: "A",
          text: "Formally assess and document his mental capacity for this specific decision, involve his family/close contacts if available, and act in his best interests under the MCA 2005.",
          idealRank: 1,
          rationale: "Follows Mental Capacity Act 2005 precisely: decision-specific capacity assessment, best interests consultation, and clear documentation."
        },
        {
          id: "B",
          text: "Spend extra time explaining his infection and the need for treatment in simple language, perhaps involving a trusted family member to help reassure him.",
          idealRank: 2,
          rationale: "Supporting understanding and maximizing capacity is a core MCA principle, though formal documentation of lack of capacity is needed to treat."
        },
        {
          id: "C",
          text: "Inform your consultant/senior registrar of your capacity assessment and discuss whether DoLS/safeguarding measures are required if he continues trying to leave.",
          idealRank: 3,
          rationale: "Appropriate senior oversight and legal protection when restricting liberty in a patient lacking capacity."
        },
        {
          id: "D",
          text: "Ask him to sign a self-discharge form against medical advice and let him walk out.",
          idealRank: 4,
          rationale: "Unsafe and legally flawed — a patient who lacks capacity CANNOT make a valid refusal or sign a self-discharge against medical advice."
        },
        {
          id: "E",
          text: "Tell security to physically hold him down and sedate him immediately without assessing capacity or speaking to a senior.",
          idealRank: 5,
          rationale: "Excessive, potentially unlawful use of force without proper capacity assessment, least-restrictive consideration, or senior input."
        }
      ],
      explanation:
        "Under the Mental Capacity Act 2005, assume capacity first and maximise support; assess whether the patient can Understand, Retain, Weigh up, and Communicate the decision. If lacking capacity, act in their best interests using the least restrictive option.",
      pearl: "MCA 4-stage functional test: Understand • Retain • Weigh up • Communicate. Decision-specific & time-specific!"
    },
    {
      id: "pd-rank-6",
      paper: "PD",
      type: "ranking",
      topic: "Prioritisation & Workload",
      difficulty: "Core",
      stem: "You are the lone FY2 covering 3 medical wards overnight. Your bleep goes off with 5 jobs simultaneously. Rank the jobs in order of priority to address first (1 = first, 5 = last).",
      options: [
        {
          id: "A",
          text: "Assess a patient whose NEWS2 score has jumped from 2 to 8 with hypotension (BP 82/50) and new confusion.",
          idealRank: 1,
          rationale: "Immediate life-threatening deterioration (likely sepsis/shock). Needs urgent ABCDE assessment and escalation."
        },
        {
          id: "B",
          text: "Review a patient with acute chest pain and ST-segment changes reported on ECG by the ward nurse.",
          idealRank: 2,
          rationale: "Time-critical potential STEMI/ACS. If two emergencies occur simultaneously, send an urgent call to senior/arrest team to see the second immediately."
        },
        {
          id: "C",
          text: "Re-site a blocked IV cannula in a dehydrated patient due for scheduled IV antibiotics in 1 hour.",
          idealRank: 3,
          rationale: "Important clinical task to prevent missed essential antibiotics, but stable compared to active emergencies."
        },
        {
          id: "D",
          text: "Prescribe paracetamol for a patient with a mild tension headache (NEWS2 0).",
          idealRank: 4,
          rationale: "Comfort measure; can wait briefly until unstable patients are safely managed."
        },
        {
          id: "E",
          text: "Rewrite a worn-out discharge summary for a patient scheduled to go home tomorrow afternoon.",
          idealRank: 5,
          rationale: "Routine administrative task; lowest priority overnight."
        }
      ],
      explanation:
        "Prioritise by ABCDE / immediate threat to life and limb. When two genuine emergencies clash simultaneously (A & B), ALWAYS escalate early so both patients are seen concurrently by the team.",
      pearl: "On-call rule: Sickest patient first (NEWS2 ≥7 / ABCDE). If 2 emergencies happen at once → delegate/escalate immediately!"
    },
    {
      id: "pd-rank-7",
      paper: "PD",
      type: "ranking",
      topic: "Social Media & Professionalism",
      difficulty: "Core",
      stem: "After an exhausting night shift in A&E, you notice a fellow trainee has posted a photo on a public social media account showing a funny X-ray with the caption 'You won't believe what this drunk bloke at bed 4 swallowed tonight!' No name is visible, though the hospital wrist-band date is readable. Rank your actions from most to least appropriate.",
      options: [
        {
          id: "A",
          text: "Speak privately with your colleague right away, explain why it breaches GMC confidentiality/social media guidance, and advise them to delete it immediately.",
          idealRank: 1,
          rationale: "Direct, supportive, and stops further harm swiftly. Even without a name, date + location + unusual clinical detail can identify a patient."
        },
        {
          id: "B",
          text: "If your colleague refuses to delete the post or you believe serious harm/identifiability occurred, escalate to your educational/clinical supervisor or Caldicott Guardian.",
          idealRank: 2,
          rationale: "Appropriate escalation if the colleague lacks insight or refuses to rectify a confidentiality breach."
        },
        {
          id: "C",
          text: "Remind the trainee informally at handover about keeping private accounts and anonymising educational discussions properly.",
          idealRank: 3,
          rationale: "Well-intentioned education, but fails to directly request deletion of the live offending post."
        },
        {
          id: "D",
          text: "Comment publicly under the post warning them 'Dude, delete this before the GMC sees it!'",
          idealRank: 4,
          rationale: "Draws even more public attention to the post and looks unprofessional in a public forum."
        },
        {
          id: "E",
          text: "Like and share the post because no patient name is written in the caption.",
          idealRank: 5,
          rationale: "Actively amplifies a confidentiality breach and mocks a vulnerable patient — serious breach of GMC Good Medical Practice."
        }
      ],
      explanation:
        "GMC social media guidance states doctors must maintain the same professional standards online as in person. Never post identifiable—or jigsaw-identifiable—patient images, and never mock patients.",
      pearl: "Jigsaw identification = combining date/ward/unusual condition can identify a patient even with NO name shown."
    },
    {
      id: "pd-rank-8",
      paper: "PD",
      type: "ranking",
      topic: "Wellbeing & Safe Working",
      difficulty: "Core",
      stem: "You have just finished a gruelling 13-hour night shift and feel severely sleep-deprived and dizzy. Your colleague calls in sick last minute, and the rota coordinator asks if you can stay on for an extra 4 hours to cover morning ward round alone. Rank your actions from most to least appropriate.",
      options: [
        {
          id: "A",
          text: "Politely decline because you are fatigued and unsafe to practise, notify the on-call consultant/manager of the staffing gap so safe cover is arranged, and rest.",
          idealRank: 1,
          rationale: "Recognising your own limits when fatigued protects patients (GMC requirement) while responsibly helping trigger safe escalation for rota cover."
        },
        {
          id: "B",
          text: "Offer to spend 15 minutes giving a thorough safe verbal and written handover to whoever covers before leaving to sleep.",
          idealRank: 2,
          rationale: "Supports safe continuity of care during the transition without continuing to make solo clinical decisions while impaired."
        },
        {
          id: "C",
          text: "Ask the rota coordinator to check locum/bank cover and inform your supervisor afterward about the recurrent understaffing pressure.",
          idealRank: 3,
          rationale: "Constructive systems escalation, though secondary to immediately declining unsafe solo cover."
        },
        {
          id: "D",
          text: "Agree to stay for the full 4 hours alone powered by strong coffee so you don't let the team down.",
          idealRank: 4,
          rationale: "Heroic-sounding but unsafe — working while dizzy and severely fatigued dramatically increases serious clinical errors."
        },
        {
          id: "E",
          text: "Leave immediately without telling anyone or handing over your sick patients.",
          idealRank: 5,
          rationale: "Abandons patients without handover, creating immediate risk of missed critical care."
        }
      ],
      explanation:
        "Good Medical Practice explicitly requires doctors to look after their own health and recognise when fatigue impairs patient safety. Decline unsafe shifts clearly, never abandon patients without handover, and ensure staffing gaps are escalated.",
      pearl: "Fatigue = patient safety risk. Never agree to unsafe solo cover, and never leave without handing over."
    },

    // ==================== PD: MULTI-SELECT (PICK 3 OF 8 — REAL MSRA FORMAT) ====================
    {
      id: "pd-multi-1",
      paper: "PD",
      type: "multi",
      topic: "Safeguarding",
      difficulty: "Core",
      stem: "A 4-year-old boy is brought to ED by his father with a spiral fracture of the humerus. The father says 'he rolled off the sofa', which seems inconsistent with the injury. He is agitated and wants to take the boy home immediately. Select the THREE most appropriate actions to take.",
      options: [
        "Explain calmly and transparently to the father that you have a duty to make sure all children are kept safe and need to involve the paediatric team.",
        "Escalate immediately to the ED consultant / senior paediatrician and the named safeguarding lead.",
        "Document the history verbatim, exact injury descriptions (with body map), timing, and observations objectively.",
        "Accuse the father directly of hurting the child so he confesses quickly.",
        "Discharge the child home with a GP follow-up letter because the father seems upset.",
        "Refuse to speak to the father at all and secretly call his workplace.",
        "Check if the child has previous ED attendances or a Child Protection Plan flag according to local safeguarding policy.",
        "Wait until Monday morning before mentioning it to social services because it is Friday evening."
      ],
      correctIndices: [1, 2, 6],
      explanation:
        "With suspected non-accidental injury (inconsistent spiral humerus fracture) and an agitated parent wishing to leave, prioritise immediate child safety: escalate immediately to the senior clinician/paediatrician and named safeguarding lead, document the history verbatim with an objective body map, and check prior attendances/Child Protection Plan flags. Never discharge or delay until Monday.",
      pearl: "Suspected NAI: Senior/safeguarding escalation + verbatim objective notes/body map + check records/CPP. Never delay over a weekend!"
    },
    {
      id: "pd-multi-2",
      paper: "PD",
      type: "multi",
      topic: "Probity & Honesty",
      difficulty: "Core",
      stem: "You discover that a colleague you admire has signed off three of your colleagues' logbook procedures without actually witnessing them, saying 'everyone knows they can do it'. He offers to sign yours too so you can finish your ARCP on time. Select the THREE most appropriate actions.",
      options: [
        "Politely refuse the offer to have unwitnessed procedures signed off.",
        "Explain clearly to your colleague why falsifying training records compromises integrity and patient safety.",
        "Escalate the concern to your educational supervisor or training programme director.",
        "Accept the sign-off just this once because your ARCP deadline is tomorrow.",
        "Post anonymously about it in the hospital trainee WhatsApp group.",
        "Offer to arrange properly supervised sessions so you can genuinely get your procedures signed off.",
        "Ignore what he did for others as long as you don't accept it yourself.",
        "Delete your logbook entirely so nobody asks questions."
      ],
      correctIndices: [0, 2, 5],
      explanation:
        "Probity is absolute in GMC Good Medical Practice. You must refuse fraudulent sign-offs (0), arrange legitimate supervised sign-offs (5), and escalate ongoing falsification of assessments appropriately to your educational supervisor/TPD (2) so patient safety and training integrity are protected.",
      pearl: "ARCP/Logbook integrity: NEVER sign or accept unwitnessed sign-offs. Refuse + escalate + arrange proper supervision."
    },
    {
      id: "pd-multi-3",
      paper: "PD",
      type: "multi",
      topic: "Equality, Diversity & Inclusion",
      difficulty: "Core",
      stem: "You are reviewing a 67-year-old woman who speaks limited English and has come for results of a CT scan showing probable lung cancer. Her 12-year-old granddaughter offers to translate for her because 'she always helps at the shops'. Select the THREE most appropriate actions.",
      options: [
        "Decline using the 12-year-old granddaughter to break bad news or translate complex medical information.",
        "Arrange a professional, accredited medical interpreter (in-person or telephone/video).",
        "Check gently with the patient about her communication preferences and offer a follow-up appointment promptly once an interpreter is present.",
        "Proceed immediately using the granddaughter so the patient doesn't have to wait.",
        "Speak very loudly and slowly in English using hand gestures to convey the diagnosis.",
        "Tell the granddaughter privately about the cancer first and ask her to soften it for her grandmother.",
        "Use a random non-clinical hospital cleaner who speaks the language from the corridor.",
        "Document the communication barrier and the plan to use a qualified interpreter."
      ],
      correctIndices: [0, 1, 7],
      explanation:
        "Using a minor child (or untrained family/staff) to interpret sensitive or bad-news diagnoses is inappropriate, emotionally harmful, and risks confidentiality/inaccuracy. Decline politely (0), arrange a qualified medical interpreter (1), and document clearly (7).",
      pearl: "Language barrier + sensitive news: NEVER use children or random staff as interpreters. Use accredited medical interpreter & document."
    },
    {
      id: "pd-multi-4",
      paper: "PD",
      type: "multi",
      topic: "Clinical Governance & Quality",
      difficulty: "Core",
      stem: "Over the last two weeks on your ward, you notice three different patients have received delayed insulin doses because the ward drug charts are confusingly separated into two folders. Nobody has come to serious harm yet. Select the THREE most appropriate actions.",
      options: [
        "Submit incident reports (Datix) highlighting the systemic near-miss pattern with insulin charts.",
        "Raise the issue with the ward sister/lead pharmacist and consultant to review chart layout immediately.",
        "Keep quiet because none of the patients actually suffered serious harm.",
        "Propose a practical quality improvement solution (e.g. unified insulin folder / handover check) and involve the multidisciplinary team.",
        "Blame the junior nurses on shift during morning handover.",
        "Rewrite every patient's insulin doses onto your personal notebook to keep in your pocket.",
        "Ignore it because you are rotating to another ward next month.",
        "Tell patients to bring their own pens from home without informing nursing staff."
      ],
      correctIndices: [0, 1, 3],
      explanation:
        "Near-misses are golden opportunities to prevent serious harm. Report via Datix (0), involve ward/pharmacy/consultant leads right away (1), and contribute constructively to a sustainable MDT/QIP fix (3).",
      pearl: "Systemic near-miss: Don't wait for harm or blame individuals. Datix + escalate to MDT/pharmacy leads + QIP fix."
    }
  ],

  flashcards: [
    { id: "fc-1", paper: "CPS", topic: "Cardiology", front: "NICE NG136 Step 1 Hypertension treatment?", back: "• Age <55 (non-Black) OR T2DM → ACEi or ARB\n• Age ≥55 OR Black African/Caribbean (no T2DM) → CCB (e.g. amlodipine)\n• Target clinic BP: <140/90 (<150/90 if ≥80 yrs)." },
    { id: "fc-2", paper: "CPS", topic: "Cardiology", front: "4 foundational drug pillars of HFrEF?", back: "1. ACEi/ARB (or ARNI)\n2. Beta-blocker (bisoprolol/carvedilol/nebivolol)\n3. MRA (spironolactone/eplerenone)\n4. SGLT2 inhibitor (dapagliflozin/empagliflozin)." },
    { id: "fc-3", paper: "CPS", topic: "Cardiology", front: "AF stroke prevention: CHA2DS2-VASc thresholds?", back: "• Men ≥2 / Women ≥3 → Offer anticoagulation (DOAC first-line).\n• Men = 1 → Consider anticoagulation.\n• NEVER offer aspirin monotherapy." },
    { id: "fc-4", paper: "CPS", topic: "Respiratory", front: "Updated 2024 NICE/BTS/SIGN asthma first-line (age ≥12)?", back: "Low-dose ICS/formoterol used as needed (AIR therapy). No SABA-only treatment in newly diagnosed adults." },
    { id: "fc-5", paper: "CPS", topic: "Respiratory", front: "Acute COPD exacerbation community treatment?", back: "Increase bronchodilators + Oral prednisolone 30 mg OD for 5 days + 5-day antibiotic (e.g. amoxicillin / doxycycline) if purulent sputum/infection signs. Target SpO2: 88–92%." },
    { id: "fc-6", paper: "CPS", topic: "Endocrinology", front: "When to add SGLT2 inhibitor early in T2DM?", back: "Established CVD, heart failure, OR high CV risk (QRISK ≥10%) OR CKD with ACR ≥3 (on top of metformin)." },
    { id: "fc-7", paper: "CPS", topic: "Endocrinology", front: "DKA diagnostic triad?", back: "1. Hyperglycaemia (>11 mmol/L or known DM)\n2. Ketonaemia (≥3.0 mmol/L) or significant ketonuria (2+)\n3. Acidosis (pH <7.3 or bicarbonate <15 mmol/L)." },
    { id: "fc-8", paper: "CPS", topic: "Endocrinology", front: "First-line drug for hyperthyroidism (Graves')?", back: "Carbimazole (titration or block-and-replace). In 1st trimester pregnancy → Propylthiouracil (PTU). Warn about AGRANULOCYTOSIS (sore throat/fever → urgent FBC!)." },
    { id: "fc-9", paper: "CPS", topic: "Gastroenterology", front: "NICE NG12 Upper GI 2WW Endoscopy criteria?", back: "• Dysphagia at ANY age, OR\n• Age ≥55 + weight loss + (upper abdo pain / reflux / dyspepsia)." },
    { id: "fc-10", paper: "CPS", topic: "Gastroenterology", front: "Coeliac disease serology preparation?", back: "Must eat gluten in >1 meal/day for ≥6 weeks before testing. Order BOTH tTG-IgA and Total IgA (to rule out IgA deficiency)." },
    { id: "fc-11", paper: "CPS", topic: "Neurology", front: "Suspected TIA within 7 days — immediate action?", back: "Aspirin 300 mg OD STAT (unless contraindicated) + specialist review within 24 hours. No driving for ≥1 month after a single TIA." },
    { id: "fc-12", paper: "CPS", topic: "Neurology", front: "Giant Cell Arteritis (GCA) steroid dosing?", back: "• No visual symptoms → Oral prednisolone 40–60 mg STAT.\n• Visual symptoms → IV methylprednisolone + same-day ophthalmology. NEVER wait for biopsy." },
    { id: "fc-13", paper: "CPS", topic: "Neurology", front: "Bell's palsy vs Stroke (facial palsy)?", back: "Bell's palsy (LMN): forehead INVOLVED (cannot raise eyebrow). Tx: prednisolone within 72h + eye protection. Stroke (UMN): forehead SPARED." },
    { id: "fc-14", paper: "CPS", topic: "Psychiatry", front: "Mental Health Act 1983: S2 vs S3 vs S5(2) vs S136?", back: "• S2: Assessment, up to 28 days (2 drs + AMHP)\n• S3: Treatment, up to 6 months\n• S5(2): Doctor hold for existing inpatient, 72 hours\n• S136: Police power (public place → place of safety), 24h (+12h)." },
    { id: "fc-15", paper: "CPS", topic: "Psychiatry", front: "Lithium toxicity precipitants & warning signs?", back: "Triggers: Dehydration, NSAIDs, ACEi/ARBs, Thiazides.\nSigns: Coarse tremor, ataxia, dysarthria, vomiting, confusion (level >1.5 mmol/L)." },
    { id: "fc-16", paper: "CPS", topic: "Paediatrics", front: "NICE NG143 Fever RED flags by age?", back: "• Age <3 months + T ≥38.0°C = RED (immediate admission)\n• Age 3–6 months + T ≥39.0°C = RED." },
    { id: "fc-17", paper: "CPS", topic: "Paediatrics", front: "Croup first-line medication?", back: "Single dose of oral dexamethasone (0.15 mg/kg) for ALL severities. Severe croup adds nebulised adrenaline + oxygen." },
    { id: "fc-18", paper: "CPS", topic: "Paediatrics", front: "Key UK paediatric milestone red flags?", back: "• No smile by 10 weeks\n• Not sitting unsupported by 12 months\n• Not walking independently by 18 months\n• No single words by 18 months\n• Loss of previously acquired skills (ANY age)." },
    { id: "fc-19", paper: "CPS", topic: "O&G", front: "Key UKMEC 4 contraindications to COCP?", back: "• Migraine WITH aura\n• Smoker ≥35 yrs smoking ≥15/day\n• History of VTE/PE, stroke, or ischaemic heart disease\n• <6 weeks postpartum if breastfeeding\n• Breast cancer (current)." },
    { id: "fc-20", paper: "CPS", topic: "O&G", front: "UK Cervical Screening intervals?", back: "• Ages 25–49: every 3 years\n• Ages 50–64: every 5 years\n• Primary HPV test first; cytology only if HPV+." },
    { id: "fc-21", paper: "CPS", topic: "Dermatology", front: "Suspected malignant melanoma action?", back: "Urgent 2WW suspected cancer referral. NEVER perform punch/shave biopsy or cryotherapy in primary care (Breslow thickness needed!)." },
    { id: "fc-22", paper: "CPS", topic: "MSK & Rheumatology", front: "Acute gout management & allopurinol timing?", back: "Treat flare with NSAID (+PPI), colchicine, or short oral steroid. Wait 2–4 weeks AFTER flare settles to initiate allopurinol (start with prophylaxis)." },
    { id: "fc-23", paper: "CPS", topic: "ENT & Ophthalmology", front: "Acute angle-closure glaucoma triad/signs?", back: "Severe red painful eye + hazy cornea + FIXED mid-dilated pupil + haloes + nausea/vomiting → emergency ophthalmology!" },
    { id: "fc-24", paper: "CPS", topic: "Renal & Urology", front: "NICE NG12 Bladder Cancer 2WW visible haematuria?", back: "Age ≥45 with unexplained visible haematuria (no UTI), OR persistent/recurrent visible haematuria after UTI treatment." },
    { id: "fc-25", paper: "CPS", topic: "Infectious Disease", front: "Key antidotes (Pharmacology rapid-fire)?", back: "• Paracetamol → N-acetylcysteine\n• Opioids → Naloxone\n• Warfarin (major bleed) → Vit K + PCC\n• Beta-blocker → Glucagon\n• Tricyclics (broad QRS) → IV NaHCO3." },
    { id: "fc-26", paper: "PD", topic: "Consent & Capacity", front: "Mental Capacity Act 2005 4-part test?", back: "To have capacity for a specific decision at a specific time, a person must be able to:\n1. Understand\n2. Retain\n3. Weigh up\n4. Communicate." },
    { id: "fc-27", paper: "PD", topic: "Confidentiality", front: "When can confidentiality be breached WITHOUT consent?", back: "1. Required by law / court order / statutory notification\n2. Public interest (risk of death or serious harm to others)\n3. Patient lacks capacity & disclosure is in best interests." },
    { id: "fc-28", paper: "PD", topic: "Probity & Duty of Candour", front: "Duty of Candour 4 golden steps?", back: "1. Stop/mitigate harm immediately\n2. Speak openly & apologise honestly\n3. Inform senior / supervising clinician\n4. File incident report (Datix) & reflect." },
    { id: "fc-29", paper: "PD", topic: "Safeguarding", front: "Suspected child abuse — core actions?", back: "1. Child safety first — escalate to senior/paeds/named safeguarding lead immediately\n2. Objective verbatim notes + body map\n3. Check previous attendances/CPP flags\n4. Do NOT delay over evenings/weekends." },
    { id: "fc-30", paper: "PD", topic: "Wellbeing & Safe Working", front: "Colleague appears impaired/intoxicated on shift?", back: "Prioritise immediate patient safety. Speak calmly/privately if safe so they step back, and escalate immediately to the on-call consultant. Never wait for an error to happen." }
  ],

  guidelines: [
    {
      id: "gl-card",
      paper: "CPS",
      title: "Cardiology & Hypertension (NICE NG136 / AF / HFrEF)",
      tags: ["Hypertension", "AF", "Heart Failure"],
      summary: "Essential thresholds, step-wise antihypertensives, and AF anticoagulation rules.",
      points: [
        "Diagnose HTN using ABPM/HBPM (Clinic ≥140/90 → ABPM/HBPM ≥135/85 = Stage 1; ≥150/95 / ≥160/100 = Stage 2).",
        "Step 1 HTN: <55 (non-Black) OR T2DM → ACEi/ARB. ≥55 OR Black African/Caribbean (no T2DM) → CCB.",
        "Step 2: ACEi/ARB + CCB (or thiazide-like diuretic). Step 3: ACEi/ARB + CCB + thiazide-like (indapamide/chlortalidone).",
        "Step 4 (resistant HTN): Confirm compliance + ABPM → K+ ≤4.5: low-dose spironolactone; K+ >4.5: alpha/beta-blocker.",
        "AF: Offer DOAC if CHA2DS2-VASc ≥2 (men) or ≥3 (women); consider if men = 1. Assess bleeding with ORBIT.",
        "HFrEF 4 pillars: ACEi/ARNI + Beta-blocker + MRA + SGLT2i. Avoid NSAIDs & verapamil/diltiazem."
      ]
    },
    {
      id: "gl-resp",
      paper: "CPS",
      title: "Respiratory (Asthma 2024, COPD, PE/DVT)",
      tags: ["Asthma", "COPD", "PE"],
      summary: "Updated NICE/BTS/SIGN asthma pathway and acute COPD rules.",
      points: [
        "Asthma (≥12 yrs, 2024 NICE/BTS/SIGN): First-line is low-dose ICS/formoterol PRN (AIR). Next: low-dose MART → moderate-dose MART.",
        "FeNO ≥40 ppb (adults) supports asthma diagnosis alongside spirometry/bronchodilator reversibility or peak flow variability.",
        "COPD exacerbation: Oral prednisolone 30 mg OD × 5 days + 5-day antibiotic if purulent sputum/systemic features + target SpO2 88–92%.",
        "PE (2-level Wells): Score >4 (PE likely) → immediate CTPA (+ interim anticoagulation). Score ≤4 → D-dimer first."
      ]
    },
    {
      id: "gl-endo",
      paper: "CPS",
      title: "Endocrinology & Diabetes (NICE NG28 / Thyroid)",
      tags: ["Diabetes", "SGLT2i", "Thyroid"],
      summary: "Modern T2DM escalation and thyroid red flags.",
      points: [
        "T2DM first-line: Metformin (start MR if GI side effects). Add SGLT2i early if CVD, heart failure, QRISK ≥10%, or CKD with ACR ≥3.",
        "Sick day rules: Temporarily hold SGLT2i ('SADMANS': SGLT2i, ACEi, Diuretics, Metformin, ARBs, NSAIDs, Sulfonylureas) during acute dehydrating illness.",
        "Subclinical hypothyroidism: TSH >10 (on 2 tests) → treat with levothyroxine. TSH 4–10 → retest in 3–6 months + TPO Abs.",
        "Carbimazole / PTU counselling: Stop drug and get URGENT FBC if sore throat, mouth ulcers, or fever (agranulocytosis)."
      ]
    },
    {
      id: "gl-paed",
      paper: "CPS",
      title: "Paediatrics & Fever Red Flags (NICE NG143)",
      tags: ["Fever", "Croup", "Milestones"],
      summary: "Traffic light sepsis thresholds, croup, and developmental red flags.",
      points: [
        "Fever RED flags: <3 months with T ≥38.0°C OR 3–6 months with T ≥39.0°C → immediate emergency paediatric admission.",
        "Other RED features: Pale/mottled/blue skin, non-blanching rash, weak/high-pitched cry, grunting, RR >60, SpO2 <92%.",
        "Croup: Oral dexamethasone 0.15 mg/kg single dose for ALL severities. Severe adds nebulised adrenaline + O2.",
        "Developmental red flags: No smile 10w • Not sitting 12m • Not walking 18m • No single words 18m • Regression at ANY age."
      ]
    },
    {
      id: "gl-og",
      paper: "CPS",
      title: "O&G Essentials (UKMEC, Early Pregnancy, Screening)",
      tags: ["UKMEC", "Ectopic", "Screening"],
      summary: "High-yield contraception contraindications and UK screening programmes.",
      points: [
        "COCP UKMEC 4: Migraine WITH aura, smoker ≥35 (≥15/day), previous VTE/stroke/IHD, <6w postpartum breastfeeding.",
        "Early pregnancy pain/bleeding: Ectopic until proven otherwise. Stable → same-day EPU (TVUSS). Unstable → resuscitation.",
        "Cervical screening: 25–49 every 3 years; 50–64 every 5 years (primary HPV test).",
        "Breast screening: Women 50–71 every 3 years. Bowel screening (FIT): Ages 50–74 every 2 years (expanding in England)."
      ]
    },
    {
      id: "gl-psych",
      paper: "CPS",
      title: "Psychiatry & Mental Health Act 1983",
      tags: ["MHA", "Lithium", "Depression"],
      summary: "Core MHA sections frequently tested in both CPS and PD.",
      points: [
        "Section 2: Assessment (up to 28 days) — 2 doctors (1 S12 approved) + AMHP.",
        "Section 3: Treatment (up to 6 months, renewable) — known diagnosis + treatment available.",
        "Section 5(2): Doctor's holding power for existing inpatients only (up to 72 hours). S5(4): Nurse's hold (6 hours).",
        "Section 136: Police power from public place to place of safety (up to 24h, extendable by 12h).",
        "Lithium toxicity (>1.5 mmol/L): Triggered by dehydration, NSAIDs, ACEi/ARBs, thiazides."
      ]
    },
    {
      id: "gl-2ww",
      paper: "CPS",
      title: "UK 2WW Cancer Referrals & DVLA Quick Rules",
      tags: ["2WW", "NICE NG12", "DVLA"],
      summary: "Classic referral thresholds and driving restrictions tested in MSRA.",
      points: [
        "Upper GI: Dysphagia (any age) OR ≥55 + weight loss + (upper abdo pain / reflux / dyspepsia).",
        "Lower GI: FIT ≥10 µg Hb/g (in symptomatic patients) OR rectal/anal mass/unexplained anal ulceration.",
        "Bladder: ≥45 unexplained visible haematuria (no UTI) OR ≥60 non-visible haematuria + dysuria/high WCC.",
        "Lung: ≥40 + unexplained haemoptysis → direct 2WW. Urgent CXR (<2w) if ≥40 + ≥2 symptoms (or ≥1 if ever-smoker).",
        "DVLA Group 1 (car): Single TIA → no driving 1 month (multiple TIAs = 3 months). First unprovoked seizure → 6 months (12m if epilepsy diagnosis)."
      ]
    },
    {
      id: "gl-gmc",
      paper: "PD",
      title: "GMC Good Medical Practice (2024) — PD Framework",
      tags: ["GMC", "SJT", "Ethics"],
      summary: "The core principles used to rank MSRA Professional Dilemma options.",
      points: [
        "Patient safety ALWAYS comes first — escalate concerns promptly; never wait for harm to occur.",
        "Confidentiality: Do NOT even confirm attendance without consent. Patients ≥16 presumed competent; Fraser guidelines for <16 contraception.",
        "Duty of Candour: Stop harm → apologise openly & honestly → inform senior → submit Datix → reflect.",
        "Capacity (MCA 2005): Decision- & time-specific. Understand • Retain • Weigh up • Communicate. Best interests = least restrictive option.",
        "Probity & Teamwork: Refuse falsified logbooks/shortcuts. De-escalate conflict privately, empathetically, and focus on patient care.",
        "Personal wellbeing: Declining unsafe shifts due to fatigue protects patients — always hand over safely."
      ]
    }
  ],

  starterTasks: [
    { id: "task-1", text: "Complete 10 CPS practice questions (Cardiology & Respiratory)", done: false, day: "Mon" },
    { id: "task-2", text: "Drill 4 PD Ranking scenarios & review GMC rationales", done: false, day: "Tue" },
    { id: "task-3", text: "Review due flashcards (spaced repetition)", done: false, day: "Wed" },
    { id: "task-4", text: "Read 2WW Cancer Referral & Fever Traffic Light cheat sheets", done: false, day: "Thu" },
    { id: "task-5", text: "Take 1 Timed Mixed Mini-Mock at real exam pace", done: false, day: "Fri" },
    { id: "task-6", text: "Review all Incorrect & Flagged questions from the week", done: false, day: "Sat" },
    { id: "task-7", text: "Add 5 custom high-yield questions/flashcards from your notes", done: false, day: "Sun" }
  ]
};
