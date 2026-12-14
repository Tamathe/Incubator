/** Public speaker-series copy, checked December 5, 2026. Short titles updated December 14.
 * Session topics are working summaries from the booked spring lineup.
 * Profile/work links support biographies; they do not imply a promised demo.
 */
export type FridayCategory = "Design" | "Science" | "Health" | "Education" | "Business" | "Community";
export interface FridaySpeaker {
  id: string;
  name: string;
  role: string;
  affiliation: string;
  bio?: string;
  image: string;
  links: { label: string; href: string }[];
}
export interface FridaySeriesSession {
  id: string;
  date: string;
  title: string;
  shortTitle: string;
  topic: string;
  categories: FridayCategory[];
  speakerIds: string[];
  description: string;
  kind: "presentation" | "roundtable";
}
export const fridaySeries: {
  year: number;
  kickoff: { id: string; date: string; title: string; description: string };
  speakers: FridaySpeaker[];
  sessions: FridaySeriesSession[];
} = {
  "year": 2027,
  "kickoff": {
    "id": "spring-kickoff",
    "date": "2027-01-15",
    "title": "Spring kickoff and project updates",
    "description": "We’ll catch up on student projects and talk about what we’d like to work on this spring."
  },
  "speakers": [
    {
      "id": "jesse-voigt",
      "name": "Jesse Voigt",
      "role": "Co-founder, Studio Jesse James",
      "affiliation": "Architecture and design",
      "image": "/speakers/spring-2027/jesse-voigt.jpg",
      "links": [
        {
          "label": "Design practice",
          "href": "https://studiojessejames.com/"
        },
        {
          "label": "AI-informed student design",
          "href": "https://research.uky.edu/news/architecture-students-reimagine-lexington-warehouse-through-ai-informed-design"
        }
      ]
    },
    {
      "id": "jeff-cain",
      "name": "Jeff Cain",
      "role": "Professor and Vice Chair for Education",
      "affiliation": "UK College of Pharmacy",
      "bio": "Jeff directs the Office of Teaching Innovation & Scholarship and co-hosts Pharmacy Fika.",
      "image": "/speakers/spring-2027/jeff-cain.jpg",
      "links": [
        {
          "label": "Faculty profile",
          "href": "https://pharmacy.uky.edu/people/jeff-cain"
        },
        {
          "label": "AI conversation practice",
          "href": "https://uknow.uky.edu/node/250161"
        }
      ]
    },
    {
      "id": "akinbode-adedeji",
      "name": "Akinbode Adedeji",
      "role": "Professor of Food Process Engineering",
      "affiliation": "University of Kentucky",
      "image": "/speakers/spring-2027/akinbode-adedeji.jpg",
      "links": [
        {
          "label": "Research and publications",
          "href": "https://engr.uky.edu/people/akinbode-adedeji"
        },
        {
          "label": "Food Engineering Lab",
          "href": "https://bae.mgcafe.uky.edu/foodlab"
        }
      ]
    },
    {
      "id": "hady-sabra",
      "name": "Hady Sabra",
      "role": "PhD candidate, Hartz Lab",
      "affiliation": "UK Sanders-Brown Center on Aging",
      "image": "/speakers/spring-2027/hady-sabra.jpg",
      "links": [
        {
          "label": "Research profile",
          "href": "https://medicine.uky.edu/centers/sbcoa/users/hwsa223"
        },
        {
          "label": "Sanders-Brown research community",
          "href": "https://medicine.uky.edu/centers/sbcoa/our-trainees"
        }
      ]
    },
    {
      "id": "jon-bronner",
      "name": "Jon Bronner",
      "role": "Medical Director for Simulation",
      "affiliation": "UK HealthCare",
      "bio": "Jon is an emergency physician who teaches with clinical simulations.",
      "image": "/speakers/spring-2027/jon-bronner.jpg",
      "links": [
        {
          "label": "Faculty profile",
          "href": "https://medicine.uky.edu/departments/emergencymedicine/users/jmbr262"
        },
        {
          "label": "Shared simulation research (2025)",
          "href": "https://scholars.uky.edu/en/publications/defibrillate-cardiovert-pace-translating-skills-from-simulated-to/"
        }
      ]
    },
    {
      "id": "ryan-hunton",
      "name": "Ryan Hunton",
      "role": "Director, PA Academic Residency Program",
      "affiliation": "University of Kentucky",
      "bio": "Ryan is an emergency medicine physician assistant with an interest in point-of-care ultrasound and language models.",
      "image": "/speakers/spring-2027/ryan-hunton.jpg",
      "links": [
        {
          "label": "Clinical and educational work",
          "href": "https://chs.uky.edu/rwhu225"
        },
        {
          "label": "Clinical reasoning research",
          "href": "https://scholars.uky.edu/en/persons/ryan-hunton/"
        }
      ]
    },
    {
      "id": "sally-ellingson",
      "name": "Sally Ellingson",
      "role": "Director, Cancer Research Informatics",
      "affiliation": "UK Markey Cancer Center",
      "image": "/speakers/spring-2027/sally-ellingson.jpg",
      "links": [
        {
          "label": "Cancer Research Informatics",
          "href": "https://ukhealthcare.uky.edu/markey-cancer-center/research/srf/cri"
        },
        {
          "label": "Drug discovery research feature (2018)",
          "href": "https://uknow.uky.edu/node/91421"
        }
      ]
    },
    {
      "id": "priscila-llamosa",
      "name": "Priscila Llamosa",
      "role": "Visiting Clinical Assistant Professor",
      "affiliation": "UK College of Social Work",
      "bio": "Priscila wrote Pathways in Social Work. She teaches social workers how to use AI in client documentation.",
      "image": "/speakers/spring-2027/priscila-llamosa.jpg",
      "links": [
        {
          "label": "Faculty profile",
          "href": "https://socialwork.uky.edu/college-directory/priscila-llamosa/"
        },
        {
          "label": "AI in direct service workshop (2026)",
          "href": "https://socialwork.uky.edu/event/using-ai-in-direct-service/"
        }
      ]
    },
    {
      "id": "shane-hadden",
      "name": "Shane Hadden",
      "role": "Director of Undergraduate Studies, Finance",
      "affiliation": "UK Gatton College of Business and Economics",
      "bio": "Shane has spent three decades working in financial innovation.",
      "image": "/speakers/spring-2027/shane-hadden.jpg",
      "links": [
        {
          "label": "Teaching and background",
          "href": "https://gatton.uky.edu/people/shane-hadden"
        },
        {
          "label": "Explore Globefin",
          "href": "https://globefin.org/about.php"
        }
      ]
    },
    {
      "id": "ana-bastos-de-carvalho",
      "name": "Ana Bastos de Carvalho",
      "role": "Retinal specialist & UK Global Ophthalmology co-founder",
      "affiliation": "University of Kentucky",
      "bio": "Ana works to improve access to eye care in underserved communities.",
      "image": "/speakers/spring-2027/ana-bastos-de-carvalho.jpg",
      "links": [
        {
          "label": "Clinical work and background",
          "href": "https://ukhealthcare.uky.edu/doctors/ana-bastos-de-carvalho"
        },
        {
          "label": "Global Ophthalmology and Outreach",
          "href": "https://medicine.uky.edu/departments/eye/global-ophthalmology-and-outreach"
        }
      ]
    },
    {
      "id": "sarah-kercsmar",
      "name": "Sarah Kercsmar",
      "role": "Chair, Health and Clinical Sciences",
      "affiliation": "UK College of Health Sciences",
      "image": "/speakers/spring-2027/sarah-kercsmar.jpg",
      "links": [
        {
          "label": "Faculty profile",
          "href": "https://chs.uky.edu/scave2"
        },
        {
          "label": "Teaching and health research",
          "href": "https://scholars.uky.edu/en/persons/sarah-kercsmar/"
        }
      ]
    },
    {
      "id": "brittani-moberly",
      "name": "Brittani Moberly",
      "role": "Director, Clinical Leadership and Management",
      "affiliation": "UK College of Health Sciences",
      "image": "/speakers/spring-2027/brittani-moberly.jpg",
      "links": [
        {
          "label": "Program leadership and teaching",
          "href": "https://chs.uky.edu/bpmo231"
        }
      ]
    },
    {
      "id": "katherine-woods",
      "name": "Katherine Woods",
      "role": "Adjunct Faculty, Clinical Leadership and Management",
      "affiliation": "UK College of Health Sciences",
      "bio": "Katherine’s doctoral research examined how clinicians adopt AI tools for documentation.",
      "image": "/speakers/spring-2027/katherine-woods.jpg",
      "links": [
        {
          "label": "AI research and teaching",
          "href": "https://chs.uky.edu/about/news/chs-instructor-wins-2026-aupha-doctoral-essay-contest"
        },
        {
          "label": "Program faculty",
          "href": "https://chs.uky.edu/clinical-leadership-and-management/our-program/directory"
        }
      ]
    }
  ],
  "sessions": [
    {
      "id": "architecture-robotics",
      "date": "2027-01-22",
      "title": "AI in Architecture, Robotics, and Small Practices",
      "topic": "Architecture / robotics",
      "categories": [
        "Design"
      ],
      "speakerIds": [
        "jesse-voigt"
      ],
      "description": "Where would an architect overrule AI? Jesse Voigt draws on her experience teaching design and running a small practice.",
      "kind": "presentation",
      "shortTitle": "AI, robotics, and healthy skepticism"
    },
    {
      "id": "difficult-conversations",
      "date": "2027-01-29",
      "title": "Practicing difficult conversations with AI",
      "topic": "Teaching / communication",
      "categories": [
        "Education"
      ],
      "speakerIds": [
        "jeff-cain"
      ],
      "description": "Jeff Cain uses AI role-play so students can rehearse a difficult workplace conversation and get feedback on what they said.",
      "kind": "presentation",
      "shortTitle": "Practicing tough conversations"
    },
    {
      "id": "food-science",
      "date": "2027-02-05",
      "title": "AI in food science",
      "topic": "Food science",
      "categories": [
        "Science"
      ],
      "speakerIds": [
        "akinbode-adedeji"
      ],
      "description": "Akinbode Adedeji studies how sensors and machine learning can detect gluten in food.",
      "kind": "presentation",
      "shortTitle": "Detecting gluten in food"
    },
    {
      "id": "alzheimers-research",
      "date": "2027-02-19",
      "title": "Alzheimer's research & AI in everyday work",
      "topic": "Alzheimer's research",
      "categories": [
        "Science",
        "Health"
      ],
      "speakerIds": [
        "hady-sabra"
      ],
      "description": "Hady Sabra studies genetic risk for Alzheimer’s disease. He’ll also share how he uses AI in his day-to-day work as a graduate student.",
      "kind": "presentation",
      "shortTitle": "Studying genetic risk for Alzheimer’s"
    },
    {
      "id": "clinical-simulation",
      "date": "2027-02-26",
      "title": "Simulation & clinical education",
      "topic": "Clinical simulation",
      "categories": [
        "Health",
        "Education"
      ],
      "speakerIds": [
        "jon-bronner",
        "ryan-hunton"
      ],
      "description": "Jon Bronner and Ryan Hunton discuss how clinicians practice patient care through simulation.",
      "kind": "presentation",
      "shortTitle": "Simulating patient care"
    },
    {
      "id": "cancer-drug-discovery",
      "date": "2027-03-05",
      "title": "AI in cancer research & drug discovery",
      "topic": "Cancer / drug discovery",
      "categories": [
        "Science",
        "Health"
      ],
      "speakerIds": [
        "sally-ellingson"
      ],
      "description": "Sally Ellingson uses computer models to narrow down which potential cancer drugs to test.",
      "kind": "roundtable",
      "shortTitle": "Finding new drugs to treat cancer"
    },
    {
      "id": "social-work",
      "date": "2027-03-12",
      "title": "AI in social work practice",
      "topic": "Social work",
      "categories": [
        "Health",
        "Community"
      ],
      "speakerIds": [
        "priscila-llamosa"
      ],
      "description": "Priscila Llamosa looks at how social workers can use AI to make client handouts easier to read.",
      "kind": "presentation",
      "shortTitle": "Writing clearer client handouts"
    },
    {
      "id": "global-finance",
      "date": "2027-04-02",
      "title": "AI in Teaching Global Finance",
      "topic": "Global finance",
      "categories": [
        "Business",
        "Education"
      ],
      "speakerIds": [
        "shane-hadden"
      ],
      "description": "Shane Hadden shares examples of how he uses AI in his global finance class.",
      "kind": "presentation",
      "shortTitle": "Teaching global finance"
    },
    {
      "id": "connected-care",
      "date": "2027-04-09",
      "title": "Rural Health Connected Care Platform",
      "topic": "Rural health",
      "categories": [
        "Health",
        "Community"
      ],
      "speakerIds": [
        "ana-bastos-de-carvalho"
      ],
      "description": "Ana Bastos de Carvalho discusses retinal screening in rural Kentucky and how patients get follow-up care after an abnormal result.",
      "kind": "presentation",
      "shortTitle": "Preventative population health"
    },
    {
      "id": "healthcare-leaders",
      "date": "2027-04-16",
      "title": "AI in teaching future healthcare administrators",
      "topic": "Healthcare education",
      "categories": [
        "Health",
        "Education"
      ],
      "speakerIds": [
        "sarah-kercsmar",
        "brittani-moberly",
        "katherine-woods"
      ],
      "description": "Sarah Kercsmar, Brittani Moberly and Katherine Woods discuss what future health administrators need to know about AI.",
      "kind": "presentation",
      "shortTitle": "Training healthcare leaders"
    }
  ]
};
