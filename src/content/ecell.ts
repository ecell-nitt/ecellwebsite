// Copied from the official site, https://e-cellnitt.org/ (October 2026). Keep in sync with it.

export const about = {
  introduction: "Established in 2005, E-Cell NIT Trichy is a student-driven platform dedicated to nurturing entrepreneurial mindsets, fostering innovation, and empowering aspiring entrepreneurs through flagship summits, industry interactions, and hands-on initiatives.",
  mission: "To cultivate an entrepreneurial mindset among students by providing the right exposure, knowledge, mentorship, and opportunities to transform innovative ideas into impactful ventures.",
  focus: [
    "Ideation & Innovation: Encouraging creative thinking and problem-solving.",
    "Entrepreneurial Development: Building essential business and leadership skills.",
    "Startup Ecosystem: Connecting aspiring founders with mentors, experts, and opportunities.",
  ],
  vision: "To build a thriving entrepreneurial ecosystem where students are empowered to think independently, innovate fearlessly, and transform their ideas into meaningful ventures that create lasting impact.",
};

export type Initiative = { name: string; image: string; body: string[]; points?: string[] };

// Order and photos as specified by E-Cell (October 2026); the carousel shows them in this order.
export const initiatives: Initiative[] = [
  {
    name: "E-Summit",
    image: "/images/initiatives/01-e-summit.webp",
    body: [
      "E-Cell NIT Trichy's flagship annual summit uniting founders, innovators, and industry leaders from across India through competitions, workshops, and keynote sessions.",
      "The 2025 edition brought together 1,000+ participants for guest lectures, panel discussions, and high-energy startup events.",
    ],
  },
  {
    name: "Pitchers",
    image: "/images/initiatives/02-pitchers.jpg",
    body: [
      "A fast-paced 36-hour online startup hackathon where student teams rapidly turn bold ideas into working pitches with continuous mentorship.",
      "Built for speed, teamwork, and creative execution, Pitchers pushes participants to validate and present their next big concept.",
    ],
  },
  {
    name: "Startup Internship Portal",
    image: "/images/initiatives/03-startup-internship-portal.webp",
    body: [
      "Connects high-growth startups directly with NIT Trichy students, streamlining role postings, application screening, and intern onboarding.",
      "Startups gain skilled contributors while students earn hands-on product experience, industry exposure, and real-world mentorship.",
    ],
  },
  {
    name: "Founder's Meet",
    image: "/images/initiatives/04-founders-meet.webp",
    body: [
      "An open roundtable bringing together NIT Trichy's student founders to share journeys, exchange ideas, and tackle building challenges together.",
      "Designed to spark deeper collaboration and build a tight-knit, high-trust campus founder community.",
    ],
  },
  {
    name: "E-Cell Community",
    image: "/images/initiatives/05-e-cell-community.webp",
    body: [
      "A vibrant campus space for students exploring entrepreneurship through curated discussions, learning resources, and interactive sessions.",
      "Features the Career Spotlight Series, helping freshmen explore software, product management, and consulting early on.",
    ],
  },
  {
    name: "HeadStart",
    image: "/images/initiatives/06-headstart.webp",
    body: [
      "A structured 6–8 week pre-incubation program guiding students from raw business ideas to early working prototypes.",
      "The 2025 edition mentored 33 teams and 120+ students through weekly workshops on MVPs, validation, and go-to-market strategy.",
    ],
  },
  {
    name: "Build 0 to 1",
    image: "/images/initiatives/07-build-0-to-1.webp",
    body: [
      "E-Cell's exclusive accelerator for early-stage campus startups, pairing each team with a dedicated POC to refine, build, and launch quickly.",
      "Teams receive multi-domain mentorship, founder networking, essential infrastructure, and dedicated tech, product, design, and marketing support.",
    ],
  },
];

export const contact = {
  president: { name: "Bavin", phone: "+91 74183 17065" },
  treasurer: { name: "Tejas", phone: "+91 80557 43896" },
  address: "Tanjore Main Road, National Highway 67, Near BHEL Trichy, Tiruchirappalli, Tamil Nadu 620015",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/ecellnitt/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ecellnitt/" },
    { label: "YouTube", href: "https://www.youtube.com/@ECellNITTrichy" },
    { label: "Twitter", href: "https://twitter.com/ecell_nitt" },
    { label: "Facebook", href: "https://www.facebook.com/ecell.nit.trichy/" },
  ],
  members: "https://e-cellnitt.org/members.html",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Impact", href: "#impact" },
  { label: "Initiatives", href: "#events" },
  { label: "Past Speakers", href: "#speakers" },
  { label: "Members", href: "#members" },
  { label: "Contact", href: "#contact" },
];

// "Our impact" figures. Each one is historical and tied to its edition or period, not a cumulative total.
export const stats = [
  { value: 21, label: "Years of legacy", detail: "Since 2005" }, // about.introduction: established in 2005
  { value: 5000, suffix: "+", label: "E-Summit participants", detail: "2025 edition" }, // E-Summit text
  { value: 300, suffix: "+", label: "Students at HeadStart", detail: "2025 edition" },
  { value: 50, suffix: "+", label: "Startups incubated", detail: "FOUNDED & BACKED" }, // HeadStart text
];

export type TeamMember = { name: string; role: string; photo: string };

