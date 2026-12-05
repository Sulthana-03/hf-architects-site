export type CategoryCard = { title: string; text: string; image: string; alt: string };
export type CategoryStep = { title: string; text: string };

export type CategoryContent = {
  /** Banner photo behind the page title. */
  banner: string;
  cardsHeading: string;
  cardsIntro: string;
  cards: CategoryCard[];
  stepsHeading: string;
  steps: CategoryStep[];
  closing: string;
};

/** Extra content for the three home-page categories. Other services keep the standard layout. */
export const categories: Record<string, CategoryContent> = {
  "commercial-design": {
    banner: "/images/hero/banner-commercial.webp",
    cardsHeading: "Spaces built for business",
    cardsIntro:
      "Every commercial brief is different. These are the kinds of environments we design most often for clients in Kuwait and across the region.",
    cards: [
      {
        title: "Workplaces",
        text: "Offices planned around how teams really work, with flexible layouts, good daylight and clear circulation from reception to meeting rooms.",
        image: "/images/categories/cat-com-workplaces.webp",
        alt: "Modern office workspace with a desk, plants and warm timber finishes",
      },
      {
        title: "Retail",
        text: "Shopping environments and shopfronts that guide visitors naturally, show the brand at its best and keep the floor easy to operate.",
        image: "/images/categories/cat-com-retail.webp",
        alt: "Shopper riding an escalator inside a bright shopping mall",
      },
      {
        title: "Dining & hospitality",
        text: "Cafés, restaurants and public gathering areas with a welcoming atmosphere and an efficient flow between kitchen, service and seating.",
        image: "/images/categories/cat-com-dining.webp",
        alt: "View from above of a busy cafe seating area in a shopping centre",
      },
    ],
    stepsHeading: "How a commercial project runs",
    steps: [
      { title: "Brief & site study", text: "We learn how your business operates, who uses the building and what the site allows." },
      { title: "Concept & planning", text: "Space plans, massing and an architectural identity that fits the brand and the budget." },
      { title: "Design & approvals", text: "Detailed drawings coordinated with engineers, plus municipality and fire safety submissions." },
      { title: "Delivery & handover", text: "Site follow-up so the finished building matches the design and opens on schedule." },
    ],
    closing: "Planning a shop, office or mixed-use building? Tell us about it and we will help you shape the brief.",
  },
  "residential-design": {
    banner: "/images/hero/banner-residential.webp",
    cardsHeading: "Homes designed around people",
    cardsIntro:
      "From a single family villa to a block of apartments, we shape residential spaces that feel comfortable on the first day and stay that way.",
    cards: [
      {
        title: "Living spaces",
        text: "Bright, well proportioned living areas with good natural light and a layout that works for family time and for hosting guests.",
        image: "/images/categories/cat-res-living.webp",
        alt: "Bright living room with a blue sofa and herringbone timber floor",
      },
      {
        title: "Apartments & townhouses",
        text: "Multi-unit residential buildings with private terraces, considered shading and a strong, memorable façade.",
        image: "/images/categories/cat-res-apartments.webp",
        alt: "White apartment building with stepped terraces and balconies",
      },
      {
        title: "Kitchens & everyday rooms",
        text: "Practical, good looking kitchens and utility rooms planned around storage, ventilation and the way you cook.",
        image: "/images/categories/cat-res-kitchen.webp",
        alt: "Modern white kitchen with an island and dark pendant lights",
      },
    ],
    stepsHeading: "How a home project runs",
    steps: [
      { title: "Listening", text: "We start with your routines, tastes, family needs and budget, and visit the plot." },
      { title: "Concept design", text: "Floor plans, 3D views and material ideas so you can see the home before it is built." },
      { title: "Detailing & permits", text: "Full drawings and the building permits required in Kuwait, prepared and submitted for you." },
      { title: "Building & moving in", text: "Regular site visits and quality checks until the keys are in your hands." },
    ],
    closing: "Dreaming of a new home or a rebuild? Share your ideas and we will turn them into a clear plan.",
  },
  "graphic-design": {
    banner: "/images/hero/banner-graphics.webp",
    cardsHeading: "Design that shows the idea",
    cardsIntro:
      "Good architecture needs to be seen clearly before it is built. Our graphic work helps clients, authorities and teams understand every design.",
    cards: [
      {
        title: "Façade & pattern design",
        text: "Graphic façade concepts, cladding patterns and surface treatments that give a building its own recognisable face.",
        image: "/images/categories/cat-gfx-facade.webp",
        alt: "Metal façade clad in a pattern of grey and white triangles",
      },
      {
        title: "Models & presentation",
        text: "Scale models and presentation material that bring a masterplan or building to life for clients and review meetings.",
        image: "/images/categories/cat-gfx-models.webp",
        alt: "White architectural scale model of a city block with model trees",
      },
      {
        title: "Elevations & detail graphics",
        text: "Clean elevation studies and detailed graphics that explain rhythm, shading and materials across the whole façade.",
        image: "/images/categories/cat-gfx-elevation.webp",
        alt: "Building façade with a repeating pattern of white balconies and green glass",
      },
    ],
    stepsHeading: "How a graphics project runs",
    steps: [
      { title: "Brief", text: "We agree what the visuals must communicate and who will be looking at them." },
      { title: "First drafts", text: "Quick sketches and layouts to test the direction before any detail is drawn." },
      { title: "Refinement", text: "Colour, typography, materials and detail are tuned to match the architecture and the brand." },
      { title: "Final delivery", text: "Print-ready and screen-ready files for presentations, boards, signage and the website." },
    ],
    closing: "Need clear visuals for a project or a stronger brand identity? Let us talk about what you need.",
  },
};
