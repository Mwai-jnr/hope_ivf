// Clinic details and copy. Most of this comes from the printed Hope IVF flyer (info/hopeivf.pdf).

export const clinic = {
  name: "Hope IVF Centre",
  fullName: "Hope International Fertility & IVF Centre",
  tagline: "Your Journey to Parenthood",
};

export const contact = {
  addressShort: "PMC Plaza, Parklands, Nairobi",
  addressLines: [
    "PMC Plaza, 8th Floor, Suite 808",
    "3rd Parklands Avenue, Parklands",
    "Nairobi, Kenya",
  ],
  phones: [
    { label: "+254 116 095 891", href: "tel:+254116095891" },
    { label: "+254 729 469 010", href: "tel:+254729469010" },
  ],
  emails: ["hopeifivf@gmail.com", "dromar.zahra@gmail.com"],
  whatsappNumber: "254116095891",
  whatsapp: "https://wa.me/254116095891",
  instagram: "https://www.instagram.com/hopeifivf",
  tiktok: "https://www.tiktok.com/@hopeifivf",
  handle: "@hopeifivf",
  emergency: "Emergency cases: available 24/7 on +254 116 095 891",
  mapEmbed:
    "https://maps.google.com/maps?q=PMC%20Plaza%2C%203rd%20Parklands%20Avenue%2C%20Nairobi&z=16&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=PMC+Plaza+3rd+Parklands+Avenue+Nairobi",
};

export const hours = [
  { days: "Monday – Friday", time: "9:00 AM – 5:00 PM" },
  { days: "Saturday", time: "9:00 AM – 2:00 PM" },
];

export const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Our Doctor", path: "/doctors" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

export const servicesIntro =
  "We offer a comprehensive range of fertility treatments and diagnostic services, all delivered by experienced specialists in a state-of-the-art clinical environment. Whether you are just beginning to explore your options or are ready to start treatment, we are here to guide you with expertise and empathy.";

export const services = [
  {
    id: "ivf",
    icon: "FlaskConical",
    title: "IVF — In Vitro Fertilization",
    short: "IVF",
    desc: "Our flagship procedure, IVF offers hope to couples and individuals facing a wide range of fertility challenges.",
    points: [
      "An egg is fertilized by sperm outside the body in our lab",
      "The resulting embryo is placed in the uterus to achieve pregnancy",
      "Close monitoring and follow-up at every stage",
    ],
  },
  {
    id: "iui",
    icon: "HeartPulse",
    title: "IUI — Intrauterine Insemination",
    short: "IUI",
    desc: "A less invasive, first-line fertility treatment that places carefully prepared sperm directly into the uterus at the optimal point in the cycle — increasing the chances of natural fertilisation.",
    points: [
      "Cycle tracking to time the procedure precisely",
      "Sperm preparation to select healthy, motile sperm",
      "A quick, minimally invasive outpatient visit",
    ],
  },
  {
    id: "egg-freezing",
    icon: "Snowflake",
    title: "Egg Freezing & Fertility Preservation",
    short: "Egg Freezing",
    desc: "Life doesn't always follow a timeline. Whether for personal, medical or professional reasons, our egg freezing program empowers women to preserve their fertility — on their own terms.",
    points: [
      "Protects the quality and viability of your eggs for the future",
      "A personalised plan based on your fertility assessment",
      "Secure storage until you're ready",
    ],
  },
  {
    id: "male-fertility",
    icon: "Users",
    title: "Male Fertility Assessment & Treatment",
    short: "Male Fertility",
    desc: "Fertility is a shared journey. Building a family takes two, and we support both.",
    points: [
      "Comprehensive semen analysis",
      "Sperm function testing",
      "Targeted treatment pathways for male factor infertility",
    ],
  },
  {
    id: "obgyn",
    icon: "Stethoscope",
    title: "Obstetrics & Gynecology",
    short: "Obstetrics & Gynecology",
    desc: "Care for women's reproductive health and pregnancy from our obstetrician & gynecologist.",
    points: [
      "Women's reproductive health consultations",
      "Pregnancy care and monitoring",
      "Referral to specialist care when your needs call for it",
    ],
  },
];

