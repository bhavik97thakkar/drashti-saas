import { Property, BlogPost, Agent, Lead, SiteConfig } from "../types";

// --- Initial Seed Data (Verified URLs) ---

const INITIAL_AGENTS: Agent[] = [
  {
    id: "a1",
    name: "Rajesh Mehta",
    role: "Managing Director",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    phone: "+91 98200 12345",
    email: "rajesh@drashtirealestate.com",
    bio: "Over 15 years of experience in the Navi Mumbai real estate market, specializing in Vashi and Palm Beach Road properties.",
  },
  {
    id: "a2",
    name: "Sneha Patel",
    role: "Residential Specialist",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    phone: "+91 98200 67890",
    email: "sneha@drashtirealestate.com",
    bio: "Expert in finding the perfect family homes in Kharghar and Nerul.",
  },
  {
    id: "a3",
    name: "Amit Deshmukh",
    role: "Commercial Leasing",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    phone: "+91 98200 11223",
    email: "amit@drashtirealestate.com",
    bio: "Specializing in office spaces and retail outlets across CBD Belapur and Mahape.",
  },
];

const INITIAL_PROPERTIES: Property[] = [
  {
    id: "p1",
    title: "Palm Beach Residency",
    slug: "palm-beach-residency-vashi",
    price: 4.5,
    priceUnit: "Cr",
    location: "Palm Beach Road",
    address: "Sector 19D, Vashi",
    city: "Navi Mumbai",
    type: "Apartment",
    status: "For Sale",
    bedrooms: 3,
    bathrooms: 3,
    area: 2100,
    description:
      "Luxurious sea-facing apartment on the prestigious Palm Beach Road. Offers unobstructed views of the creek and flamingo sanctuary. High-end italian marble flooring and modular kitchen included.",
    amenities: [
      "Sea View",
      "Gym",
      "Podium Parking",
      "Swimming Pool",
      "24x7 Security",
      "Club House",
    ],
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80",
    ],
    featured: true,
    agentId: "a1",
    createdAt: "2024-01-15",
    coordinates: { lat: 19.076, lng: 73.004 },
  },
  {
    id: "p2",
    title: "Green Valley Heights",
    slug: "green-valley-heights-kharghar",
    price: 95,
    priceUnit: "Lakh",
    location: "Kharghar",
    address: "Sector 35, Near Central Park, Kharghar",
    city: "Navi Mumbai",
    type: "Apartment",
    status: "For Sale",
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    description:
      "Spacious 2BHK apartment located next to Central Park and Golf Course. Excellent connectivity to the upcoming metro station.",
    amenities: ["Park View", "Gym", "Children Play Area", "Lift", "Intercom"],
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a1c002085d2f?auto=format&fit=crop&w=800&q=80",
    ],
    featured: true,
    agentId: "a2",
    createdAt: "2024-02-01",
    coordinates: { lat: 19.0473, lng: 73.0699 },
  },
  {
    id: "p3",
    title: "Tech Park Office Space",
    slug: "tech-park-office-vashi",
    price: 1.2,
    priceUnit: "Lakh", // Rental
    location: "Vashi",
    address: "Infotech Park, Vashi Station Complex",
    city: "Navi Mumbai",
    type: "Commercial",
    status: "For Rent",
    bedrooms: 0,
    bathrooms: 2,
    area: 1500,
    description:
      "Fully furnished office space connected directly to Vashi Railway Station. Ideal for IT startups and consultants.",
    amenities: [
      "Central AC",
      "Workstations",
      "Conference Room",
      "Connectivity",
      "Cafeteria",
    ],
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
    ],
    featured: false,
    agentId: "a3",
    createdAt: "2024-02-10",
    coordinates: { lat: 19.064, lng: 72.997 },
  },
  {
    id: "p4",
    title: "Seawoods Grand Central",
    slug: "seawoods-grand-central-penthouse",
    price: 6.2,
    priceUnit: "Cr",
    location: "Seawoods",
    address: "Sector 40, Seawoods",
    city: "Navi Mumbai",
    type: "Penthouse",
    status: "For Sale",
    bedrooms: 4,
    bathrooms: 5,
    area: 3500,
    description:
      "Exclusive penthouse in the iconic Seawoods Grand Central complex. Direct access to the mall and railway station. Panoramic views of the city and sea.",
    amenities: [
      "Mall Access",
      "Private Terrace",
      "Concierge",
      "Swimming Pool",
      "Gym",
    ],
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-2250651d2116?auto=format&fit=crop&w=800&q=80",
    ],
    featured: true,
    agentId: "a1",
    createdAt: "2024-02-15",
    coordinates: { lat: 19.02, lng: 73.018 },
  },
  {
    id: "p5",
    title: "Affordable Family Home",
    slug: "affordable-home-panvel",
    price: 45,
    priceUnit: "Lakh",
    location: "Panvel",
    address: "New Panvel, Near Station",
    city: "Navi Mumbai",
    type: "Apartment",
    status: "For Sale",
    bedrooms: 1,
    bathrooms: 1,
    area: 650,
    description:
      "Budget-friendly 1BHK in the heart of Panvel. Close to the upcoming international airport and expressways.",
    amenities: ["Gated Community", "Water Supply", "Lift", "Parking"],
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
    ],
    featured: false,
    agentId: "a2",
    createdAt: "2024-02-20",
    coordinates: { lat: 18.9894, lng: 73.1175 },
  },
  {
    id: "p6",
    title: "Row House in Nerul",
    slug: "row-house-nerul",
    price: 5.5,
    priceUnit: "Cr",
    location: "Nerul",
    address: "Sector 6, Nerul West",
    city: "Navi Mumbai",
    type: "Villa",
    status: "For Sale",
    bedrooms: 4,
    bathrooms: 4,
    area: 2800,
    description:
      "Independent row house with private garden. Peaceful locality with ample greenery and proximity to DY Patil Stadium.",
    amenities: ["Private Garden", "Terrace", "Own Parking", "Vastu Compliant"],
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    ],
    featured: true,
    agentId: "a1",
    createdAt: "2024-02-22",
    coordinates: { lat: 19.033, lng: 73.0297 },
  },
  {
    id: "p7",
    title: "Commercial Office Belapur",
    slug: "commercial-office-belapur",
    price: 2.8,
    priceUnit: "Cr",
    location: "CBD Belapur",
    address: "Sector 11, CBD Belapur",
    city: "Navi Mumbai",
    type: "Commercial",
    status: "For Sale",
    bedrooms: 0,
    bathrooms: 2,
    area: 1800,
    description:
      "Premium office space in the central business district of Navi Mumbai. Glass facade building with modern infrastructure.",
    amenities: [
      "High Speed Internet",
      "Security",
      "Parking",
      "Conference Hall",
    ],
    images: [
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504384308090-c54be3853247?auto=format&fit=crop&w=800&q=80",
    ],
    featured: false,
    agentId: "a3",
    createdAt: "2024-02-25",
    coordinates: { lat: 19.0237, lng: 73.04 },
  },
];

