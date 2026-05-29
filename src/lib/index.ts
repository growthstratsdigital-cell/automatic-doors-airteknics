export const ROUTE_PATHS = {
  HOME: "/",
} as const;

export interface ContactFormData {
  // Step 1 - Contact Info
  name: string;
  phone: string;
  email?: string;
  
  // Step 2 - Company Info
  companyName: string;
  role: "owner" | "facility_manager" | "architect" | "contractor" | "procurement_head" | "other";
  
  // Step 3 - Door Type
  doorType: "sliding" | "swing" | "revolving" | "not_sure";
  
  // Step 4 - Site Details
  siteType: "hospital" | "hotel" | "corporate_office" | "retail_store" | "mall" | "warehouse" | "industrial_facility" | "other";
  numberOfDoors: "1-2" | "3-5" | "6-10" | "10+";
  message?: string;
  
  // Step 5 - Timeline
  projectStage: "ready_to_install" | "comparing_vendors" | "planning_phase" | "just_exploring";
  timeline: "within_1_month" | "1-3_months" | "3-6_months" | "not_decided";
}

export const doorSystems = [
  {
    id: "sliding",
    title: "Automatic Sliding Doors",
    description: "Best for high-footfall areas like hospitals and offices. Smooth and space-efficient.",
    cta: "Enquire About This System →",
  },
  {
    id: "swing",
    title: "Automatic Swing Doors",
    description: "Suitable where sliding space is limited. Controlled and reliable operation.",
    cta: "Enquire About This System →",
  },
  {
    id: "revolving",
    title: "Revolving Automatic Doors",
    description: "Ideal for premium commercial spaces that require better energy control.",
    cta: "Enquire About This System →",
  },
];

export const commercialEnvironments = [
  {
    title: "Warehousing & Logistics",
    description: "Supports high-cycle usage and smooth movement of goods and personnel.",
    icon: "Package"
  },
  {
    title: "Hospitals & Clinics",
    description: "Hands-free access to improve hygiene and patient safety.",
    icon: "Heart"
  },
  {
    title: "Hotels & Hospitality",
    description: "Creates a premium and welcoming entrance experience.",
    icon: "Building"
  },
  {
    title: "Corporate Offices",
    description: "Improves daily traffic flow and reduces energy loss.",
    icon: "Briefcase"
  },
  {
    title: "Retail & Shopping Centres",
    description: "Ensures seamless entry during peak hours.",
    icon: "ShoppingBag"
  },
  {
    title: "Manufacturing Units",
    description: "Built for durability in demanding industrial environments.",
    icon: "Factory"
  },
];

export const technicalSpecifications = [
  {
    title: "Motion Sensors",
    description: "Utilizes advanced motion sensors for precise detection of approaching individuals. Adjustable sensitivity to suit different traffic environments.",
    icon: "Radar"
  },
  {
    title: "Safety Features",
    description: "Equipped with safety sensors to prevent accidental impact. Emergency stop functionality activates if obstruction is detected.",
    icon: "Shield"
  },
  {
    title: "Material and Finish",
    description: "Constructed with durable commercial-grade materials. Multiple finish options to match architectural aesthetics.",
    icon: "Layers"
  },
  {
    title: "Remote Control and Integration",
    description: "Remote control functionality for convenient operation. Compatible with smart building and automation systems.",
    icon: "Network"
  },
];

export const faqData = [
  {
    question: "How do I choose the right automatic door?",
    answer: "Our team visits your site and evaluates entry size, traffic, and usage before recommending a system.",
  },
  {
    question: "Are automatic doors safe for hospitals and public spaces?",
    answer: "Yes. They include motion sensors and safety stop features that prevent accidents.",
  },
  {
    question: "What happens during a power failure?",
    answer: "Doors include manual override options so entry is never blocked.",
  },
  {
    question: "Do you provide maintenance support?",
    answer: "Yes. We offer regular maintenance and service assistance to ensure smooth operation.",
  },
  {
    question: "How long does installation take?",
    answer: "Most installations are completed within 1–2 days depending on site conditions.",
  },
  {
    question: "Can these doors work with access control systems?",
    answer: "Yes. They can integrate with card readers, biometric systems, and other building access solutions.",
  },
];

export const whyAirteknicsData = [
  {
    title: "Proper Site Evaluation",
    description: "We inspect entry size, foot traffic, and layout before recommending the right type of door.",
    icon: "Clipboard"
  },
  {
    title: "Premium Quality Systems",
    description: "Our doors are built using durable materials and modern technology for long-lasting performance.",
    icon: "Shield"
  },
  {
    title: "Customised Solutions",
    description: "Every project is different. We provide the right size, design, and configuration based on your exact requirement.",
    icon: "Sliders"
  },
  {
    title: "Expert Installation",
    description: "Our trained technicians ensure clean and smooth installation with minimal disruption.",
    icon: "Wrench"
  },
  {
    title: "After-Sales Support",
    description: "We provide regular maintenance support and quick service response when needed.",
    icon: "Headphones"
  },
  {
    title: "Trusted by Commercial Clients",
    description: "Businesses rely on us for consistent quality and dependable service.",
    icon: "Award"
  },
];

export const problemCards = [
  {
    title: "Energy Loss",
    description: "Manual doors stay open longer and let cool air escape. This increases electricity bills.",
    icon: "Bolt"
  },
  {
    title: "Hygiene Risk",
    description: "Touch-based doors increase contamination risk in high-traffic areas.",
    icon: "Shield"
  },
  {
    title: "Slow Movement",
    description: "Manual doors reduce entry speed during peak hours and affect first impressions.",
    icon: "Clock"
  },
  {
    title: "Security Gaps",
    description: "Manual doors can be left open or improperly closed, increasing the risk of unauthorized access and reducing entry control in commercial spaces.",
    icon: "Lock"
  },
];

export const trustStripItems = [
  {
    number: "105+",
    text: "Industrial Projects Delivered"
  },
  {
    number: "500+",
    text: "Installations Completed"
  },
  {
    number: "10+",
    text: "Years Industry Experience"
  },
  {
    number: "100%",
    text: "Fully Customised Door Solutions"
  }
];