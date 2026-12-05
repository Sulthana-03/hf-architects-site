export type Service = {
  slug: string;
  number: string;
  title: string;
  image: string;
  summary: string;
  /** Longer copy for the detail page (falls back to summary). */
  details?: string;
};

export const services: Service[] = [
  {
    slug: "commercial-design",
    number: "01",
    title: "Commercial Design",
    image: "/images/services/service-commercial.webp",
    summary:
      "From offices and retail spaces to hospitality and mixed-use buildings, HF Architects designs commercial environments that work hard for the businesses inside them. We combine clear planning, efficient layouts and a confident architectural identity so that every space supports daily operations, welcomes customers and reflects the brand behind it.",
    details:
      "From offices and retail spaces to hospitality and mixed-use buildings, HF Architects designs commercial environments that work hard for the businesses inside them. We begin by understanding how a company operates, who uses the building and how it needs to grow, then shape clear circulation, efficient layouts and a confident architectural identity around those needs. Every commercial project is coordinated with structural, mechanical and electrical engineering and with the relevant authorities in Kuwait, so the result is a building that is practical to run, comfortable to work in and memorable to visit.",
  },
  {
    slug: "residential-design",
    number: "02",
    title: "Residential Design",
    image: "/images/services/service-residential.webp",
    summary:
      "A home should feel personal, comfortable and built for the way a family really lives. HF Architects designs private villas, townhouses and apartments with careful attention to light, privacy, space planning and materials, creating homes that are welcoming today and flexible for the years ahead.",
    details:
      "A home should feel personal, comfortable and built for the way a family really lives. HF Architects designs private villas, townhouses and apartments with careful attention to natural light, privacy, space planning and materials. We listen first to your routines, tastes and budget, then develop concepts that balance beauty with everyday practicality, from the shape of the building and its gardens to the smallest interior details. The result is a home that feels welcoming today and stays flexible for the years ahead.",
  },
  {
    slug: "architectural-design",
    number: "03",
    title: "Architectural Design",
    image: "/images/services/service-inside1.webp",
    summary:
      "HF Architects provides excellent architectural design services across the diverse market segments for local community as well as special clients throughout Kuwait and the GCC region. HF Architects design strategy is to spread our innovative design expertise throughout the region.",
    details:
      "HF Architects provides excellent architectural design services across the diverse market segments for local community as well as special clients throughout Kuwait and the GCC region. HF Architects design strategy is to spread our innovative design expertise throughout the region. HF Architects designs create an energetic environment and enthusiastic atmosphere which captures the eye within the surrounding area. Successful projects align strategy, architecture and planning with the widest, most imaginative definition of the client’s vision. Our architectural design philosophy revolves around how well a building is, inside and out, where it reflects culture, style and vision.",
  },
  {
    slug: "interior-design",
    number: "04",
    title: "Interior Design",
    image: "/images/services/service-inside2.webp",
    summary:
      "Interior design is much more than just the quality of a space. It’s more about creating a recognizable environment with a healthy atmosphere under the overall individual or organizational culture. Designing a unique interior to create environments that promote business objectives is one of HF Architects’ main goals.",
  },
  {
    slug: "graphic-design",
    number: "05",
    title: "Graphic Design",
    image: "/images/services/service-graphics.webp",
    summary:
      "A brand today is all about customers’ feelings. We at HF Architects strive to deliver a strong branding feeling with our conceptual designs that reflect the vision we have for all the brands we work with. At HF Architects we develop brands and branding along with design services that support the mission of building a solid communication system between any business we work with and their customers.",
  },
  {
    slug: "landscape-design",
    number: "06",
    title: "Landscape Design",
    image: "/images/services/service-inside4.webp",
    summary:
      "When aesthetics, interaction and illusion are applied correctly, harmony in design will result. HF Architects recognizes the importance of landscape architecture in creating a healthy environment. The variety of landscape services that HF Architects offers include Site analysis and plans, Site level design, Planting plans, Material and outdoor furniture selection, Exterior lighting design, Waterfront development and Parking analysis and plans.",
  },
  {
    slug: "home-styling",
    number: "07",
    title: "Home Styling",
    image: "/images/services/service-inside5.webp",
    summary:
      "HF Architects offers home styling services that specialize in creating interiors of distinction for private and corporate clients. Our elite team of designers, project managers and marketing specialists in Kuwait, coordinating with international brands and suppliers locally and in Dubai, Spain, Italy and Turkey.",
  },
];

export const workProcess = [
  {
    number: "01",
    title: "Research",
    text: "Every project is unique. We start by studying the site, the surroundings, the brand and the client's wishes, and by collecting the data, regulations and references the design will rely on.",
  },
  {
    number: "02",
    title: "Idea Generate",
    text: "We turn that research into a range of ideas, using sketches, massing studies and mood references, so the client can react to real options early.",
  },
  {
    number: "03",
    title: "Define Concept",
    text: "One idea is chosen and developed into a clear concept: the layout, the materials, the look and the budget are agreed before detailed drawing begins.",
  },
  {
    number: "04",
    title: "Main Design",
    text: "The concept is detailed into full drawings and visuals, coordinated with engineers and consultants and prepared for permits and construction.",
  },
];

export const permitGroups = [
  {
    title: "Kuwait Municipality Permits",
    items: [
      "Issuance of new building permit",
      "Issuance of modification/addition permit",
      "Issuance of demolition permit",
      "Issuance of car shelter permit",
      "Issuance of garden permit",
    ],
  },
  {
    title: "Ministry of Electricity & Water & Renewable Energy Permits",
    items: [
      "Request for electricity connection",
      "Request for power supply upgrade",
      "Request to relocate cable and electricity meter",
      "Request for temporary electricity connection / renewal / disconnection",
      "Request for electricity disconnection",
      "Preparation and approval of electrical drawings for connection / power supply upgrade",
    ],
  },
  {
    title: "Kuwait Fire Force Permits",
    items: [
      "Issuance of fire safety permit for new construction projects",
      "Issuance of fire safety permit for modification/addition projects",
    ],
  },
];