const INITIAL_BLOGS: BlogPost[] = [
  {
    id: "b1",
    title: "Navi Mumbai Airport Impact",
    slug: "navi-mumbai-airport-impact",
    excerpt:
      "How the upcoming international airport is boosting property prices in Panvel and Ulwe.",
    content:
      "The Navi Mumbai International Airport (NMIA) is a game-changer for the region. Areas like Panvel, Ulwe, and Kharghar are witnessing a surge in demand...",
    author: "Rajesh Mehta",
    date: "2024-03-05",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    tags: ["Infrastructure", "Investment"],
  },
  {
    id: "b2",
    title: "Why Kharghar is an Education Hub",
    slug: "why-kharghar-is-education-hub",
    excerpt:
      "With NIFT, Bharati Vidyapeeth, and ITM, Kharghar attracts students and families alike.",
    content:
      "Kharghar is often called the education capital of Navi Mumbai. The presence of top-tier institutes ensures a steady demand for rental properties...",
    author: "Sneha Patel",
    date: "2024-02-28",
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    tags: ["Lifestyle", "Education"],
  },
  {
    id: "b3",
    title: "Commercial Growth in Airoli",
    slug: "commercial-growth-airoli",
    excerpt: "Airoli is emerging as the new IT hub of Navi Mumbai.",
    content:
      "With Mindspace and other tech parks, Airoli offers excellent opportunities for commercial real estate investment. Connectivity to Mulund and Thane is a major plus...",
    author: "Amit Deshmukh",
    date: "2024-02-15",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    tags: ["Commercial", "IT Sector"],
  },
];

