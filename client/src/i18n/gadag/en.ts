// Gadag District Health Resource Pack content (English).
// General information only. Verify current official rules locally.

export const gadagEn = {
  ui: {
    plateTitle: "Build a plate for today",
    plateHint: "Tap the foods you will eat today. The page shows what is missing.",
    plateCovered: "On your plate",
    plateMissing: "Add something from",
    plateAll: "Good. Your plate has all five groups.",
    plateClear: "Clear",
    why: "Why it helps",
    how: "How to prepare it safely",
    schemeHow: "How to check or apply",
    quizTitle: "Quick health quiz",
    quizHint: "Choose one answer for each question, then check.",
    quizCheck: "Check answers",
    quizRight: "Right",
    quizWrong: "Not right",
    quizScore: "{right} of {total} right",
    quizReset: "Try again",
  },
  mother: {
    title: "Mother and Child Care",
    intro: "Care for the mother and the baby, from the Gadag district health resource pack. General information only.",
    note: "For personal advice, talk to a doctor, nurse or ASHA worker. In an emergency, call 112 or 108 and do not wait.",
    stages: [
      {
        id: "pregnancy",
        label: "Pregnancy",
        blocks: [
          {
            heading: "Pregnancy registration",
            points: [
              "Register the pregnancy early at the nearest government health facility or through the local health worker.",
              "Start antenatal care and get the MCP card or RCH record.",
              "Do this as early as possible after you know you are pregnant.",
            ],
          },
          {
            heading: "Antenatal check-ups",
            points: [
              "Go to all scheduled check-ups.",
              "Ask the clinician about blood pressure, haemoglobin, blood group, urine tests and the baby's growth.",
              "Ask about any tests that are advised in your area.",
              "Follow the dates given by the health facility.",
            ],
          },
          {
            heading: "Food in pregnancy",
            points: [
              "Eat varied meals: cereals or millets, pulses, vegetables, fruit, milk or curd, and safe protein foods.",
              "Take iron-folic acid and calcium only as the health worker tells you.",
              "Do not take medicine on your own. Follow the dose and duration given.",
            ],
          },
          {
            heading: "Danger signs: go to hospital at once",
            urgent: true,
            points: [
              "Bleeding from the vagina.",
              "Severe headache or blurred vision.",
              "Fits or convulsions.",
              "Severe belly pain.",
              "Fever or trouble breathing.",
              "Water leaking.",
              "The baby moves much less.",
              "Do not wait for the next routine visit.",
            ],
          },
          {
            heading: "Birth preparation",
            points: [
              "Fix the delivery facility, a vehicle, a birth companion, an emergency contact and money or documents.",
              "Plan for delivery by a skilled person at a health facility.",
              "Talk about this during your check-ups.",
            ],
          },
        ],
      },
      {
        id: "newborn",
        label: "After birth",
        blocks: [
          {
            heading: "Newborn care",
            points: [
              "Keep the baby warm and dry.",
              "Start breastfeeding within the first hour if possible. Give colostrum (the first thick milk).",
              "Do not give any food or drink before breast milk.",
              "Keep the cord clean and dry.",
              "Go to the health centre at once for poor feeding, fever, cold skin, fast or hard breathing, or a sleepy baby.",
            ],
          },
          {
            heading: "Breastfeeding",
            points: [
              "Give only breast milk for the first 6 months.",
              "From 6 months, give soft, thick and varied home food along with breast milk.",
              "Continue breastfeeding up to 2 years or more.",
              "Ask for help if feeding is hard.",
            ],
          },
        ],
      },
      {
        id: "child",
        label: "Child growth",
        blocks: [
          {
            heading: "Growth check",
            points: [
              "Check the baby's weight and growth at routine visits.",
              "Talk to a health worker about poor weight gain, feeding trouble, growth worries or repeated illness.",
              "Use the child's MCP card or growth record.",
            ],
          },
          {
            heading: "Vaccines",
            points: [
              "Follow the current Universal Immunization Programme (UIP) schedule and the child's MCP card.",
              "Ask the ANM or health facility for due dates and missed doses.",
              "The schedule can change. Check the dates locally.",
            ],
          },
          {
            heading: "Growth and play",
            points: [
              "Talk, sing, play and respond to the child.",
              "Watch movement, speech, hearing, vision and interest in people.",
              "Ask a doctor early if a milestone is missed or a skill is lost.",
            ],
          },
        ],
      },
    ],
  },
  nutrition: {
    title: "Food and Nutrition",
    intro: "Healthy food for the whole family from local Gadag foods. Safe, cheap and easy to find.",
    note: "If a child is very thin, weak or not growing well, ask a doctor or ASHA worker. Do not give medicine on your own.",
    groups: [
      { id: "grain", label: "Cereals and millets", hint: "Ragi, jowar, bajra or rice" },
      { id: "protein", label: "Pulses and protein", hint: "Dal, chana, groundnut" },
      { id: "veg", label: "Vegetables and greens", hint: "Leafy greens and vegetables" },
      { id: "fruit", label: "Seasonal fruit", hint: "Fruit in season" },
      { id: "dairy", label: "Milk and curd", hint: "Milk or curd" },
    ],
    foods: [
      {
        id: "ragi",
        name: "Ragi (finger millet)",
        group: "grain",
        contributes: "Gives energy, fibre and minerals. Can be part of a varied diet.",
        prep: "Make ragi mudde, porridge or dosa. For babies over 6 months, give a soft, thick texture that fits the age.",
      },
      {
        id: "jowar",
        name: "Jowar (sorghum)",
        group: "grain",
        contributes: "A cereal that adds variety and fibre.",
        prep: "Eat jowar rotti with dal, greens or vegetable palya.",
      },
      {
        id: "bajra",
        name: "Bajra (pearl millet)",
        group: "grain",
        contributes: "Adds cereal variety and minerals.",
        prep: "Use in rotti or porridge. Eat with pulses and vegetables.",
      },
      {
        id: "pulses",
        name: "Pulses and groundnut",
        group: "protein",
        contributes: "Give plant protein and other nutrients.",
        prep: "Serve well-cooked dal, usli or groundnut chutney. Do not give whole nuts to small children. They can choke.",
      },
      {
        id: "greens",
        name: "Leafy vegetables",
        group: "veg",
        contributes: "Give folate, vitamin A, iron and fibre.",
        prep: "Wash well and cook well. Use local greens when you get them.",
      },
      {
        id: "milk",
        name: "Milk and curd",
        group: "dairy",
        contributes: "Give protein and calcium.",
        prep: "Use boiled or pasteurized milk. Do not use raw milk.",
      },
      {
        id: "fruit",
        name: "Seasonal fruit",
        group: "fruit",
        contributes: "Give vitamins, minerals and fibre.",
        prep: "Wash and serve in small pieces or mashed, as fits the age.",
      },
    ],
    tips: [
      {
        heading: "Balanced plate",
        points: [
          "Combine a cereal or millet, a pulse or protein food, vegetables, fruit and milk or curd.",
          "Change the foods through the week. Use safe water and clean vessels.",
        ],
      },
      {
        heading: "Food safety",
        points: [
          "Wash hands, cook well, store food safely and use clean drinking water.",
          "This stops diarrhoea and food-borne illness.",
        ],
      },
      {
        heading: "Baby feeding reminder",
        points: [
          "Breast milk only for the first 6 months. Start extra food from 6 months along with breast milk.",
          "Do not give honey before 1 year. Avoid foods that can choke. Do not force-feed.",
        ],
      },
    ],
  },
  schemes: {
    title: "Government Schemes",
    intro: "Health schemes listed in the Gadag district health resource pack. Rules can change. Check before you apply.",
    note: "Scheme names, money, eligibility and application steps can change. Do not trust this summary alone. Check the current official rules at a government hospital, PHC or with the ASHA worker.",
    categories: [
      { id: "all", label: "All" },
      { id: "mother", label: "Mothers" },
      { id: "child", label: "Children" },
      { id: "family", label: "Families" },
      { id: "treatment", label: "Hospital treatment" },
      { id: "tele", label: "Online doctor advice" },
    ],
    schemes: [
      {
        id: "jsy",
        name: "Janani Suraksha Yojana (JSY)",
        category: "mother",
        purpose: "Cash help for eligible pregnant women who give birth in a health facility.",
        how: "Ask the ASHA worker, ANM or government health facility about current eligibility, documents and payment.",
      },
      {
        id: "jssk",
        name: "Janani Shishu Suraksha Karyakram (JSSK)",
        category: "mother",
        purpose: "Free services at public hospitals for eligible pregnant women and sick newborns or infants.",
        how: "Confirm the covered services and the hospital arrangements at the public hospital.",
      },
      {
        id: "pmmvy",
        name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
        category: "mother",
        purpose: "Maternity benefit support for eligible women, as per current scheme rules.",
        how: "Check eligibility, how to apply and the documents with the Anganwadi, health staff or official scheme staff.",
      },
      {
        id: "poshan",
        name: "POSHAN 2.0 and Anganwadi services",
        category: "child",
        purpose: "Nutrition and early-childcare services through the Anganwadi centre, with extra food and support for eligible groups.",
        how: "Ask the local Anganwadi worker about service days and eligibility.",
      },
      {
        id: "uip",
        name: "Universal Immunization Programme (UIP)",
        category: "child",
        purpose: "Routine vaccines for eligible pregnant women and children at public health services.",
        how: "Check the MCP card and ask the ANM for the current schedule and the session place.",
      },
      {
        id: "pmjay",
        name: "Ayushman Bharat PM-JAY / state health coverage",
        category: "treatment",
        purpose: "Hospital treatment cover for eligible families under the national or state scheme.",
        how: "Before planned treatment, check your eligibility and the listed hospitals in official channels.",
      },
      {
        id: "esanjeevani",
        name: "eSanjeevani",
        category: "tele",
        purpose: "Government online doctor service for eligible people who cannot go to a clinic.",
        how: "Check how to use it and if it is available in official government channels.",
      },
    ],
  },
  awareness: {
    title: "Health Awareness",
    intro: "Simple health messages from the Gadag resource pack. Read the topics and try the quiz.",
    note: "This page gives general information only. It does not replace a doctor. In an emergency, call 112 or 108.",
    topics: [
      {
        id: "hands",
        name: "Handwashing",
        key: "Wash hands with soap and safe water before cooking or eating, and after using the toilet or cleaning a child.",
        action: "Use the full handwashing steps.",
      },
      {
        id: "water",
        name: "Safe drinking water",
        key: "Use safe water and clean storage vessels.",
        action: "Boil, filter or treat water as local health advice says.",
      },
      {
        id: "diarrhoea",
        name: "Diarrhoea",
        key: "Continue breastfeeding and give ORS as advised. For children, zinc is given under health-worker guidance.",
        action: "Get urgent care for blood in stool, cannot drink, sleepy, dehydration or getting worse.",
      },
      {
        id: "fever",
        name: "Fever",
        key: "Watch the signs. Do not take antibiotics without a doctor.",
        action: "Ask a doctor for high or long fever, hard breathing, confusion, fits, or fever in a very young baby.",
      },
      {
        id: "tb",
        name: "Tuberculosis (TB)",
        key: "Long cough, fever, night sweats or weight loss need a test. TB can be cured.",
        action: "Use a government health centre for the test. Complete the treatment as prescribed.",
      },
      {
        id: "anaemia",
        name: "Anaemia",
        key: "Iron-rich food and iron-folic acid, as prescribed, help to stop or treat anaemia.",
        action: "Ask for a test and follow the doctor's plan. Food alone may not be enough.",
      },
      {
        id: "ncd",
        name: "Blood pressure and sugar",
        key: "Check blood pressure and sugar as advised. Cut tobacco, alcohol, extra salt and sitting all day.",
        action: "Use the check-up service at the nearest health facility.",
      },
      {
        id: "mental",
        name: "Mental health",
        key: "Emotional pain needs support and care. Listen without judging.",
        action: "Contact a health worker or emergency service if someone may harm themselves or others.",
      },
      {
        id: "teen",
        name: "Adolescent health",
        key: "Support food, menstrual hygiene, mental well-being and timely care without stigma.",
        action: "Use adolescent-friendly health services where they exist.",
      },
      {
        id: "misinfo",
        name: "Health misinformation",
        key: "Do not stop treatment or delay care because of social media claims.",
        action: "Confirm health information with a qualified health worker or an official health source.",
      },
    ],
    quiz: [
      {
        q: "A child has loose stools. What should you do?",
        options: ["Stop food and water", "Continue breastfeeding and give ORS as advised", "Give only plain water"],
        answer: 1,
        why: "Continue breastfeeding and give ORS as advised. Zinc is given under health-worker guidance.",
      },
      {
        q: "A cough has lasted more than 2 weeks. What should you do?",
        options: ["Wait a few more weeks", "Take leftover antibiotics", "Get tested for TB at a government health centre"],
        answer: 2,
        why: "Long cough, fever, night sweats or weight loss need a TB test. TB can be cured.",
      },
      {
        q: "You feel better after some weeks of TB medicine. Can you stop it?",
        options: ["Yes, stop at once", "No, complete the treatment as prescribed", "Stop when the cough is gone"],
        answer: 1,
        why: "Complete the treatment as prescribed. Do not stop early on your own.",
      },
      {
        q: "A person looks pale and tired. Is iron-rich food alone enough for anaemia?",
        options: ["Yes, food alone is always enough", "No, ask for a test and follow the doctor's plan", "No, buy iron tablets on your own"],
        answer: 1,
        why: "Food alone may not be enough. Ask for a test and follow the doctor's plan.",
      },
      {
        q: "A social media post says your medicine is harmful. What should you do?",
        options: ["Stop the medicine at once", "Delay your check-up", "Ask a health worker or official health source"],
        answer: 2,
        why: "Do not stop treatment or delay care because of social media claims.",
      },
      {
        q: "What helps to stop diarrhoea and food illness?",
        options: ["Eating food kept out for hours", "Washing hands, cooking well, storing food safely and using clean water", "Drinking water without boiling"],
        answer: 1,
        why: "Wash hands, cook well, store food safely and use clean drinking water.",
      },
    ],
  },
};
