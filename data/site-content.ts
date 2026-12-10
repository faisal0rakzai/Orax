export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  description: string;
  capabilities: string[];
  number: string;
};

export const services: Service[] = [
  {
    slug: "construction",
    title: "Construction",
    eyebrow: "01 / Delivery",
    summary: "Coordinated construction delivery, planned around quality, safety and long-term use.",
    description: "ORAX brings construction planning, site coordination and delivery thinking together from the earliest stages. Each brief is approached with attention to buildability, material performance, safety and the needs of the people who will use the finished place.",
    capabilities: ["Pre-construction planning", "Site and trade coordination", "Quality and safety planning", "Construction delivery"],
    number: "01",
  },
  {
    slug: "builders-developers",
    title: "Builders & Developers",
    eyebrow: "02 / Development",
    summary: "A connected approach to turning development intent into places that work.",
    description: "Development and construction are considered together, giving project partners a clear path from early feasibility through design coordination and delivery planning. Scope, constraints and decisions remain visible as a project moves forward.",
    capabilities: ["Development planning", "Feasibility coordination", "Design-to-delivery alignment", "Partner coordination"],
    number: "02",
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    eyebrow: "03 / Property",
    summary: "Property development shaped by context, function and enduring value.",
    description: "ORAX's real-estate focus spans the built environment, from residential and commercial concepts to mixed-use opportunities. Each proposal begins with its site, intended use and delivery requirements rather than a one-size-fits-all model.",
    capabilities: ["Residential concepts", "Commercial property", "Mixed-use development", "Site and use planning"],
    number: "03",
  },
  {
    slug: "infrastructure",
    title: "Infrastructure",
    eyebrow: "04 / Networks",
    summary: "Infrastructure that connects communities, services and opportunity.",
    description: "Infrastructure work calls for clear engineering intent and disciplined coordination. ORAX's stated scope includes civil works and infrastructure development, with solutions planned around site conditions, public use and long-term performance.",
    capabilities: ["Civil works planning", "Transport and access concepts", "Public realm coordination", "Infrastructure delivery planning"],
    number: "04",
  },
  {
    slug: "engineering-design",
    title: "Engineering & Design",
    eyebrow: "05 / Technical",
    summary: "Design and engineering aligned around a buildable, well-resolved outcome.",
    description: "Engineering and design decisions shape how a project performs over time. ORAX's multidisciplinary scope brings technical planning, civil and structural engineering, architecture and construction documentation into one coordinated conversation.",
    capabilities: ["Civil and structural engineering", "Technical planning", "Construction documentation", "Interdisciplinary coordination"],
    number: "05",
  },
  {
    slug: "architecture",
    title: "Architecture",
    eyebrow: "06 / Place",
    summary: "Architecture rooted in purpose, material clarity and its wider setting.",
    description: "Architectural work balances spatial experience with context, function and delivery. ORAX's design approach starts with the brief and the site, then develops a coherent response that can be coordinated through technical design and construction planning.",
    capabilities: ["Concept design", "Spatial and material studies", "Design coordination", "Technical development"],
    number: "06",
  },
  {
    slug: "project-management",
    title: "Project Management",
    eyebrow: "07 / Coordination",
    summary: "Clear responsibilities and decisions from early brief to handover planning.",
    description: "Project management keeps people, information, scope and decisions aligned. ORAX's stated service scope includes coordinating project stages and communicating the choices that affect programme, quality and delivery.",
    capabilities: ["Brief and scope coordination", "Programme planning", "Consultant and stakeholder coordination", "Risk and decision tracking"],
    number: "07",
  },
  {
    slug: "government-contracting",
    title: "Government Contracting",
    eyebrow: "08 / Public sector",
    summary: "A transparent, requirements-led approach to public-sector opportunities.",
    description: "Public-sector projects require careful reading of procurement requirements, scope and accountability. ORAX can engage with relevant opportunities when eligibility, registration and tender requirements are confirmed for the specific procurement.",
    capabilities: ["Tender and scope review", "Bid coordination", "Civil and public-building opportunities", "Institutional partnership planning"],
    number: "08",
  },
  {
    slug: "private-sector-development",
    title: "Private-Sector Development",
    eyebrow: "09 / Partnerships",
    summary: "Development and construction partnerships shaped around a clear project brief.",
    description: "Private-sector development can span homes, commercial property, mixed-use places and industrial facilities. ORAX's approach starts with the partner's objectives, then aligns design, technical planning and delivery requirements around a shared scope.",
    capabilities: ["Residential and villa concepts", "Commercial and mixed-use projects", "Industrial facilities", "Private construction partnerships"],
    number: "09",
  },
];

export type ProjectCategory = "Residential" | "Infrastructure" | "Commercial";

export type ConceptProject = {
  slug: string;
  title: string;
  category: ProjectCategory;
  image: string;
  imageAlt: string;
  summary: string;
  location: string;
  status: string;
  projectType: string;
  conceptNote: string;
  gallery: { src: string; alt: string; caption: string }[];
};

export const conceptProjects: ConceptProject[] = [
  {
    slug: "courtyard-residence",
    title: "Courtyard Residence",
    category: "Residential",
    image: "/images/concept-residence.jpg",
    imageAlt: "White concrete residential architecture shown as an illustrative concept image",
    summary: "A residential concept exploring shaded thresholds, calm shared space and durable materials.",
    location: "Concept study — no location assigned",
    status: "Illustrative concept",
    projectType: "Residential development concept",
    conceptNote: "This visual is a sourced architectural reference used to illustrate a possible design direction. It is not an ORAX commission, completed project or client site.",
    gallery: [{ src: "/images/concept-residence.jpg", alt: "White concrete residential architecture", caption: "Material and courtyard reference — illustrative concept" }],
  },
  {
    slug: "civic-bridge",
    title: "Civic Bridge",
    category: "Infrastructure",
    image: "/images/concept-civic-bridge.jpeg",
    imageAlt: "Pedestrian bridge in Tbilisi used as a sourced illustrative reference image",
    summary: "An infrastructure concept focused on legible movement, public access and a clear structural expression.",
    location: "Concept study — no location assigned",
    status: "Illustrative concept",
    projectType: "Public-realm and infrastructure concept",
    conceptNote: "This sourced photograph depicts an existing bridge in Tbilisi and is used only as an illustrative reference. It is not an ORAX commission, completed project or representation of an ORAX contract.",
    gallery: [{ src: "/images/concept-civic-bridge.jpeg", alt: "Modern pedestrian bridge in Tbilisi, Georgia", caption: "Sourced infrastructure reference — illustrative concept" }],
  },
  {
    slug: "urban-exchange",
    title: "Urban Exchange",
    category: "Commercial",
    image: "/images/concept-tower.jpg",
    imageAlt: "Geometric urban tower architecture shown as an illustrative concept image",
    summary: "A mixed-use development concept exploring a civic ground plane and a distinctive urban silhouette.",
    location: "Concept study — no location assigned",
    status: "Illustrative concept",
    projectType: "Mixed-use development concept",
    conceptNote: "This visual is a sourced architectural reference used to illustrate a possible urban design direction. It is not an ORAX commission, completed project or client site.",
    gallery: [{ src: "/images/concept-tower.jpg", alt: "Abstract geometric tower against a clear sky", caption: "Urban massing reference — illustrative concept" }],
  },
];

export const navigation = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Government", href: "/government" },
  { label: "Private development", href: "/private-development" },
  { label: "Engineering & design", href: "/engineering-design" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Careers", href: "/careers" },
];