const DEFAULT_CONFIG: SiteConfig = {
  name: "Drashti Real Estate",
  phone: "+91 22 2789 1234",
  email: "info@drashtirealestate.com",
  address: "205, Satra Plaza, Palm Beach Road, Vashi, Navi Mumbai 400703",
  colors: {
    primary: "#1e3a8a",
    secondary: "#f3f4f6",
    accent: "#d97706",
  },
};

// --- Storage Keys ---
const KEYS = {
  PROPERTIES: "drashti_properties",
  BLOGS: "drashti_blogs",
  AGENTS: "drashti_agents",
  LEADS: "drashti_leads_v2", // Changed key to reset leads for new structure compatibility
  CONFIG: "drashti_config",
  VERSION: "drashti_version",
};

// Data Schema Version
const CURRENT_VERSION = "1.7";

// --- Helpers ---
const getStorage = <T>(key: string, defaultValue: T): T => {
  const stored = localStorage.getItem(key);
  if (!stored) {
    // Return a deep copy to prevent mutation of the initial constant
    return JSON.parse(JSON.stringify(defaultValue));
  }
  try {
    return JSON.parse(stored);
  } catch {
    return JSON.parse(JSON.stringify(defaultValue));
  }
};

const setStorage = <T>(key: string, value: T) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// --- CMS Service API ---