export const ivfCandidates = [
  "Blocked or damaged fallopian tubes",
  "Low sperm count or motility issues",
  "Irregular ovulation or PCOS",
  "Endometriosis",
  "Unexplained infertility",
  "Women over 35 or with previous failed treatments",
  "Couples concerned about genetic conditions",
];

export const whyIntro =
  "We are committed to providing compassionate, ethical and high-quality fertility care. Our experienced team combines advanced reproductive technology with personalized treatment plans to support every patient's unique journey to parenthood.";

export const commitments = [
  {
    icon: "ShieldCheck",
    title: "Dignity & confidentiality",
    desc: "You'll be received with dignity, respect and complete confidentiality.",
  },
  {
    icon: "MessageSquareText",
    title: "Honest communication",
    desc: "Clear, honest explanations of your results and treatment options.",
  },
  {
    icon: "Clock",
    title: "Timely responses",
    desc: "Prompt answers to your queries, concerns and follow-up needs.",
  },
  {
    icon: "Sparkles",
    title: "A welcoming clinic",
    desc: "A safe, clean and welcoming clinical environment at all times.",
  },
  {
    icon: "FileText",
    title: "Access to your records",
    desc: "Your medical records and test results are available on request.",
  },
  {
    icon: "Share2",
    title: "The right referral",
    desc: "Referral to a specialist or higher-level care if your needs exceed our scope.",
  },
];

// Process, values, testimonials and doctor profile come from the clinic's previous site (hopeivfclinic.com).

export const steps = [
  {
    title: "Listen and understand",
    desc: "We start by listening to your story, understanding your needs and building trust from the very first conversation.",
  },
  {
    title: "Design your care plan",
    desc: "Together, we build a detailed fertility plan made just for you, focused on comfort, ethics and successful outcomes.",
  },
  {
    title: "Care with compassion",
    desc: "Our dedicated team walks beside you through every stage, with expert guidance and genuine emotional support.",
  },
  {
    title: "Healing and beyond",
    desc: "We celebrate your progress and keep caring after success, helping your growing family live healthier and happier.",
  },
];

export const values = [
  {
    icon: "HeartHandshake",
    title: "Our values",
    heading: "Hope through new beginnings",
    desc: "We believe every child is a blessing from the Almighty. Our professionals combine clinical excellence with ethical care that respects your values and supports your spiritual journey to parenthood.",
  },
  {
    icon: "Eye",
    title: "Our vision",
    heading: "A trusted leader in faith-aligned care",
    desc: "To be a trusted leader in Sharia-compliant fertility care, inspiring hope through ethical innovation, empathy and unwavering medical excellence for families globally.",
  },
  {
    icon: "Target",
    title: "Our mission",
    heading: "Guided by faith and science",
    desc: "To provide compassionate, ethical fertility solutions with trust and integrity, ensuring every family receives personalized, quality care guided by faith and science.",
  },
];

// Additional treatments listed on the previous site.
export const moreTreatments = [
  {
    title: "ICSI",
    desc: "Intracytoplasmic sperm injection — a single sperm is injected directly into each egg, often used for male factor infertility.",
  },
  {
    title: "Follicular monitoring",
    desc: "Ultrasound tracking of follicle growth to time treatment or natural conception precisely.",
  },
  {
    title: "PGS — genetic screening",
    desc: "Pre-implantation genetic screening checks embryos for chromosomal abnormalities before transfer.",
  },
  {
    title: "Cryopreservation",
    desc: "Freezing and secure storage of eggs, sperm and embryos using modern vitrification.",
  },
  {
    title: "TESA",
    desc: "Testicular sperm aspiration retrieves sperm directly from the testis when none is present in the ejaculate.",
  },
  {
    title: "Ovarian rejuvenation",
    desc: "Treatment aimed at improving ovarian function for women with low ovarian reserve.",
  },
  {
    title: "Female infertility treatment",
    desc: "Diagnosis and treatment of ovulation, tubal, uterine and hormonal causes of infertility.",
  },
  {
    title: "Embryology lab",
    desc: "Our dedicated embryology team handles fertilization, embryo culture and preservation.",
  },
];

