export interface CstProgramDetail {
  name: string;
  level: string;
  meta: string;
  summary: string;
  highlights: string[];
}

export interface CstEvent {
  category: string;
  title: string;
  date: string;
  venue: string;
  description: string;
}

export interface CstNotice {
  month: string;
  title: string;
  description: string;
}

export interface CstGalleryItem {
  image: string;
  caption: string;
}

export interface CstAlumniStory {
  name: string;
  role: string;
  company: string;
  quote: string;
  image?: string;
}

export const CST_TABS = [
  { id: "overview", label: "Overview" },
  { id: "programs", label: "Programs" },
  { id: "faculty", label: "Faculty" },
  { id: "labs", label: "Labs" },
  { id: "events", label: "Events" },
  { id: "news", label: "News" },
  { id: "careers", label: "Careers" },
  { id: "alumni", label: "Alumni" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
] as const;

export const CST_HERO_DESCRIPTION =
  "The Department of Computer and Software Technology offers accredited undergraduate, graduate and doctoral pathways focused on computing, research and professional practice.";

export const CST_ACCREDITATIONS = [
  "NCEAC — BS Computer Science",
  "NCEAC — BS Information Technology",
  "NCEAC — BS Software Engineering",
];

export const CST_MESSAGE =
  "The Department of Computer and Software Technology at the University of Swat provides rigorous academic preparation in computer science and information technology. Through accredited degree programs, applied laboratories, research supervision and active faculty mentorship, the department equips students with the analytical, technical and professional competencies required in academia, industry and public service. Our academic community remains committed to inclusive learning, responsible innovation and sustained contribution to the region’s digital development.";

export const CST_PROGRAMS: CstProgramDetail[] = [
  {
    name: "BS Computer Science",
    level: "Undergraduate",
    meta: "4 years · 8 semesters",
    summary:
      "A comprehensive computing degree integrating algorithms, software development, mathematics, research methods and professional ethics.",
    highlights: ["Computing foundations and mathematics", "Practical project experience", "NCEAC-accredited program"],
  },
  {
    name: "BS Software Engineering",
    level: "Undergraduate",
    meta: "4 years · 8 semesters",
    summary:
      "A disciplined program in software requirements, architecture, quality assurance, project management and professional engineering practice.",
    highlights: ["Software lifecycle and architecture", "Team-based development", "NCEAC-accredited program"],
  },
  {
    name: "BS Information Technology",
    level: "Undergraduate",
    meta: "4 years · 8 semesters",
    summary:
      "An applied technology degree covering information systems, networking, databases, cybersecurity and enterprise solutions.",
    highlights: ["Systems and network administration", "Database and information systems", "NCEAC-accredited program"],
  },
  {
    name: "BS Artificial Intelligence",
    level: "Undergraduate",
    meta: "4 years · 8 semesters",
    summary:
      "An advanced undergraduate curriculum emphasizing machine learning, intelligent systems, natural language processing and computer vision.",
    highlights: ["Machine learning and neural networks", "Language and vision applications", "Responsible artificial intelligence"],
  },
  {
    name: "BS Data Science",
    level: "Undergraduate",
    meta: "4 years · 8 semesters",
    summary:
      "A data-focused program combining statistics, computation, machine learning, data engineering and ethical decision-making.",
    highlights: ["Statistical and computational analysis", "Data management and visualization", "Applied machine learning"],
  },
  {
    name: "MS Computer Science",
    level: "Graduate",
    meta: "2 years",
    summary:
      "Advanced study and supervised research for students seeking specialization, scholarly development or academic careers.",
    highlights: ["Advanced computing coursework", "Research methodology", "Thesis or approved project"],
  },
  {
    name: "PhD in Computer Science",
    level: "Doctoral",
    meta: "As per HEC and university rules",
    summary:
      "A doctoral research pathway supporting original inquiry under approved faculty supervision and university regulations.",
    highlights: ["Original scholarly research", "Faculty supervision", "Research publication and defense"],
  },
];

export const CST_EVENTS: CstEvent[] = [
  {
    category: "Academic activity",
    title: "Computing Innovation Competition",
    date: "20 November 2026 · 9:00 AM",
    venue: "Department Computing Laboratories",
    description:
      "A competitive student activity for presenting practical computing projects addressing educational, organizational and community needs.",
  },
  {
    category: "Technical seminar",
    title: "Wireless Networks and Emerging Systems",
    date: "28 November 2026 · 11:00 AM",
    venue: "Department Seminar Hall",
    description:
      "A faculty-led seminar examining current research and practical applications in wireless communications and networked systems.",
  },
  {
    category: "Graduate colloquium",
    title: "Postgraduate Research Colloquium",
    date: "05 December 2026 · 2:00 PM",
    venue: "Department Seminar Room",
    description:
      "A presentation forum where postgraduate students discuss research progress in software systems, data science and computer networks.",
  },
  {
    category: "Professional talk",
    title: "Careers in Computing and Information Technology",
    date: "12 December 2026 · 3:00 PM",
    venue: "Department Auditorium",
    description:
      "An industry and alumni-focused session offering perspectives on graduate employability, professional development and career pathways.",
  },
];

export const CST_NOTICES: CstNotice[] = [
  {
    month: "November 2026",
    title: "BS Artificial Intelligence admissions information",
    description:
      "Prospective students may review the BS Artificial Intelligence curriculum, eligibility requirements and admission schedule through the university admissions section.",
  },
  {
    month: "October 2026",
    title: "NCEAC accreditation status",
    description:
      "The BS Computer Science, BS Information Technology and BS Software Engineering programs are listed with NCEAC accreditation for the approved intakes.",
  },
  {
    month: "September 2026",
    title: "Academic curriculum updates",
    description:
      "The department maintains updated curriculum and Board of Studies references for undergraduate and postgraduate computing programs.",
  },
];

export const CST_GALLERY: CstGalleryItem[] = [
  { image: "/uos/department-cst/lab-programming.avif", caption: "Programming and software engineering laboratory" },
  { image: "/uos/department-cst/lab-network.avif", caption: "Networking and communication systems laboratory" },
  { image: "/uos/department-cst/lab-project.avif", caption: "Student computing project laboratory" },
  { image: "/uos/department-cst/building-academic-block.avif", caption: "Academic facilities at Main Campus" },
  { image: "/uos/department-cst/hero-campus.jpg", caption: "University of Swat, Charbagh campus" },
  { image: "/uos/department-cst/faculty-group.jpg", caption: "Department faculty and academic activities" },
  { image: "/uos/department-cst/department-activity-1.jpeg", caption: "University campus view at sunrise" },
  { image: "/uos/department-cst/department-activity-2.jpeg", caption: "University academic block at sunset" },
];

export const CST_ALUMNI: CstAlumniStory[] = [
  {
    name: "Syed Syab Ahmad Shah",
    role: "Founder · BS Software Engineering, 2020–24",
    company: "MenteE",
    quote:
      "Applied computing education provided a strong foundation for developing responsible artificial intelligence solutions and leading a technology venture.",
    image: "/alumni/syab-linkedin.jpg",
  },
  {
    name: "Mahboob Iqbal",
    role: "MERN Stack Developer · Visiting Lecturer",
    company: "University of Swat",
    quote:
      "Professional growth in software development and academic teaching has reinforced the importance of continuous learning and practical student mentorship.",
    image: "/alumni/mahboob.jpg",
  },
  {
    name: "Khalil Ur Rahman",
    role: "Full-Stack Developer · Visiting Lecturer",
    company: "University of Swat",
    quote:
      "Industry-oriented project experience and university teaching continue to shape a professional career in modern software engineering.",
    image: "/alumni/khalil.jpg",
  },
];

export const CST_LINKAGES = [
  "Academic alignment with HEC, NCEAC and national higher-education frameworks",
  "International research exposure through faculty qualifications and scholarly partnerships",
  "Professional preparation for employment in software, data, networking and public-sector information systems",
];

export const CST_CONTACT = {
  phone: "+92-946-613082",
  hours: "Monday to Friday · 9:00 AM–3:00 PM",
  officialUrl: "https://uswat.edu.pk/department-of-computer-and-software-technology/",
};