function department(team: string, members: [name: string, filename: string][]): TeamMember[] {
  return members.map(([name, filename]) => ({
    name,
    role: `${team} Manager`,
    photo: "/images/managers/" + filename,
  }));
}

export const managers = [
  ...department("Operations", [
    ["Ananya Kaushik", "ananya-kaushik.webp"],
    ["Abhijith K", "abhijith-k.webp"],
    ["Sravan Ravilla", "sravan-ravilla.webp"],
    ["Vraja VC", "vraja-vc.webp"],
    ["Ganesh Bhavaraju", "ganesh-bhavaraju.webp"],
    ["Manish Ghule", "manish-ghule.webp"],
    ["Samarth", "samarth.webp"],
    ["Abhirami", "abhirami.webp"],
  ]),
  ...department("Design", [
    ["Abhishek Srujan", "abhishek-srujan.webp"],
    ["Sruthi Pulavarty", "sruthi-pulavarty.webp"],
    ["Sneha Kumari", "sneha-kumari.webp"],
  ]),
  ...department("Tech", [
    ["Ashwitha Gollapalli", "ashwitha-gollapalli.webp"],
    ["Navin Kumar", "naveen-kumar.webp"],
    ["Abhishek Patil", "abhishek-patil.webp"],
    ["Pradeep R", "pradeep-r.webp"],
    ["Bhupesh Sundar", "bhupesh-sundar.webp"],
  ]),
  ...department("AI and Automation", [
    ["Nitesh Kumar", "nitesh-kumar.webp"],
    ["Saksham Tiwari", "saksham-tiwari.webp"],
    ["Buvanesh Pulugarajan", "buvanesh-pulugarajan.webp"],
    ["Aarya Sutar", "arya-sutar.webp"],
  ]),
];

export const coreMembers: TeamMember[] = [
  { name: "Tejas", role: "Treasurer", photo: "/images/core/tejas.webp" },
  { name: "Tulsi", role: "Head of External Affairs", photo: "/images/core/tulsi-patidar.webp" },
  { name: "Kaif", role: "Head of Internal Affairs", photo: "/images/core/kaif.webp" },
  { name: contact.president.name, role: "President", photo: `/images/core/${contact.president.name.toLowerCase().replaceAll(" ", "-")}.webp` },
  { name: "Hem", role: "Overall Coordinator", photo: "/images/core/hem-sai.webp" },
];

// Coordinators from the supplied E-Cell introduction posters (duplicate omitted).
export const coordinators: TeamMember[] = [
  { name: "Aarabh", role: "Design Coordinator", photo: "/images/coordinators/aarabh.webp" },
  { name: "Aditya Jadhav", role: "AI and Automation Coordinator", photo: "/images/coordinators/aditya-jadhav.webp" },
  { name: "Anvay Bendre", role: "AI and Automation Coordinator", photo: "/images/coordinators/anvay-bendre.webp" },
  { name: "Aruna H", role: "Operations Coordinator", photo: "/images/coordinators/aruna-h.webp" },
  { name: "Gopichand", role: "Tech Coordinator", photo: "/images/coordinators/gopichand.webp" },
  { name: "Harini T", role: "Tech Coordinator", photo: "/images/coordinators/harini-t.webp" },
  { name: "Harjit V", role: "Operations Coordinator", photo: "/images/coordinators/harjit-v.webp" },
  { name: "Jathin", role: "Operations Coordinator", photo: "/images/coordinators/jathin.webp" },
  { name: "Joliene", role: "AI and Automation Coordinator", photo: "/images/coordinators/joliene.webp" },
  { name: "Kanak Anil Malpani", role: "Tech Coordinator", photo: "/images/coordinators/kanak-anil-malpani.webp" },
  { name: "Kausthubh Nikam", role: "AI and Automation Coordinator", photo: "/images/coordinators/kausthubh-nikam.webp" },
  { name: "Lenka Shervani", role: "Coordinator", photo: "/images/coordinators/lenka-shervani.webp" },
  { name: "Mithun Sai", role: "Tech Coordinator", photo: "/images/coordinators/mithun-sai.webp" },
  { name: "Nethra", role: "Tech Coordinator", photo: "/images/coordinators/nethra.webp" },
  { name: "Niharika", role: "Operations Coordinator", photo: "/images/coordinators/niharika.webp" },
  { name: "Piyush", role: "Operations Coordinator", photo: "/images/coordinators/piyush.webp" },
  { name: "Pranav Kumar Dewangan", role: "Tech Coordinator", photo: "/images/coordinators/pranav-kumar-dewangan.webp" },
  { name: "Prathinga", role: "Operations and Strategy Coordinator", photo: "/images/coordinators/prathinga.webp" },
  { name: "Rajbir Singh", role: "Tech Coordinator", photo: "/images/coordinators/rajbir-singh.webp" },
  { name: "Dharsan", role: "Operations Coordinator", photo: "/images/coordinators/s-dharsan.webp" },
  { name: "Saishama", role: "Design Coordinator", photo: "/images/coordinators/saishama.webp" },
  { name: "Shreethillai Ganesh S", role: "Tech Coordinator", photo: "/images/coordinators/shreethillai-ganesh-s.webp" },
  { name: "Tharunesh", role: "Design Coordinator", photo: "/images/coordinators/tharunesh.webp" },
];