export const stats = [
  { number: "1,500+", label: "Families have chosen us" },
  { number: "95%", label: "Patient satisfaction" },
  { number: "10+", label: "Years of excellence" },
];

export const testimonials = [
  {
    quote:
      "The level of professionalism at Hope IVF is world-class. Being a Somali couple, we were looking for a clinic that respected our privacy and cultural values. We felt completely at home. The facility is clean, modern, and the staff are incredibly discreet and kind.",
    author: "Ahmed & Zamzam Hassan",
    role: "Parents",
    featured: true,
  },
  {
    quote:
      "In our culture, men don't always like to talk about fertility, but the team here made me feel comfortable. The semen analysis and the ICSI process were handled with so much respect. I'm glad I took the step to come here with my wife. Asante sana to the whole team.",
    author: "Juma Kamau",
    role: "Patient",
  },
  {
    quote:
      "After years of trying and multiple failed attempts, we finally found hope. The care, support, and expertise we received made all the difference. Today, we are proud parents — and forever grateful.",
    author: "A happy family",
    role: "Parents",
  },
];

export const doctor = {
  name: "Dr. Zahra Mohdhar Omar",
  shortName: "Dr. Zahra",
  specialty: "Specialist Obstetrician & Gynaecologist",
  experience: "10+ years",
  languages: ["English", "Arabic", "Swahili"],
  summary:
    "Dr. Zahra Omar is a highly skilled specialist Obstetrician and Gynaecologist with more than 10 years of experience providing holistic and empathetic care. Her expertise spans fertility and prenatal care, ultrasonography, fetal health monitoring and delivery procedures. She prioritizes patient-centered care — actively addressing patient concerns, providing pregnancy health education and leading with compassion.",
  credentials: [
    "IVF Training and Research — Archish IVF, India (2024–2025)",
    "Master of Medicine in Obstetrics & Gynecology — Muhimbili University of Health and Allied Sciences",
    "Bachelor of Medicine and Bachelor of Surgery (MBBS) — Wroclaw Medical University",
  ],
  achievements: [
    "10+ years of extensive experience",
    "Successfully treated 500+ infertility patients",
    "Renowned regional expert",
    "Public and private sector leadership",
  ],
  specializations: [
    "Assisted reproductive technologies (IVF & IUI)",
    "Management of male & female factor infertility",
    "Ovarian rejuvenation & fertility preservation",
    "High-risk pregnancy & complication management",
    "Advanced ultrasonography & fetal health monitoring",
    "Recurrent pregnancy loss & unexplained infertility",
    "Holistic prenatal care & delivery procedures",
  ],
};

// Answers to common questions (home page FAQ). Please have the clinic confirm these.
export const faqs = [
  {
    q: "Do I need a referral to book?",
    a: "No. You can book a consultation directly — by phone, on WhatsApp or with the form on this site.",
  },
  {
    q: "What happens at my first consultation?",
    a: "Dr. Zahra will talk through your medical history and any previous tests or treatments, may carry out an ultrasound, and recommend the next tests for you and your partner. You'll leave with clear next steps.",
  },
  {
    q: "How much does treatment cost?",
    a: "It depends on the treatment you need. After your assessment, we explain the costs of your personal plan clearly before anything begins, so there are no surprises.",
  },
  {
    q: "Is your care Sharia-compliant?",
    a: "Yes. We are a faith-driven centre and our fertility care follows Islamic ethical guidance. Dr. Zahra is happy to discuss any questions about treatment and faith, and patients of every background are welcome.",
  },
  {
    q: "Will my information be kept private?",
    a: "Always. Every patient is received with dignity, respect and complete confidentiality, and your records are available to you on request.",
  },
  {
    q: "Should my husband or partner be tested too?",
    a: "Yes — male factors play a part in around half of all fertility challenges. A semen analysis is simple, quick and one of the most useful first tests.",
  },
  {
    q: "What are my chances of success?",
    a: "Success depends mostly on age, egg and sperm quality and the cause of infertility. After your tests, Dr. Zahra will give you an honest estimate based on your own results.",
  },
  {
    q: "Which languages do you speak?",
    a: "Our consultations are available in English, Arabic and Swahili.",
  },
];
