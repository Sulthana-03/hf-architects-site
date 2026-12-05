export type GalleryImage = { image: string; alt: string };

export type Project = {
  slug: string;
  /** Cover image (also the first gallery image). */
  image: string;
  alt: string;
  /** Title lines (rendered with a line break between them). */
  title: [string, string];
  category: "Architecture" | "Interior";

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
    slug: "residential-care-project",
    image: "/images/projectnew1.webp",
    alt: "Contemporary residential care building with timber screens and landscaped frontage at dusk",
    title: ["Residential Care", "Project in Paris"],
    category: "Architecture",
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
      { image: "/images/projectnew1.webp", alt: "Residential care building facade at dusk" },
      { image: "/images/project-1.webp", alt: "Modern white and timber residence with green wall" },
      { image: "/images/aboutnew1.webp", alt: "Contemporary building with perforated facade lit at night" },
      { image: "/images/bg-one.webp", alt: "Concrete and glass building with landscaped entrance" },
      { image: "/images/service-three/service3.webp", alt: "Glass residence set in a wooded landscape" },
    ],
  },
  {
    slug: "modern-livingroom-new-york",
    image: "/images/projectnew2.webp",
    alt: "Dark, moody modern living room with leather sofa and slatted wood wall",
    title: ["Modern Livingroom", "in New York"],
    category: "Interior",
    city: "New York",
    country: "USA",
    year: "2022",
    area: "180 m²",
    status: "Completed",
    client: "Private Client",
    services: ["Interior Design", "Furniture Selection", "Lighting Design"],
    tagline: "A dramatic, tactile living space where texture and shadow do the talking.",
    overview: [
      "This New York apartment living room is a study in restraint. A palette of charcoal, walnut and burnt-orange leather gives the space depth and warmth, while exposed concrete and slatted timber panels add an honest, architectural character.",
      "Floor-to-ceiling windows frame the city beyond, and layered lighting — concealed coves, low table lamps and a single sculptural pendant — lets the room shift from bright daytime lounge to an intimate evening retreat.",
    ],
    challenge:
      "Make a compact city apartment feel expansive and luxurious while keeping a strong, cohesive identity across lighting, furniture and finishes.",
    approach:
      "We limited the material palette, designed the joinery and wall panelling as one continuous element, and used tonal contrast and indirect light to blur the room's edges.",
    result:
      "A confident, sophisticated living room with a distinct personality, comfortable for everyday living and ready for entertaining.",
    features: [
      { title: "Bespoke joinery", text: "Slatted walnut panelling that hides storage and adds acoustic softness." },
      { title: "Layered lighting", text: "Coves, task lamps and a feature pendant, each on its own dimmable circuit." },
      { title: "Tactile palette", text: "Leather, linen, concrete and timber chosen for how they feel as much as how they look." },
      { title: "City views", text: "Seating and sightlines arranged to make the skyline part of the design." },
    ],
    gallery: [
      { image: "/images/projectnew2.webp", alt: "Living room with leather sofa and slatted wood wall" },
      { image: "/images/projectnew3.webp", alt: "Dark styled shelf with brass lamps and plants" },
      { image: "/images/service-three/service2.webp", alt: "Dark dining corner with black pendant lamp" },
      { image: "/images/service-inside2.webp", alt: "Bright bedroom with timber panelling and desk" },
      { image: "/images/about-thumb.webp", alt: "Balcony seating overlooking a calm horizon" },
    ],
  },
  {
    slug: "concert-hall",
    image: "/images/about2.webp",
    alt: "Sculptural curved concert hall facade glowing against a blue evening sky",
    title: ["Concert Hall", "in New York"],
    category: "Architecture",
    city: "New York",
    country: "USA",
    year: "2024",
    area: "12,500 m²",
    status: "Concept Design",
    client: "Cultural Foundation",
    services: ["Architectural Design", "Concept Development", "Landscape Design"],
    tagline: "A flowing, light-filled landmark that makes music visible from the street.",
    overview: [
      "The Concert Hall is conceived as a single fluid gesture: a rippling envelope that wraps the auditorium, foyers and rehearsal spaces, and unfolds into a public plaza at its base. Its curves echo the movement of sound and invite people in from every side.",
      "Inside, the main hall is shaped for acoustic excellence, with warm, textured surfaces and an intimate seating arrangement that keeps every listener close to the stage. Glazed foyers glow at night, turning the building into a lantern for the neighbourhood.",
    ],
    challenge:
      "Deliver world-class acoustics and a strong civic identity while keeping the building open, welcoming and active throughout the day, not only at performance times.",
    approach:
      "We separated the acoustic core from the surrounding public spaces, then wrapped both in a continuous sculpted skin. Café, ticketing and a small black-box studio open directly onto the plaza.",
    result:
      "A landmark cultural venue with a memorable silhouette, flexible performance spaces and an outdoor stage that extends programming into the city.",
    features: [
      { title: "Acoustic core", text: "A floating auditorium volume isolated from street noise and mechanical systems." },
      { title: "Sculpted envelope", text: "A curved, layered skin that shades the foyers and frames views in and out." },
      { title: "Public plaza", text: "A terraced forecourt that doubles as an open-air performance space." },
      { title: "Flexible studio", text: "A black-box room for rehearsals, workshops and community events." },
    ],
    gallery: [
      { image: "/images/about2.webp", alt: "Curved concert hall facade at blue hour" },
      { image: "/images/projectnew6.webp", alt: "Timber-screened courtyard with upper-level terraces" },
      { image: "/images/service-three/service1.webp", alt: "Detail of a dark architectural facade" },
      { image: "/images/projectnew7.webp", alt: "Curved glass balconies on a modern building" },
      { image: "/images/about1.webp", alt: "Organic domed pavilions lit at sunset" },
    ],
  },
  {
    slug: "modern-hotel",
    image: "/images/projectnew5.webp",
    alt: "Modern hotel facade with stacked balconies, timber details and tropical planting",
    title: ["Modern Hotel", "in London"],
    category: "Architecture",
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
      { image: "/images/projectnew5.webp", alt: "Hotel facade with stacked terraces and planting" },
      { image: "/images/projectnew6.webp", alt: "Hotel courtyard framed by timber screens" },
      { image: "/images/projectnew7.webp", alt: "Curved balconies of a modern building" },
      { image: "/images/project-3.webp", alt: "Perforated white tower under a blue sky" },
      { image: "/images/about-thumb.webp", alt: "Hotel balcony lounge overlooking the water" },
    ],
  },
  {
    slug: "modern-livingroom",
    image: "/images/projectnew4.webp",
    alt: "Bright modern living room with large corner sofa, warm lighting and a mountain artwork",
    title: ["Contemporary Livingroom", "in New York"],
    category: "Interior",
    city: "New York",
    country: "USA",
    year: "2024",
    area: "220 m²",
    status: "Completed",
    client: "Private Client",
    services: ["Interior Design", "Styling", "Furniture Selection"],
    tagline: "A warm, sociable living room made for long evenings and open conversation.",
    overview: [
      "In contrast to a dark, dramatic scheme, this living room celebrates warmth and softness. A deep corner sofa anchors the space, surrounded by sand-toned fabrics, natural stone and honey-coloured timber that glow under layered, low-level lighting.",
      "A monumental textured artwork brings the landscape indoors, while large windows open the room to the treetops. Every element, from rug to side table, was chosen to feel generous, grounded and effortlessly comfortable.",
    ],
    challenge:
      "Design an open living area that works equally well for family evenings and larger gatherings without losing a sense of intimacy.",
    approach:
      "We arranged seating in a single generous grouping, defined zones with rugs and lighting rather than walls, and kept a soft, tonal palette so the artwork and views remain the focus.",
    result:
      "A relaxed, welcoming living room with a timeless character that feels equally at home on an ordinary Tuesday and at a dinner party.",
    features: [
      { title: "Generous seating", text: "A bespoke corner sofa that seats the whole family and extends easily for guests." },
      { title: "Statement artwork", text: "A large relief piece that adds scale, texture and a sense of landscape." },
      { title: "Warm lighting", text: "Soft table and floor lamps layered with concealed ambient light." },
      { title: "Natural materials", text: "Stone, wood and wool that age gracefully and feel good to touch." },
    ],
    gallery: [
      { image: "/images/projectnew4.webp", alt: "Living room with large corner sofa and relief artwork" },
      { image: "/images/service-inside5.webp", alt: "Classic white lounge with fireplace and mirror" },
      { image: "/images/service-inside2.webp", alt: "Light bedroom with timber panelling" },
      { image: "/images/projectnew3.webp", alt: "Styled shelf with brass lamps and plants" },
      { image: "/images/about-thumb.webp", alt: "Terrace seating with a calm view" },
    ],
  },
  {
    slug: "observatory-plan",
    image: "/images/projectnew6.webp",
    alt: "Open timber-screened courtyard with upper-level terraces and a view toward the horizon",
    title: ["Observatory Plan", "in Moscow"],
    category: "Architecture",
    city: "Moscow",
    country: "Russia",
    year: "2021",
    area: "6,300 m²",
    status: "Completed",
    client: "Research Institute",
    services: ["Architectural Design", "Master Planning", "Landscape Design"],
    tagline: "A research campus arranged around an open court that frames the sky.",
    overview: [
      "The Observatory Plan organises a science and education campus around a central, open court. Slender timber-clad wings enclose the space on three sides, while the fourth is left open to the horizon, a deliberate view toward the sky that anchors the whole project.",
      "Laboratories and classrooms sit in the quiet outer wings, with shared workspaces, a public lecture hall and a viewing terrace gathered around the court. Raised walkways and shaded bridges link every part of the campus.",
    ],
    challenge:
      "Combine highly specialised, vibration-sensitive research spaces with a welcoming public face for students and visitors.",
    approach:
      "We placed sensitive functions on a stable base, lifted public circulation onto light timber bridges and used the open court as the campus living room, tying the plan together.",
    result:
      "A clear, memorable plan that supports focused research, encourages chance encounters and keeps the sky always in view.",
    features: [
      { title: "Central court", text: "A sheltered, open-air heart for events, study and informal meeting." },
      { title: "Timber screens", text: "Vertical timber fins temper light and lend the campus a warm, human scale." },
      { title: "Viewing terrace", text: "An elevated observation deck open to students and the public." },
      { title: "Connected bridges", text: "Raised walkways that link buildings without disturbing the ground-level landscape." },
    ],
    gallery: [
      { image: "/images/projectnew6.webp", alt: "Campus courtyard with timber screens" },
      { image: "/images/project-3.webp", alt: "Tower with a perforated white facade" },
      { image: "/images/projectnew8.webp", alt: "Glass towers rising against a blue sky" },
      { image: "/images/service-inside3.webp", alt: "Spiral stair with graphic patterned walls" },
      { image: "/images/bg-one.webp", alt: "Concrete research building with glazed entrance" },
    ],
  },
  {
    slug: "townhouse-design",
    image: "/images/projectnew7.webp",
    alt: "Townhouse with sweeping curved balconies and glass balustrades",
    title: ["Townhouse Design", "in Chicago"],
    category: "Interior",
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
      { image: "/images/projectnew7.webp", alt: "Townhouse facade with curved glass balconies" },
      { image: "/images/service-inside4.webp", alt: "Landscaped courtyard with stepping stones and a tree" },
      { image: "/images/service-inside2.webp", alt: "Light interior with timber panelling" },
      { image: "/images/aboutnew1.webp", alt: "Contemporary house at night" },
      { image: "/images/project-1.webp", alt: "White and timber townhouse with green wall" },
    ],
  },
  {
    slug: "national-library",
    image: "/images/projectnew8.webp",
    alt: "National library towers with reflective blue glass facades rising against the sky",
    title: ["National Library", "in Madrid"],
    category: "Architecture",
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
      { image: "/images/projectnew8.webp", alt: "Glass library towers against the sky" },
      { image: "/images/project-3.webp", alt: "Tower with a graphic perforated facade" },
      { image: "/images/service-three/service1.webp", alt: "Detail of a dark architectural facade" },
      { image: "/images/projectnew7.webp", alt: "Curved balconies on a modern building" },
      { image: "/images/service-inside3.webp", alt: "Spiral stair with graphic wall pattern" },
    ],
  },
];

export const projectName = (p: Project) => `${p.title[0]} ${p.title[1]}`;
export const projectLocation = (p: Project) => `${p.city}, ${p.country}`;
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Previous / next project (wrapping around) for the page-end navigation. */
export function getAdjacent(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}

/** Short, unique meta description for a project page. */
export const projectDescription = (p: Project) =>
  `${p.tagline} ${p.category} project in ${projectLocation(p)} by HF Architects.`;
