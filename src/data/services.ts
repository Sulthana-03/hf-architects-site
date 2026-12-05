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
    slug: "architectural-design",
    number: "01",
    title: "Architectural Design",
    image: "/images/service-inside1.webp",
    summary:
      "HF Architects provides excellent architectural design services across the diverse market segments for local community as well as special clients throughout Kuwait and the GCC region. HF Architects design strategy is to spread our innovative design expertise throughout the region.",
    details:
      "HF Architects provides excellent architectural design services across the diverse market segments for local community as well as special clients throughout Kuwait and the GCC region. HF Architects design strategy is to spread our innovative design expertise throughout the region. HF Architects designs create an energetic environment and enthusiastic atmosphere which captures the eye within the surrounding area. Successful projects align strategy, architecture and planning with the widest, most imaginative definition of the client’s vision. Our architectural design philosophy revolves around how well a building is, inside and out, where it reflects culture, style and vision.",
  },
  {
    slug: "interior-design",
    number: "02",
    title: "Interior Design",
    image: "/images/service-inside2.webp",
    summary:
      "Interior design is much more than just the quality of a space. It’s more about creating a recognizable environment with a healthy atmosphere under the overall individual or organizational culture. Designing a unique interior to create environments that promote business objectives is one of HF Architects’s main goals.",
  },
  {
    slug: "graphic-design",
    number: "03",
    title: "Graphic Design",
    image: "/images/service-inside3.webp",
    summary:
      "A brand today is all about customers’ feelings. We at HF Architects thrive to deliver branding feeling with our conceptual designs that reflect the vision we have for all the brands we work with. At HF Architects we develop brands and branding along with design services that support the mission of building a solid communication systems between any business we work with and their customers.",
  },
  {
    slug: "landscape-design",
    number: "04",
    title: "Landscape Design",
    image: "/images/service-inside4.webp",
    summary:
      "When aesthetics, interaction and illusion are applied correctly, harmony in design will result. HF Architects recognize the importance of landscape architecture to create healthy environment. The variety of landscape services that HF Architects offers include Site analysis and plans, Site level design, Planting plans, Material and outdoor furniture selection, Exterior lighting design, Waterfront development and Parking analysis and plans.",
  },
  {
    slug: "home-styling",
    number: "05",
    title: "Home Styling",
    image: "/images/service-inside5.webp",
    summary:
      "HF Architects offer Home styling services that specialize in creating interiors of distinction for private and corporate clients. Our elite team of designers, project managers and marketing specialists in Kuwait coordinating with international brands and suppliers locally and in Dubai, Spain, Italy and Turkey.",
  },
];

const processText =
  "Every project is unique. The first point for us is always to study the context, environment, brand and mission and wishes of the customer: analysis and compilation of a variety of source data.";

export const workProcess = [
  { number: "01", title: "Research", text: processText },
  { number: "02", title: "Idea Generate", text: processText },
  { number: "03", title: "Define Concept", text: processText },
  { number: "04", title: "Main Design", text: processText },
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
      "Preparation and approval of electrical plans for connection / power supply upgrade",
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