export const cms = {
  // Properties
  getProperties: (): Property[] =>
    getStorage(KEYS.PROPERTIES, INITIAL_PROPERTIES),
  saveProperty: (property: Property) => {
    const props = getStorage<Property[]>(KEYS.PROPERTIES, INITIAL_PROPERTIES);
    const existingIndex = props.findIndex((p) => p.id === property.id);
    if (existingIndex >= 0) {
      props[existingIndex] = property;
    } else {
      props.push(property);
    }
    setStorage(KEYS.PROPERTIES, props);
  },
  deleteProperty: (id: string): Property[] => {
    const props = getStorage<Property[]>(KEYS.PROPERTIES, INITIAL_PROPERTIES);
    const newProps = props.filter((p) => p.id !== id);
    setStorage(KEYS.PROPERTIES, newProps);
    return newProps;
  },
  getPropertyBySlug: (slug: string): Property | undefined => {
    const props = getStorage<Property[]>(KEYS.PROPERTIES, INITIAL_PROPERTIES);
    return props.find((p) => p.slug === slug);
  },

  // Blogs
  getBlogs: (): BlogPost[] => getStorage(KEYS.BLOGS, INITIAL_BLOGS),
  saveBlog: (blog: BlogPost) => {
    const blogs = getStorage<BlogPost[]>(KEYS.BLOGS, INITIAL_BLOGS);
    const idx = blogs.findIndex((b) => b.id === blog.id);
    if (idx >= 0) blogs[idx] = blog;
    else blogs.push(blog);
    setStorage(KEYS.BLOGS, blogs);
  },
  getBlogBySlug: (slug: string): BlogPost | undefined => {
    const blogs = getStorage<BlogPost[]>(KEYS.BLOGS, INITIAL_BLOGS);
    return blogs.find((b) => b.slug === slug);
  },

  // Agents
  getAgents: (): Agent[] => getStorage(KEYS.AGENTS, INITIAL_AGENTS),

  // Leads
  getLeads: (): Lead[] => getStorage(KEYS.LEADS, []),
  addLead: (lead: Lead) => {
    const leads = getStorage<Lead[]>(KEYS.LEADS, []);
    leads.unshift(lead); // Newest first
    setStorage(KEYS.LEADS, leads);
  },
  updateLead: (updatedLead: Lead) => {
    const leads = getStorage<Lead[]>(KEYS.LEADS, []);
    const idx = leads.findIndex((l) => l.id === updatedLead.id);
    if (idx >= 0) {
      leads[idx] = updatedLead;
      setStorage(KEYS.LEADS, leads);
    }
  },

  /**
   * Sends the lead email to the Admin using the local Node.js server.
   * Requires `node server.js` to be running.
   */
  sendLeadEmail: async (lead: Lead) => {
    try {
      // Enrichment: Get full property and agent details to send to server for the CSV-like email
      const properties = getStorage<Property[]>(
        KEYS.PROPERTIES,
        INITIAL_PROPERTIES
      );
      const agents = getStorage<Agent[]>(KEYS.AGENTS, INITIAL_AGENTS);

      const fullProperty = lead.property?.id
        ? properties.find((p) => p.id === lead.property!.id)
        : undefined;
      const agent = fullProperty
        ? agents.find((a) => a.id === fullProperty.agentId)
        : undefined;

      // Construct the absolute link to the property
      const propertyUrl = fullProperty
        ? `${window.location.origin}/#/properties/${fullProperty.slug}`
        : "";

      const payload = {
        lead,
        fullProperty,
        agent,
        propertyUrl,
      };

      console.log(
        "Attempting to send email via Local Server (http://localhost:3001)..."
      );

      const response = await fetch("http://localhost:3001/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        console.log("✅ Email sent via local server.");
        return true;
      } else {
        const errorText = await response.text();
        console.error("❌ Email Server Error:", errorText);
        return true;
      }
    } catch (error) {
      console.error(
        "⚠️ Connection Error: Ensure 'node server.js' is running.",
        error
      );
      return true;
    }
  },

  // Config
  getConfig: (): SiteConfig => getStorage(KEYS.CONFIG, DEFAULT_CONFIG),
  saveConfig: (config: SiteConfig) => {
    setStorage(KEYS.CONFIG, config);
    // Apply colors immediately
    document.documentElement.style.setProperty(
      "--color-primary",
      config.colors.primary
    );
    document.documentElement.style.setProperty(
      "--color-secondary",
      config.colors.secondary
    );
    document.documentElement.style.setProperty(
      "--color-accent",
      config.colors.accent
    );
  },

  // Init (call this on app start to sync CSS vars and check data version)
  init: () => {
    // 1. Theme Sync
    const config = getStorage(KEYS.CONFIG, DEFAULT_CONFIG);
    document.documentElement.style.setProperty(
      "--color-primary",
      config.colors.primary
    );
    document.documentElement.style.setProperty(
      "--color-secondary",
      config.colors.secondary
    );
    document.documentElement.style.setProperty(
      "--color-accent",
      config.colors.accent
    );

    // 2. Seed Data if Missing (Do not overwrite if exists)
    if (!localStorage.getItem(KEYS.PROPERTIES)) {
      setStorage(KEYS.PROPERTIES, INITIAL_PROPERTIES);
    }
    if (!localStorage.getItem(KEYS.AGENTS)) {
      setStorage(KEYS.AGENTS, INITIAL_AGENTS);
    }
    if (!localStorage.getItem(KEYS.BLOGS)) {
      setStorage(KEYS.BLOGS, INITIAL_BLOGS);
    }
  },
};
