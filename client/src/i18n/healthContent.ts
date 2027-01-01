import type { Language } from "./LanguageContext";
import type { ModuleId } from "./appCopy";

// Block 10: health information pages for Mother and Child Care, Food and
// Nutrition, Government Schemes and Health Awareness. General information only.

export type ContentTopic = {
  title: string;
  intro: string;
  blocks: Array<{ heading: string; points: string[] }>;
  note: string;
};

export type ContentModuleId = Extract<ModuleId, "mother" | "nutrition" | "schemes" | "awareness">;

export const CONTENT_MODULES: ContentModuleId[] = ["mother", "nutrition", "schemes", "awareness"];

export const healthContent: Record<Language, Record<ContentModuleId, ContentTopic>> = {
  en: {
    mother: {
      title: "Mother and Child Care",
      intro: "Simple care for the mother and the baby. This is general information only.",
      blocks: [
        {
          heading: "During pregnancy",
          points: [
            "Go to the doctor or health centre as soon as you think you are pregnant.",
            "Do not skip your regular check-ups.",
            "Take iron and folic acid tablets only as the doctor or ASHA worker tells you.",
            "Eat extra food, rest enough and drink safe water.",
            "Do not take any medicine without asking a doctor.",
          ],
        },
        {
          heading: "Danger signs: go to the hospital at once",
          points: [
            "Heavy bleeding or severe belly pain.",
            "Severe headache, blurred vision, or swelling of the face and hands.",
            "High fever or fits.",
            "The baby stops moving.",
            "Water breaks early, or labour pain starts before the due date.",
          ],
        },
        {
          heading: "After the birth",
          points: [
            "Breastfeed the baby within one hour of birth.",
            "Give only breast milk for the first 6 months. No water.",
            "Keep the baby warm and clean.",
            "Get the baby vaccinated on time.",
            "Ask the ASHA worker about check-ups for the mother and the baby.",
          ],
        },
        {
          heading: "Danger signs in a baby",
          points: [
            "The baby does not feed well.",
            "Fast or hard breathing.",
            "Fever, or the baby feels too cold.",
            "Yellow skin or yellow eyes.",
            "Go to the health centre at once.",
          ],
        },
      ],
      note: "For personal advice, talk to a doctor, nurse or ASHA worker. In an emergency, call 112 or 108 and do not wait.",
    },
    nutrition: {
      title: "Food and Nutrition",
      intro: "Healthy food for the whole family, using foods that are easy to find and cheap.",
      blocks: [
        {
          heading: "Build a healthy plate",
          points: [
            "Eat grains like rice, ragi or jowar.",
            "Eat dal, beans, groundnut or eggs for protein.",
            "Eat vegetables and greens every day.",
            "Eat fruit in season.",
            "Use only a little oil, salt and sugar.",
          ],
        },
        {
          heading: "Good foods that cost less",
          points: [
            "Ragi, jowar and bajra are cheap and very healthy.",
            "Groundnut, chana and horse gram give good protein.",
            "Green leafy vegetables like palak, drumstick leaves and amaranth are good.",
            "Sprouted beans are rich in vitamins.",
          ],
        },
        {
          heading: "For children and mothers",
          points: [
            "For the first 6 months, give a baby only breast milk.",
            "After 6 months, give soft home food along with breast milk.",
            "Add a little ghee or oil to a child's food.",
            "Pregnant and breastfeeding mothers need extra food and rest.",
          ],
        },
        {
          heading: "Stay safe with food and water",
          points: [
            "Drink boiled or filtered water.",
            "Wash hands with soap before cooking and before eating.",
            "Wash vegetables and fruit well.",
            "Eat food fresh. Do not eat food kept out for many hours.",
          ],
        },
      ],
      note: "If a child is very thin, weak or not growing well, ask a doctor or ASHA worker. Do not give medicine on your own.",
    },
    schemes: {
      title: "Government Schemes",
      intro: "Health schemes that families in Karnataka can use. Rules and amounts can change, so check before you apply.",
      blocks: [
        {
          heading: "Ayushman Bharat PM-JAY",
          points: [
            "Health cover of up to Rs 5 lakh per family per year for eligible poor families.",
            "It covers hospital treatment for many illnesses.",
            "Ask at a government hospital or health centre about your card.",
            "Keep your Aadhaar and ration card with you.",
          ],
        },
        {
          heading: "Ayushman Bharat: Arogya Karnataka",
          points: [
            "Karnataka's health scheme for eligible families.",
            "It covers treatment in government hospitals and listed private hospitals.",
            "Ask at the hospital help desk or ask your ASHA worker for the details.",
          ],
        },
        {
          heading: "For mothers",
          points: [
            "Janani Suraksha Yojana (JSY): cash help for delivery in a health centre.",
            "Pradhan Mantri Matru Vandana Yojana (PMMVY): money help for pregnant and breastfeeding mothers.",
            "Thayi Bhagya and Madilu scheme: free care and a free kit for mothers who deliver in a government hospital.",
          ],
        },
        {
          heading: "For girl children",
          points: [
            "Bhagyalakshmi scheme (Karnataka): a savings bond for a girl child from a poor family.",
            "Sukanya Samriddhi Yojana: a small savings account for a girl child.",
          ],
        },
      ],
      note: "Check the latest rules at your nearest government hospital, PHC or with the ASHA worker. Take your Aadhaar, ration card and bank passbook.",
    },
    awareness: {
      title: "Health Awareness",
      intro: "Simple steps to stop common illnesses and stay healthy.",
      blocks: [
        {
          heading: "Stop mosquitoes",
          points: [
            "Remove standing water from pots, tyres and tanks every week.",
            "Use a mosquito net at night.",
            "Wear clothes that cover the arms and legs.",
            "Use a mosquito repellent on the skin.",
            "Dengue and malaria come from mosquito bites. Fever with body pain, headache or chills needs a doctor visit.",
          ],
        },
        {
          heading: "Clean water and clean hands",
          points: [
            "Wash hands with soap after using the toilet and before eating.",
            "Drink boiled or filtered water.",
            "Eat food fresh and keep it covered.",
            "Use a toilet and keep it clean.",
          ],
        },
        {
          heading: "Tobacco and alcohol",
          points: [
            "Tobacco chewing and smoking cause cancer and heart disease.",
            "Alcohol harms the liver and the family.",
            "Ask for help to stop. The health centre can guide you.",
          ],
        },
        {
          heading: "Long-term illness",
          points: [
            "Get your blood pressure and sugar checked at the health centre.",
            "Take medicine only as the doctor says. Do not stop on your own.",
            "Walk every day, eat less oil and salt, and keep your weight in check.",
            "Do not miss your follow-up visits.",
          ],
        },
        {
          heading: "When to see a doctor",
          points: [
            "Fever for more than 2 to 3 days, or cough for more than 2 weeks.",
            "Blood in the sputum, or weight loss without a reason.",
            "Chest pain or trouble breathing: call 112 or 108 at once.",
            "Sudden weakness in an arm or leg, or trouble speaking: call 112 at once.",
          ],
        },
      ],
      note: "This page gives general information only. It does not replace a doctor. In an emergency, call 112 or 108.",
    },
  },

  kn: {
    mother: {
      title: "ತಾಯಿ ಮತ್ತು ಮಗುವಿನ ಆರೈಕೆ",
      intro: "ತಾಯಿ ಮತ್ತು ಮಗುವಿಗೆ ಸರಳ ಆರೈಕೆ. ಇದು ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ.",
      blocks: [
        {
          heading: "ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ",
          points: [
            "ಗರ್ಭಿಣಿ ಎಂದು ಗೊತ್ತಾದ ಕೂಡಲೇ ವೈದ್ಯರು ಅಥವಾ ಆರೋಗ್ಯ ಕೇಂದ್ರಕ್ಕೆ ಹೋಗಿ.",
            "ನಿಯಮಿತ ತಪಾಸಣೆ ತಪ್ಪಿಸಬೇಡಿ.",
            "ಕಬ್ಬಿಣ ಮತ್ತು ಫೋಲಿಕ್ ಆಸಿಡ್ ಮಾತ್ರೆಗಳನ್ನು ವೈದ್ಯರು ಅಥವಾ ಆಶಾ ಕಾರ್ಯಕರ್ತೆ ಹೇಳಿದಂತೆ ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ.",
            "ಹೆಚ್ಚು ಆಹಾರ ತಿನ್ನಿ, ಸಾಕಷ್ಟು ವಿಶ್ರಾಂತಿ ತೆಗೆದುಕೊಳ್ಳಿ, ಸುರಕ್ಷಿತ ನೀರು ಕುಡಿಯಿರಿ.",
            "ವೈದ್ಯರನ್ನು ಕೇಳದೆ ಯಾವುದೇ ಔಷಧ ತೆಗೆದುಕೊಳ್ಳಬೇಡಿ.",
          ],
        },
        {
          heading: "ಅಪಾಯದ ಲಕ್ಷಣಗಳು: ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ",
          points: [
            "ಹೆಚ್ಚಿನ ರಕ್ತಸ್ರಾವ ಅಥವಾ ತೀವ್ರ ಹೊಟ್ಟೆ ನೋವು.",
            "ತೀವ್ರ ತಲೆನೋವು, ಮಂಜು ಕಾಣುವುದು, ಅಥವಾ ಮುಖ ಮತ್ತು ಕೈಯಲ್ಲಿ ಊತ.",
            "ಹೆಚ್ಚಿನ ಜ್ವರ ಅಥವಾ ಫಿಟ್ಸ್.",
            "ಮಗುವಿನ ಚಲನೆ ನಿಂತುಹೋಗುವುದು.",
            "ನೀರು ಬೇಗ ಕುಸಿಯುವುದು, ಅಥವಾ ಹೆರಿಗೆ ದಿನಕ್ಕೆ ಮೊದಲೇ ಹೆರಿಗೆ ನೋವು ಶುರುವಾಗುವುದು.",
          ],
        },
        {
          heading: "ಹೆರಿಗೆಯ ನಂತರ",
          points: [
            "ಹೆರಿಗೆಯಾದ ಒಂದು ಗಂಟೆಯೊಳಗೆ ಮಗುವಿಗೆ ಎದೆಹಾಲುಣಿಸಿ.",
            "ಮೊದಲ 6 ತಿಂಗಳು ಎದೆಹಾಲು ಮಾತ್ರ ಕೊಡಿ. ನೀರು ಬೇಡ.",
            "ಮಗುವನ್ನು ಬೆಚ್ಚಗೆ ಮತ್ತು ಶುಚಿಯಾಗಿ ಇರಿಸಿ.",
            "ಮಗುವಿಗೆ ಸಮಯಕ್ಕೆ ಲಸಿಕೆ ಹಾಕಿಸಿ.",
            "ತಾಯಿ ಮತ್ತು ಮಗುವಿನ ತಪಾಸಣೆ ಬಗ್ಗೆ ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯನ್ನು ಕೇಳಿ.",
          ],
        },
        {
          heading: "ಮಗುವಿನಲ್ಲಿ ಅಪಾಯದ ಲಕ್ಷಣಗಳು",
          points: [
            "ಮಗು ಸರಿಯಾಗಿ ಹಾಲು ಕುಡಿಯುತ್ತಿಲ್ಲ.",
            "ಬೇಗ ಬೇಗ ಅಥವಾ ಕಷ್ಟದಿಂದ ಉಸಿರಾಡುತ್ತಿದೆ.",
            "ಜ್ವರ, ಅಥವಾ ಮಗು ತುಂಬಾ ತಣ್ಣಗಿದೆ.",
            "ಚರ್ಮ ಅಥವಾ ಕಣ್ಣು ಹಳದಿಯಾಗಿದೆ.",
            "ತಕ್ಷಣ ಆರೋಗ್ಯ ಕೇಂದ್ರಕ್ಕೆ ಹೋಗಿ.",
          ],
        },
      ],
      note: "ವೈಯಕ್ತಿಕ ಸಲಹೆಗಾಗಿ ವೈದ್ಯರು, ನರ್ಸ್ ಅಥವಾ ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯೊಂದಿಗೆ ಮಾತನಾಡಿ. ತುರ್ತಿನಲ್ಲಿ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ ಕಾಯಬೇಡಿ.",
    },
    nutrition: {
      title: "ಆಹಾರ ಮತ್ತು ಪೋಷಣೆ",
      intro: "ಇಡೀ ಕುಟುಂಬಕ್ಕೆ ಆರೋಗ್ಯಕರ ಆಹಾರ. ಸುಲಭವಾಗಿ ಸಿಗುವ ಮತ್ತು ಕಡಿಮೆ ಬೆಲೆಯ ಆಹಾರ ಬಳಸಿ.",
      blocks: [
        {
          heading: "ಆರೋಗ್ಯಕರ ತಟ್ಟೆ ತಯಾರಿಸಿ",
          points: [
            "ಅಕ್ಕಿ, ರಾಗಿ ಅಥವಾ ಜೋಳದಂತಹ ಧಾನ್ಯ ತಿನ್ನಿ.",
            "ಬೇಳೆ, ಕಾಳು, ಶೇಂಗಾ ಅಥವಾ ಮೊಟ್ಟೆ ತಿನ್ನಿ. ಇವು ಪ್ರೊಟೀನ್ ಕೊಡುತ್ತವೆ.",
            "ಪ್ರತಿದಿನ ತರಕಾರಿ ಮತ್ತು ಸೊಪ್ಪು ತಿನ್ನಿ.",
            "ಋತುವಿನ ಹಣ್ಣು ತಿನ್ನಿ.",
            "ಎಣ್ಣೆ, ಉಪ್ಪು ಮತ್ತು ಸಕ್ಕರೆ ಕಡಿಮೆ ಬಳಸಿ.",
          ],
        },
        {
          heading: "ಕಡಿಮೆ ಬೆಲೆಯ ಒಳ್ಳೆಯ ಆಹಾರ",
          points: [
            "ರಾಗಿ, ಜೋಳ ಮತ್ತು ಸಜ್ಜೆ ಅಗ್ಗ ಮತ್ತು ತುಂಬಾ ಆರೋಗ್ಯಕರ.",
            "ಶೇಂಗಾ, ಕಡಲೆ ಮತ್ತು ಹುರುಳಿ ಒಳ್ಳೆಯ ಪ್ರೊಟೀನ್ ಕೊಡುತ್ತವೆ.",
            "ಪಾಲಕ್, ಮುಂಗಾಯಿ ಸೊಪ್ಪು ಮತ್ತು ದಂಟು ಸೊಪ್ಪು ಒಳ್ಳೆಯವು.",
            "ಮೊಳಕೆ ಬಂದ ಕಾಳು ವಿಟಮಿನ್ ಭರಿತ.",
          ],
        },
        {
          heading: "ಮಕ್ಕಳು ಮತ್ತು ತಾಯಂದಿರಿಗೆ",
          points: [
            "ಮೊದಲ 6 ತಿಂಗಳು ಮಗುವಿಗೆ ಎದೆಹಾಲು ಮಾತ್ರ ಕೊಡಿ.",
            "6 ತಿಂಗಳ ನಂತರ ಎದೆಹಾಲಿನ ಜೊತೆ ಮೆದುವಾದ ಮನೆಯ ಆಹಾರ ಕೊಡಿ.",
            "ಮಗುವಿನ ಆಹಾರಕ್ಕೆ ಸ್ವಲ್ಪ ತುಪ್ಪ ಅಥವಾ ಎಣ್ಣೆ ಸೇರಿಸಿ.",
            "ಗರ್ಭಿಣಿ ಮತ್ತು ಎದೆಹಾಲುಣಿಸುವ ತಾಯಂದಿರಿಗೆ ಹೆಚ್ಚು ಆಹಾರ ಮತ್ತು ವಿಶ್ರಾಂತಿ ಬೇಕು.",
          ],
        },
        {
          heading: "ಆಹಾರ ಮತ್ತು ನೀರಿನ ಸುರಕ್ಷತೆ",
          points: [
            "ಕುದಿಸಿದ ಅಥವಾ ಫಿಲ್ಟರ್ ಮಾಡಿದ ನೀರು ಕುಡಿಯಿರಿ.",
            "ಅಡುಗೆ ಮಾಡುವ ಮೊದಲು ಮತ್ತು ತಿನ್ನುವ ಮೊದಲು ಸೋಪಿನಿಂದ ಕೈ ತೊಳೆಯಿರಿ.",
            "ತರಕಾರಿ ಮತ್ತು ಹಣ್ಣನ್ನು ಚೆನ್ನಾಗಿ ತೊಳೆಯಿರಿ.",
            "ಆಹಾರ ತಾಜಾ ಇರಲಿ. ಹಲವು ಗಂಟೆ ಹೊರಗೆ ಇಟ್ಟ ಆಹಾರ ತಿನ್ನಬೇಡಿ.",
          ],
        },
      ],
      note: "ಮಗು ತುಂಬಾ ಸಣ್ಣಗೆ, ದುರ್ಬಲವಾಗಿ ಇದ್ದರೆ ಅಥವಾ ಸರಿಯಾಗಿ ಬೆಳೆಯುತ್ತಿಲ್ಲ ಎಂದರೆ ವೈದ್ಯರು ಅಥವಾ ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯನ್ನು ಕೇಳಿ. ತಾವೇ ಔಷಧ ಕೊಡಬೇಡಿ.",
    },
    schemes: {
      title: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
      intro: "ಕರ್ನಾಟಕದ ಕುಟುಂಬಗಳು ಬಳಸಬಹುದಾದ ಆರೋಗ್ಯ ಯೋಜನೆಗಳು. ನಿಯಮ ಮತ್ತು ಮೊತ್ತ ಬದಲಾಗಬಹುದು, ಆದ್ದರಿಂದ ಅರ್ಜಿ ಮೊದಲು ಪರಿಶೀಲಿಸಿ.",
      blocks: [
        {
          heading: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ PM-JAY",
          points: [
            "ಅರ್ಹ ಬಡ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ಕುಟುಂಬಕ್ಕೆ 5 ಲಕ್ಷ ರೂಪಾಯಿವರೆಗೆ ಆರೋಗ್ಯ ವಿಮೆ.",
            "ಇದು ಅನೇಕ ಕಾಯಿಲೆಗಳ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆಯನ್ನು ಒಳಗೊಳ್ಳುತ್ತದೆ.",
            "ನಿಮ್ಮ ಕಾರ್ಡ್ ಬಗ್ಗೆ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ ಅಥವಾ ಆರೋಗ್ಯ ಕೇಂದ್ರದಲ್ಲಿ ಕೇಳಿ.",
            "ಆಧಾರ್ ಮತ್ತು ಪಡಿತರ ಚೀಟಿ ಜೊತೆಗೆ ಇಟ್ಟುಕೊಳ್ಳಿ.",
          ],
        },
        {
          heading: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್: ಆರೋಗ್ಯ ಕರ್ನಾಟಕ",
          points: [
            "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ಕರ್ನಾಟಕದ ಆರೋಗ್ಯ ಯೋಜನೆ.",
            "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ ಮತ್ತು ಪಟ್ಟಿಯಲ್ಲಿರುವ ಖಾಸಗಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಚಿಕಿತ್ಸೆ ಸಿಗುತ್ತದೆ.",
            "ವಿವರಕ್ಕಾಗಿ ಆಸ್ಪತ್ರೆಯ ಸಹಾಯ ಕೇಂದ್ರ ಅಥವಾ ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯನ್ನು ಕೇಳಿ.",
          ],
        },
        {
          heading: "ತಾಯಂದಿರಿಗೆ",
          points: [
            "ಜನನಿ ಸುರಕ್ಷಾ ಯೋಜನೆ (JSY): ಆರೋಗ್ಯ ಕೇಂದ್ರದಲ್ಲಿ ಹೆರಿಗೆಗೆ ನಗದು ಸಹಾಯ.",
            "ಪ್ರಧಾನಮಂತ್ರಿ ಮಾತೃ ವಂದನಾ ಯೋಜನೆ (PMMVY): ಗರ್ಭಿಣಿ ಮತ್ತು ಎದೆಹಾಲುಣಿಸುವ ತಾಯಂದಿರಿಗೆ ಹಣದ ಸಹಾಯ.",
            "ತಾಯಿ ಭಾಗ್ಯ ಮತ್ತು ಮದಿಲು ಯೋಜನೆ: ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಹೆರಿಗೆಗೆ ಉಚಿತ ಆರೈಕೆ ಮತ್ತು ಉಚಿತ ಕಿಟ್.",
          ],
        },
        {
          heading: "ಹೆಣ್ಣು ಮಕ್ಕಳಿಗೆ",
          points: [
            "ಭಾಗ್ಯಲಕ್ಷ್ಮಿ ಯೋಜನೆ (ಕರ್ನಾಟಕ): ಬಡ ಕುಟುಂಬದ ಹೆಣ್ಣು ಮಗುವಿಗೆ ಉಳಿತಾಯ ಬಾಂಡ್.",
            "ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ: ಹೆಣ್ಣು ಮಗುವಿಗೆ ಸಣ್ಣ ಉಳಿತಾಯ ಖಾತೆ.",
          ],
        },
      ],
      note: "ಇತ್ತೀಚಿನ ನಿಯಮಗಳನ್ನು ಹತ್ತಿರದ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ, PHC ಅಥವಾ ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ. ಆಧಾರ್, ಪಡಿತರ ಚೀಟಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಜೊತೆಗೆ ಒಯ್ಯಿರಿ.",
    },
    awareness: {
      title: "ಆರೋಗ್ಯ ಅರಿವು",
      intro: "ಸಾಮಾನ್ಯ ಕಾಯಿಲೆಗಳನ್ನು ತಡೆಯಲು ಮತ್ತು ಆರೋಗ್ಯವಾಗಿರಲು ಸರಳ ಹೆಜ್ಜೆಗಳು.",
      blocks: [
        {
          heading: "ಸೊಳ್ಳೆ ನಿಯಂತ್ರಣ",
          points: [
            "ಕುಂಡ, ಟೈರ್ ಮತ್ತು ಟ್ಯಾಂಕಿನಲ್ಲಿ ನಿಂತ ನೀರನ್ನು ಪ್ರತಿ ವಾರ ಖಾಲಿ ಮಾಡಿ.",
            "ರಾತ್ರಿ ಸೊಳ್ಳೆ ಬಲೆ ಬಳಸಿ.",
            "ಕೈ ಮತ್ತು ಕಾಲು ಮುಚ್ಚುವ ಬಟ್ಟೆ ಹಾಕಿಕೊಳ್ಳಿ.",
            "ಚರ್ಮಕ್ಕೆ ಸೊಳ್ಳೆ ನಿವಾರಕ ಹಚ್ಚಿ.",
            "ಡೆಂಗ್ಯೂ ಮತ್ತು ಮಲೇರಿಯಾ ಸೊಳ್ಳೆ ಕಡಿತದಿಂದ ಬರುತ್ತವೆ. ಜ್ವರದ ಜೊತೆ ಮೈನೋವು, ತಲೆನೋವು ಅಥವಾ ಚಳಿ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ನೋಡಿ.",
          ],
        },
        {
          heading: "ಶುದ್ಧ ನೀರು ಮತ್ತು ಶುಚಿ ಕೈ",
          points: [
            "ಶೌಚಾಲಯದ ನಂತರ ಮತ್ತು ತಿನ್ನುವ ಮೊದಲು ಸೋಪಿನಿಂದ ಕೈ ತೊಳೆಯಿರಿ.",
            "ಕುದಿಸಿದ ಅಥವಾ ಫಿಲ್ಟರ್ ಮಾಡಿದ ನೀರು ಕುಡಿಯಿರಿ.",
            "ಆಹಾರ ತಾಜಾ ತಿನ್ನಿ ಮತ್ತು ಮುಚ್ಚಿಡಿ.",
            "ಶೌಚಾಲಯ ಬಳಸಿ ಮತ್ತು ಅದನ್ನು ಶುಚಿಯಾಗಿ ಇರಿಸಿ.",
          ],
        },
        {
          heading: "ತಂಬಾಕು ಮತ್ತು ಮದ್ಯ",
          points: [
            "ತಂಬಾಕು ಜಗಿಯುವುದು ಮತ್ತು ಧೂಮಪಾನ ಕ್ಯಾನ್ಸರ್ ಮತ್ತು ಹೃದಯ ಕಾಯಿಲೆ ತರುತ್ತದೆ.",
            "ಮದ್ಯ ಲಿವರ್ ಮತ್ತು ಕುಟುಂಬಕ್ಕೆ ಹಾನಿ ಮಾಡುತ್ತದೆ.",
            "ಬಿಡಲು ಸಹಾಯ ಕೇಳಿ. ಆರೋಗ್ಯ ಕೇಂದ್ರ ಮಾರ್ಗದರ್ಶನ ಕೊಡುತ್ತದೆ.",
          ],
        },
        {
          heading: "ದೀರ್ಘಕಾಲದ ಕಾಯಿಲೆ",
          points: [
            "ಆರೋಗ್ಯ ಕೇಂದ್ರದಲ್ಲಿ ರಕ್ತದೊತ್ತಡ ಮತ್ತು ಸಕ್ಕರೆ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ.",
            "ವೈದ್ಯರು ಹೇಳಿದಂತೆ ಮಾತ್ರ ಔಷಧ ತೆಗೆದುಕೊಳ್ಳಿ. ತಾವೇ ನಿಲ್ಲಿಸಬೇಡಿ.",
            "ಪ್ರತಿದಿನ ನಡೆಯಿರಿ, ಎಣ್ಣೆ ಮತ್ತು ಉಪ್ಪು ಕಡಿಮೆ ಮಾಡಿ, ತೂಕ ನಿಯಂತ್ರಿಸಿ.",
            "ಮುಂದಿನ ತಪಾಸಣೆ ತಪ್ಪಿಸಬೇಡಿ.",
          ],
        },
        {
          heading: "ಯಾವಾಗ ವೈದ್ಯರನ್ನು ನೋಡಬೇಕು",
          points: [
            "2-3 ದಿನಕ್ಕಿಂತ ಹೆಚ್ಚು ಜ್ವರ, ಅಥವಾ 2 ವಾರಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೆಮ್ಮು.",
            "ಕಫದಲ್ಲಿ ರಕ್ತ, ಅಥವಾ ಕಾರಣವಿಲ್ಲದೆ ತೂಕ ಕಡಿಮೆಯಾಗುವುದು.",
            "ಎದೆ ನೋವು ಅಥವಾ ಉಸಿರಾಟಕ್ಕೆ ತೊಂದರೆ: ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.",
            "ಕೈ ಅಥವಾ ಕಾಲಿಗೆ ದಿಢೀರ್ ದುರ್ಬಲತೆ, ಅಥವಾ ಮಾತನಾಡಲು ತೊಂದರೆ: ತಕ್ಷಣ 112 ಗೆ ಕರೆ ಮಾಡಿ.",
          ],
        },
      ],
      note: "ಈ ಪುಟ ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ ಕೊಡುತ್ತದೆ. ಇದು ವೈದ್ಯರ ಬದಲಲ್ಲ. ತುರ್ತಿನಲ್ಲಿ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.",
    },
  },
};
