// Historical questions already displayed on the public Projects page.
// This list only describes past examples. It makes no claim about current status.
export const projectQuestions = [
  {
    "id": "ky-ahead",
    "name": "KY-AHEAD",
    "question": "How do we help more people get the cancer screening they are due for?",
    "updated": "2026-07-04",
    "image": "/media/research/ky-ahead-concept.png",
    "imageAlt": "Illustration of a cancer screening reminder"
  },
  {
    "id": "dr-retinopathy-rural-ky",
    "name": "Rural Diabetic Retinopathy Screening",
    "question": "Could AI-supported screening help catch diabetic eye disease earlier in rural Kentucky?",
    "updated": "2026-07-01",
    "image": "/media/research/retinopathy-concept.png",
    "imageAlt": "Retinal image alongside a portable camera"
  },
  {
    "id": "whole-blood-drone",
    "name": "Whole-Blood Drone Delivery",
    "question": "Can whole blood stay at the right temperature and remain intact during a drone flight?",
    "updated": "2026-07-17",
    "image": "/media/research/blood-drone-concept.png",
    "imageAlt": "A drone carrying an insulated container"
  },
  {
    "id": "virtual-clinic",
    "name": "Virtual Clinic",
    "question": "How can students practice clinical conversations before they see real patients?",
    "updated": "2026-06-15",
    "image": "/media/research/virtual-clinic-concept.png",
    "imageAlt": "Illustration of a simulated clinic visit"
  },
  {
    "id": "markey-hpv-pap",
    "name": "HPV/Pap Patient Education",
    "question": "How can we make abnormal HPV and Pap results easier to understand?",
    "updated": "2026-05-26",
    "image": "/media/research/hpv-pap-education-concept.png",
    "imageAlt": "Illustration about understanding screening results"
  },
  {
    "id": "hrsa-rural-learning",
    "name": "AI-Guided Rural Health Learning Collaborative",
    "question": "How can rural care teams practice difficult cases and learn from each other across distance?",
    "updated": "2026-06-30",
    "image": "/media/research/rural-learning-collaborative-concept.png",
    "imageAlt": "Illustration of rural teams learning together"
  },
  {
    "id": "ai-clinical-reasoning",
    "name": "AI Assessment & Clinical Reasoning Research",
    "question": "Where does generative AI help clinical reasoning, and where can it mislead?",
    "updated": "2026-06-17",
    "image": "/media/research/clinical-reasoning-concept.png",
    "imageAlt": "Illustration about reasoning through a clinical case"
  },
  {
    "id": "hep-c-smart-bottles",
    "name": "Hep C Smart Pill Bottle Pilot",
    "question": "Could smart pill-bottle signals help care teams find adherence problems sooner?",
    "updated": "2026-06-30",
    "image": "/media/research/hep-c-smart-bottle-concept.png",
    "imageAlt": "Illustration of a smart pill bottle"
  }
];

export type ProjectQuestion = (typeof projectQuestions)[number];
