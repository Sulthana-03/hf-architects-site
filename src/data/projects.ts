export type GalleryImage = { image: string; alt: string; /** Photo credit, shown when the licence requires attribution. */ credit?: string };

export type ProjectCategory = "Commercial" | "Residential" | "Graphics";

export type Project = {
  slug: string;
  /** Cover image (also the first gallery image). */
  image: string;
  /** Wide, high-resolution image for the page header. */
  hero: string;
  alt: string;
  /** Title lines (rendered with a line break between them). */
  title: [string, string];
  category: ProjectCategory;

  // ---- project facts ------------------------------------------------------
  // NOTE: everything from here down is PLACEHOLDER copy and data written to
  // give each page a complete layout. Replace year / area / client / status /
  // text with the real project information.
  city: string;
  country: string;
  year: string;
  area: string;
  status: string;
  client: string;
  services: string[];

  /** One-line statement shown under the title and used as the meta description lead. */
  tagline: string;
  overview: string[];
  challenge: string;
  approach: string;
  result: string;
  features: { title: string; text: string }[];
  gallery: GalleryImage[];
};

export const projects: Project[] = [
  {
    slug: "modern-hotel",
    hero: "/images/hero/hero-modern-hotel.webp",
    image: "/images/projects/projectnew5.webp",
    alt: "Modern hotel facade with stacked balconies, timber details and tropical planting",
    title: ["Modern Hotel", "in London"],
    category: "Commercial",
    city: "London",
    country: "United Kingdom",
    year: "2023",
    area: "9,800 m²",
    status: "Completed",
    client: "Hospitality Developer",
    services: ["Architectural Design", "Interior Coordination", "Landscape Design"],
    tagline: "A boutique hotel where every room opens onto light, greenery and the city.",
    overview: [
      "The Modern Hotel in London re-imagines the city hotel as a layered, garden-like building. Stacked terraces and planted balconies give each guest room its own outdoor space, breaking down the scale of the facade and softening the street edge.",
      "A calm palette of pale stone, timber and glass continues from the exterior into the lobby, restaurant and rooftop lounge, creating a seamless, relaxed guest experience from arrival to departure.",
    ],
    challenge:
      "Fit a generous, resort-like guest experience into a dense urban site while meeting demanding planning, height and daylight constraints.",
    approach:
      "We stepped the building back in section, carved a landscaped courtyard into its core and threaded planting through the balconies so that greenery becomes part of the architecture.",
    result:
      "A distinctive hotel with strong street presence, comfortable rooms with private outdoor space, and a lush internal courtyard that sets it apart from its neighbours.",
    features: [
      { title: "Private balconies", text: "Every guest room has its own planted terrace or balcony." },
      { title: "Central courtyard", text: "A sheltered garden that brings daylight and calm into the heart of the building." },
      { title: "Rooftop lounge", text: "A landscaped social space with skyline views for guests and visitors." },
      { title: "Efficient envelope", text: "Shading, high-performance glazing and natural ventilation to reduce energy use." },
    ],
    gallery: [
      { image: "/images/projects/projectnew5.webp", alt: "Hotel facade with stacked terraces and planting" },
      { image: "/images/projects/projectnew6.webp", alt: "Hotel courtyard framed by timber screens" },
      { image: "/images/categories/cat-com-dining.webp", alt: "Restaurant seen from above with guests at long tables" },
      { image: "/images/about/about-thumb.webp", alt: "Hotel balcony lounge overlooking the water" },
    ],
  },
  {
    slug: "concert-hall",
    hero: "/images/hero/hero-concert-hall.webp",
    image: "/images/projects/concert-hall-1.webp",
    alt: "Concert hall with a colonnaded travertine facade and a fountain in the plaza",
    title: ["Concert Hall", "in New York"],
    category: "Commercial",
    city: "New York",
    country: "USA",
    year: "2024",
    area: "12,500 m²",
    status: "Concept Design",
    client: "Cultural Foundation",
    services: ["Architectural Design", "Concept Development", "Landscape Design"],
    tagline: "A grand, colonnaded concert hall that opens onto a lively public plaza.",
    overview: [
      "The Concert Hall is a calm, classical landmark: a long travertine facade lined with tall slender columns, standing on a raised podium above a public plaza. The rhythm of the columns gives the building dignity, while the fully glazed foyer behind them lets the life inside be seen from outside.",
      "Inside, the main hall is shaped for acoustic excellence, with warm, textured surfaces and an intimate seating arrangement that keeps every listener close to the stage. In front, a fountain and generous paved plaza turn the arrival into part of the performance.",
    ],
    challenge:
      "Deliver world-class acoustics and a strong civic identity while keeping the building open, welcoming and active throughout the day, not only at performance times.",
    approach:
      "We separated the acoustic core from the surrounding public spaces, then framed both with a deep colonnade. Café, ticketing and a small black-box studio open directly onto the plaza.",
    result:
      "A landmark cultural venue with a strong, timeless silhouette, flexible performance spaces and a plaza that extends programming into the city.",
    features: [
      { title: "Acoustic core", text: "A floating auditorium volume isolated from street noise and mechanical systems." },
      { title: "Colonnaded facade", text: "Tall slender columns shade the glazed foyer and give the hall a calm, civic presence." },
      { title: "Public plaza", text: "A paved forecourt with a fountain that doubles as an open-air gathering and performance space." },
      { title: "Flexible studio", text: "A black-box room for rehearsals, workshops and community events." },
    ],
    gallery: [
      { image: "/images/projects/concert-hall-1.webp", alt: "Concert hall facade across the plaza fountain", credit: "Photo: D. Benjamin Miller (CC0)" },
      { image: "/images/projects/concert-hall-interior.webp", alt: "Main auditorium with tiered balconies and a warm timber stage wall", credit: "Photo: Jun Seita, CC BY 2.0" },
      { image: "/images/projects/concert-hall-foyer.webp", alt: "Glazed foyer of the hall seen from the street at night", credit: "Photo: Billie Grace Ward, CC BY 2.0" },
      { image: "/images/projects/concert-hall-carnegie.webp", alt: "Brick and terracotta facade of a historic New York concert hall", credit: "Photo: Tony Hisgett, CC BY 2.0" },
    ],
  },
  {
    slug: "national-library",
    hero: "/images/hero/hero-national-library.webp",
    image: "/images/projects/projectnew8.webp",
    alt: "National library towers with reflective blue glass facades rising against the sky",
    title: ["National Library", "in Madrid"],
    category: "Commercial",
    city: "Madrid",
    country: "Spain",
    year: "2024",
    area: "18,000 m²",
    status: "Concept Design",
    client: "Ministry of Culture",
    services: ["Architectural Design", "Master Planning", "Interior Coordination"],
    tagline: "A civic landmark of glass and light that opens the nation's knowledge to everyone.",
    overview: [
      "The National Library is imagined as a contemporary civic landmark: two crystalline volumes that rise from a shared base and reflect the changing Madrid sky. Their reflective facades make the building feel light, open and constantly alive.",
      "Inside, generous reading rooms, archives and exhibition halls are organised around a skylit atrium. Quiet study areas sit at the upper levels, while the ground floor remains fully public, with a café, bookshop, exhibition space and community rooms.",
    ],
    challenge:
      "Protect fragile collections and provide calm study space while making the library feel open, inviting and relevant to a new generation.",
    approach:
      "We placed climate-controlled archives in a protected core and wrapped them with daylit reading rooms, using a high-performance glass skin to balance transparency with conservation needs.",
    result:
      "A striking, welcoming national institution with excellent daylight, flexible spaces and a strong public presence.",
    features: [
      { title: "Skylit atrium", text: "A vertical public space that orients visitors and floods the interior with daylight." },
      { title: "Protected archives", text: "Climate-controlled stacks designed to preserve rare collections for generations." },
      { title: "Reading rooms", text: "Quiet, daylit spaces with a range of seating, from open tables to private carrels." },
      { title: "Open ground floor", text: "A free-to-enter level with exhibitions, café and community programmes." },
    ],
    gallery: [
      { image: "/images/projects/projectnew8.webp", alt: "Glass library towers rising against the sky" },
      { image: "/images/services/service-commercial.webp", alt: "Library plaza with trees, seating and a glazed entrance" },
      { image: "/images/hero/banner-commercial.webp", alt: "Glass tower facade seen from below" },
      { image: "/images/categories/cat-com-workplaces.webp", alt: "Quiet reading and study desk" },
      { image: "/images/projects/library-atrium.webp", alt: "Bright glazed atrium roof above the main reading hall" },
    ],
  },
  {
    slug: "residential-care-project",
    hero: "/images/hero/hero-residential-care-project.webp",
    image: "/images/projects/projectnew1.webp",
    alt: "Contemporary residential care building with timber screens and landscaped frontage at dusk",
    title: ["Residential Care", "Project in Paris"],
    category: "Residential",
    city: "Paris",
    country: "France",
    year: "2023",
    area: "4,200 m²",
    status: "Completed",
    client: "Private Healthcare Group",
    services: ["Architectural Design", "Landscape Design", "Interior Coordination"],
    tagline: "A calm, light-filled residence designed around dignity, community and care.",
    overview: [
      "The Residential Care Project in Paris is a contemporary facility that treats care as a form of hospitality. Rather than the institutional character usually associated with the typology, the building is organised like a family of connected houses, each with its own entrance, garden terrace and sense of address.",
      "Warm timber screens, deep overhangs and generous glazing soften the white and stone volumes, filtering daylight into every room while preserving privacy. Shared lounges, a therapy garden and a covered promenade encourage residents to move, meet and stay connected with the neighbourhood.",
    ],
    challenge:
      "Create a facility that meets strict accessibility and safety standards without feeling clinical, on a tight urban plot surrounded by existing homes.",
    approach:
      "We broke the programme into smaller residential volumes, stepped the massing to respect neighbouring heights, and placed courtyards and terraces at every level so that nature and daylight are part of daily life.",
    result:
      "A welcoming residence with a domestic scale, excellent natural light and clear, intuitive circulation that supports both residents and staff.",
    features: [
      { title: "Step-free throughout", text: "Level thresholds, wide corridors and wayfinding designed for every mobility need." },
      { title: "Therapy garden", text: "A planted courtyard that doubles as an outdoor living room for residents and visitors." },
      { title: "Passive comfort", text: "Deep eaves and timber screens control solar gain and reduce cooling loads." },
      { title: "Home-like interiors", text: "Warm materials, soft lighting and residential-scale rooms in place of long institutional halls." },
    ],
    gallery: [
      { image: "/images/projects/projectnew1.webp", alt: "Residential care building facade at dusk" },
      { image: "/images/projects/project-2.webp", alt: "Landscaped garden frontage with reflecting pool" },
      { image: "/images/hero/bg-one.webp", alt: "Courtyard residence with a covered entrance" },
      { image: "/images/services/service-residential.webp", alt: "Stone-clad home set among tall pine trees" },
      { image: "/images/services/service3.webp", alt: "Timber lodge with a lit terrace" },
    ],
  },
  {
    slug: "modern-livingroom-new-york",
    hero: "/images/hero/hero-modern-livingroom-new-york.webp",
    image: "/images/services/service-inside5.webp",
    alt: "Bright apartment living room with a classic fireplace, cream sofa and gilt mirror",
    title: ["Modern Livingroom", "in New York"],
    category: "Residential",
    city: "New York",
    country: "USA",
    year: "2022",
    area: "180 m²",
    status: "Completed",
    client: "Private Client",
    services: ["Interior Design", "Furniture Selection", "Lighting Design"],
    tagline: "A bright, welcoming apartment where natural light and warm materials set the mood.",
    overview: [
      "This New York apartment is designed around daylight. A calm palette of white, soft cream and warm oak, with a single deep-blue accent, keeps every room airy, while herringbone floors and classic details add character and warmth.",
      "Large windows frame the city, and the living, dining and kitchen areas flow into one another so the home feels generous in a compact footprint. Layered lamps and dimmable lighting let it shift from a bright daytime space to a relaxed evening retreat.",
    ],
    challenge:
      "Make a compact city apartment feel spacious and welcoming while keeping a clear, cohesive style across the living room, dining area, kitchen and bedrooms.",
    approach:
      "We kept the material palette light and limited, opened the sight lines between rooms, and chose furniture with slim profiles so daylight could travel through the whole home.",
    result:
      "A bright, comfortable apartment with a calm personality, easy to live in every day and ready for guests.",
    features: [
      { title: "Daylight first", text: "Layouts and light finishes planned to bring natural light deep into every room." },
      { title: "Open living", text: "Living, dining and kitchen areas that connect without feeling crowded." },
      { title: "Warm materials", text: "Oak floors, linen and soft textiles that keep the white palette inviting." },
      { title: "City views", text: "Seating and sightlines arranged so the skyline becomes part of the design." },
    ],
    gallery: [
      { image: "/images/services/service-inside5.webp", alt: "Bright living room with a classic fireplace, cream sofa and gilt mirror" },
      { image: "/images/projects/living-dining.webp", alt: "Dining table with white chairs beside a sunlit window" },
      { image: "/images/projects/living-kitchen.webp", alt: "White kitchen with an island and black pendant lamps" },
      { image: "/images/projects/living-bedroom.webp", alt: "Bright bedroom with a work desk and city-style cushion" },
      { image: "/images/services/service-inside2.webp", alt: "Light bedroom with timber panelling and a garden view" },
      { image: "/images/projects/living-study.webp", alt: "Warm reading corner with a desk and wooden chairs" },
    ],
  },
  {
    slug: "townhouse-design",
    hero: "/images/hero/hero-townhouse-design.webp",
    image: "/images/projects/projectnew7.webp",
    alt: "Townhouse with sweeping curved balconies and glass balustrades",
    title: ["Townhouse Design", "in Chicago"],
    category: "Residential",
    city: "Chicago",
    country: "USA",
    year: "2022",
    area: "340 m²",
    status: "Completed",
    client: "Private Client",
    services: ["Interior Design", "Architectural Coordination", "Landscape Design"],
    tagline: "A townhouse where flowing curves and calm interiors share one language.",
    overview: [
      "This Chicago townhouse pairs a sculptural curved facade with interiors designed to match its fluid geometry. Sweeping balconies with slender glass balustrades wrap the building, while inside, rounded corners and soft transitions carry the same gesture through every floor.",
      "The interiors favour light timber, pale plaster and carefully chosen accents so the architecture stays in the foreground. A small landscaped courtyard at the rear brings greenery to the kitchen and living areas.",
    ],
    challenge:
      "Bring the drama of a curved facade inside without compromising the functionality of a family home on a narrow urban lot.",
    approach:
      "We planned storage, stairs and services as simple, quiet elements so the curves could define each space, and we echoed the exterior geometry in joinery, ceilings and lighting.",
    result:
      "A cohesive townhouse where architecture and interiors feel like one idea, generous in light and comfortable for everyday living.",
    features: [
      { title: "Curved balconies", text: "Wrap-around terraces that extend each floor outdoors and shade the rooms below." },
      { title: "Cohesive geometry", text: "Rounded forms repeated in stairs, joinery and ceiling details." },
      { title: "Rear courtyard", text: "A private garden court that brings greenery into the heart of the home." },
      { title: "Calm palette", text: "Light timber and pale plaster that let the architecture speak." },
    ],
    gallery: [
      { image: "/images/projects/projectnew7.webp", alt: "Townhouse facade with curved glass balconies" },
      { image: "/images/projects/project-1.webp", alt: "White and timber townhouse with a green wall" },
      { image: "/images/categories/cat-res-apartments.webp", alt: "Stepped apartment balconies in bright sunlight" },
      { image: "/images/about/aboutnew1.webp", alt: "Contemporary house with a perforated screen at night" },
      { image: "/images/hero/banner-residential.webp", alt: "Timber-clad homes at golden hour" },
    ],
  },
  {
    slug: "city-massing-model",
    hero: "/images/hero/hero-city-massing-model.webp",
    image: "/images/categories/cat-gfx-models.webp",
    alt: "White architectural massing model of a city block with sculpted trees",
    title: ["City Massing Model", "in Kuwait City"],
    category: "Graphics",
    city: "Kuwait City",
    country: "Kuwait",
    year: "2024",
    area: "1:500 scale",
    status: "Completed",
    client: "Private Developer",
    services: ["Physical Models", "Presentation Graphics", "Aerial Views"],
    tagline: "A handcrafted study model that lets clients see a whole district before a single wall is built.",
    overview: [
      "This project is a detailed physical massing model of a mixed-use city block, built to help the client, the authorities and the design team review height, density and open space together. Every building is cut and assembled by hand so that the proposal can be read at a glance.",
      "Alongside the physical model we prepared plan, section and aerial views in a matching graphic style, giving the presentation set one clear visual language from the first meeting to the final submission.",
    ],
    challenge:
      "Show a complex urban proposal clearly to non-technical audiences without losing the accuracy that planners and engineers expect.",
    approach:
      "We separated the context from the proposal in tone, kept every surface neutral, and used simple tree and landscape forms so that the eye is led to the new massing first.",
    result:
      "A clear, memorable presentation piece that shortened approval discussions and became the reference for every later design review.",
    features: [
      { title: "Hand-built accuracy", text: "Every volume is cut to scale from the approved drawings." },
      { title: "Context versus proposal", text: "Tone and material separate the existing city from the new design." },
      { title: "Matching graphics", text: "Plans, sections and aerials share the same graphic language." },
      { title: "Presentation ready", text: "Designed to travel, be photographed and be viewed from every side." },
    ],
    gallery: [
      { image: "/images/categories/cat-gfx-models.webp", alt: "White architectural massing model of a city block" },
      { image: "/images/services/service-graphics.webp", alt: "Coloured campus model with a landscaped plaza and figures" },
      { image: "/images/about/about-approach.webp", alt: "Detailed timber architectural scale model of a house" },
      { image: "/images/projects/city-model-aerial.webp", alt: "Colourful town planning model with a palace, courtyard blocks and trees" },
    ],
  },
  {
    slug: "elevation-studies",
    hero: "/images/hero/hero-elevation-studies.webp",
    image: "/images/categories/cat-gfx-elevation.webp",
    alt: "Repeating white fins and recessed glazing on a high-rise elevation",
    title: ["Elevation Studies", "in Kuwait City"],
    category: "Graphics",
    city: "Kuwait City",
    country: "Kuwait",
    year: "2023",
    area: "Tower elevations",
    status: "Completed",
    client: "Private Developer",
    services: ["Elevation Drawings", "Rendering", "Presentation Boards"],
    tagline: "Drawn and rendered elevations that test rhythm, shadow and proportion before construction.",
    overview: [
      "The Elevation Studies series explores how repeating fins, recessed glazing and depth change the character of a tower in strong sunlight. Each study is drawn as a clean orthographic elevation and then rendered with shadow and material so the design can be judged honestly.",
      "The result is a set of presentation boards that explain the facade logic at three scales: the whole building, a typical bay and a single detail.",
    ],
    challenge:
      "Communicate the depth and rhythm of a facade in two dimensions, while keeping drawings consistent and easy for contractors to follow.",
    approach:
      "We drew every elevation from the same base model, tested three sun angles for each option, and annotated the boards with materials and dimensions.",
    result:
      "A coordinated drawing and rendering package that helped the client choose a facade and gave the site team a clear reference.",
    features: [
      { title: "Sun-angle studies", text: "Each option is shown under morning, noon and evening light." },
      { title: "Bay-by-bay detail", text: "Typical bays are drawn at larger scale with materials noted." },
      { title: "One source model", text: "All views come from a single model, so nothing disagrees." },
      { title: "Clear annotation", text: "Boards are labelled for clients, authorities and contractors." },
    ],
    gallery: [
      { image: "/images/categories/cat-gfx-elevation.webp", alt: "Repeating white fins and recessed glazing on a high-rise" },
      { image: "/images/about/about-expertise.webp", alt: "Glass honeycomb facade of a contemporary building" },
      { image: "/images/about/about-story.webp", alt: "White modern tower seen from below against a blue sky" },
      { image: "/images/categories/cat-gfx-facade.webp", alt: "Faceted metal and glass facade panels" },
    ],
  },
  {
    slug: "facade-pattern-design",
    hero: "/images/hero/hero-facade-pattern-design.webp",
    image: "/images/categories/cat-gfx-facade.webp",
    alt: "Faceted metal and glass facade panels in cool blue and grey",
    title: ["Facade Pattern Design", "in Kuwait City"],
    category: "Graphics",
    city: "Kuwait City",
    country: "Kuwait",
    year: "2024",
    area: "Facade skins",
    status: "Completed",
    client: "Private Developer",
    services: ["Facade Graphics", "Panel Schedules", "Visualisation"],
    tagline: "Graphic patterns that turn a building skin into a recognisable identity.",
    overview: [
      "This project treats the facade as a graphic surface. We developed a family of patterns, from faceted metal panels to coloured block compositions, and tested each one on the building at several viewing distances.",
      "Each pattern is documented as a panel schedule and a colour palette, so it can be fabricated accurately and repeated across future projects as a brand signature.",
    ],
    challenge:
      "Create a bold facade identity that stays elegant up close and legible from the street, within a realistic fabrication budget.",
    approach:
      "We built the patterns from a small set of panel sizes, tested them in colour and in monochrome, and produced a panel schedule for the fabricator at the same time as the visuals.",
    result:
      "A distinctive, buildable facade graphic with a clear panel schedule and a palette the client can apply across the portfolio.",
    features: [
      { title: "Few panel types", text: "A limited kit of panel sizes keeps cost and waste low." },
      { title: "Tested at distance", text: "Patterns are checked from the street and from close range." },
      { title: "Panel schedule", text: "Every panel is numbered and listed for the fabricator." },
      { title: "Brand palette", text: "Colours and patterns are documented for reuse." },
    ],
    gallery: [
      { image: "/images/categories/cat-gfx-facade.webp", alt: "Faceted metal and glass facade panels" },
      { image: "/images/hero/banner-graphics.webp", alt: "Blue and grey block-pattern facade under a clear sky" },
      { image: "/images/projects/project-3.webp", alt: "Tower with a graphic perforated facade" },
    ],
  },
];

export const projectName = (p: Project) => `${p.title[0]} ${p.title[1]}`;
export const projectLocation = (p: Project) => `${p.city}, ${p.country}`;
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/**
 * Projects taken off the site's lists, links, sitemap and search results. Their data is kept and
 * the page still opens from a direct address; remove the slug here to show one again.
 */
const unlisted = ["facade-pattern-design"];
export const isListed = (p: Project) => !unlisted.includes(p.slug);
export const listedProjects = projects.filter(isListed);

/** Previous / next project (wrapping around) for the page-end navigation. */
export function getAdjacent(slug: string) {
  const n = listedProjects.length;
  const found = listedProjects.findIndex((p) => p.slug === slug);
  return {
    prev: listedProjects[found < 0 ? n - 1 : (found - 1 + n) % n],
    next: listedProjects[(found + 1) % n],
  };
}

/** Short, unique meta description for a project page. */
export const projectDescription = (p: Project) =>
  `${p.tagline} ${p.category} project in ${projectLocation(p)} by HF Architects.`;
