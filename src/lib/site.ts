// One-config brand: rename here when Tahir finalises brand and domain.
export const site = {
  name: "Science / DNA",
  shortName: "ScienceDNA",
  tagline: "Explore the Science Behind Everything.",
  description:
    "An independent global science, genetics, DNA and discovery knowledge platform. Education only, not medical advice and not an official institution.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://science-dna-pi.vercel.app",
  email: "",
};

export type Sub = { slug: string; name: string; desc: string };
export type Group = { slug: string; name: string; desc: string; subs: Sub[] };
export type Section = { slug: string; name: string; desc: string; hue: string; groups: Group[] };

const S = (slug: string, name: string, desc: string): Sub => ({ slug, name, desc });
const G = (slug: string, name: string, desc: string, subs: Sub[]): Group => ({ slug, name, desc, subs });

export const sections: Section[] = [
  {
    slug: "science", name: "Science", hue: "#22d3ee",
    desc: "Biology, physics, chemistry, Earth science, mathematics and the methods that turn questions into evidence.",
    groups: [
      G("biology", "Biology", "The study of living systems, from molecules and cells to ecosystems and evolution.", [
        S("cell-biology", "Cell Biology", "How cells are built, powered, divided and controlled."),
        S("molecular-biology", "Molecular Biology", "DNA, RNA, proteins and the molecular machinery of life."),
        S("microbiology", "Microbiology", "Bacteria, viruses, fungi and the microscopic world."),
        S("evolution", "Evolution", "How populations change over generations and how new species form."),
        S("marine-biology", "Marine Biology", "Life in oceans, coasts and deep-sea ecosystems."),
        S("botany", "Botany", "Plants, photosynthesis, growth and plant diversity."),
        S("zoology", "Zoology", "Animals, behaviour, anatomy and adaptation."),
        S("ecology", "Ecology", "How organisms interact with each other and their environment."),
        S("developmental-biology", "Developmental Biology", "How a single cell becomes a complete organism."),
        S("synthetic-biology", "Synthetic Biology", "Designing and rebuilding biological systems with engineering tools."),
      ]),
      G("physics", "Physics", "Matter, energy, space and time, from subatomic particles to the whole universe.", [
        S("quantum-physics", "Quantum Physics", "Probability, superposition and the strange rules of the very small."),
        S("astrophysics", "Astrophysics", "Stars, galaxies, black holes and the physics of the cosmos."),
        S("particle-physics", "Particle Physics", "Fundamental particles and the forces between them."),
        S("nuclear-physics", "Nuclear Physics", "Atomic nuclei, radioactivity and nuclear energy."),
        S("thermodynamics", "Thermodynamics", "Heat, work, entropy and the laws of energy."),
        S("mechanics", "Mechanics", "Motion, forces and how objects move and interact."),
        S("electromagnetism", "Electromagnetism", "Electric and magnetic fields, light and circuits."),
        S("relativity", "Relativity", "Einstein's theories of space, time, gravity and light speed."),
        S("optics", "Optics", "Light, lenses, lasers and how we see."),
        S("theoretical-physics", "Theoretical Physics", "Mathematical models that predict how nature should behave."),
      ]),
      G("chemistry", "Chemistry", "Elements, molecules, reactions and materials, the science of what things are made of.", [
        S("organic-chemistry", "Organic Chemistry", "Carbon compounds, from fuels to the molecules of life."),
        S("inorganic-chemistry", "Inorganic Chemistry", "Metals, minerals, salts and coordination compounds."),
        S("physical-chemistry", "Physical Chemistry", "Energy, rates and equilibrium in chemical change."),
        S("analytical-chemistry", "Analytical Chemistry", "Measuring and identifying substances precisely."),
        S("biochemistry", "Biochemistry", "The chemistry inside cells: enzymes, metabolism and energy."),
        S("materials-chemistry", "Materials Chemistry", "Designing materials with useful new properties."),
        S("environmental-chemistry", "Environmental Chemistry", "Chemicals in air, water, soil and living systems."),
        S("nanochemistry", "Nanochemistry", "Matter engineered at the scale of billionths of a metre."),
      ]),
      G("earth-science", "Earth Science", "Our planet's rocks, oceans, atmosphere, weather and changing climate.", [
        S("geology", "Geology", "Rocks, plate tectonics, volcanoes and Earth's deep history."),
        S("oceanography", "Oceanography", "Ocean currents, chemistry, floors and ecosystems."),
        S("meteorology", "Meteorology", "Weather systems, forecasting and atmospheric motion."),
        S("climatology", "Climatology", "Long-term climate patterns and how scientists measure change."),
        S("seismology", "Seismology", "Earthquakes, seismic waves and Earth's interior."),
        S("atmospheric-science", "Atmospheric Science", "The layers, chemistry and physics of the air around us."),
        S("environmental-science", "Environmental Science", "Human impacts on ecosystems, water, land and air."),
      ]),
      G("mathematics", "Mathematics", "Patterns, proof and quantity: the language every science uses.", [
        S("algebra", "Algebra", "Equations, variables and abstract structures."),
        S("geometry", "Geometry", "Shapes, space, symmetry and measurement."),
        S("calculus", "Calculus", "Rates of change and accumulation, the mathematics of motion."),
        S("statistics", "Statistics", "Collecting, summarising and drawing conclusions from data."),
        S("probability", "Probability", "Chance, risk and uncertainty made rigorous."),
        S("applied-mathematics", "Applied Mathematics", "Mathematical tools solving real-world problems."),
        S("mathematical-physics", "Mathematical Physics", "The mathematics behind physical theories."),
      ]),
      G("scientific-methods", "Scientific Methods", "How reliable knowledge is made: evidence, experiments and peer review.", [
        S("research-methods", "Research Methods", "Designing studies that can actually answer a question."),
        S("experiments", "Experiments", "Controls, variables and repeatable tests of ideas."),
        S("evidence", "Evidence", "What counts as strong evidence, and what does not."),
        S("peer-review", "Peer Review", "How scientists check each other's work before publication."),
        S("data-analysis", "Data Analysis", "Turning raw measurements into trustworthy conclusions."),
        S("instruments", "Instruments", "Microscopes, telescopes, sensors and measurement tools."),
      ]),
    ],
  },
  {
    slug: "dna-genetics", name: "DNA & Genetics", hue: "#34d399",
    desc: "DNA structure, genes, chromosomes, the human genome, CRISPR, heredity, ancestry and genetic disorders, explained clearly and honestly.",
    groups: [
      G("dna-basics", "DNA Basics", "What DNA is, how it is structured, copied, repaired and read.", [
        S("what-is-dna", "What Is DNA", "The molecule that stores inherited instructions in almost every living cell."),
        S("dna-structure", "DNA Structure", "The double helix: bases, backbone and base pairing."),
        S("dna-function", "DNA Function", "How DNA instructions are used to build and run cells."),
        S("dna-replication", "DNA Replication", "How cells copy DNA before dividing."),
        S("dna-repair", "DNA Repair", "How cells detect and fix damage to DNA."),
        S("dna-sequencing", "DNA Sequencing", "Reading the order of bases in a DNA molecule."),
        S("mutations", "Mutations", "Changes in DNA sequence and what they can, and cannot, do."),
      ]),
      G("genetics", "Genetics", "How traits are inherited and how genes vary between individuals and populations.", [
        S("basic-genetics", "Basic Genetics", "Genes, alleles and inheritance from first principles."),
        S("human-genetics", "Human Genetics", "Inheritance and variation in humans."),
        S("molecular-genetics", "Molecular Genetics", "Genes studied at the level of DNA, RNA and protein."),
        S("population-genetics", "Population Genetics", "Gene frequencies and evolution in populations."),
        S("medical-genetics", "Medical Genetics", "Genes and health, explained for education, never as medical advice."),
        S("behavioral-genetics", "Behavioral Genetics", "How genes and environment together shape behaviour."),
        S("evolutionary-genetics", "Evolutionary Genetics", "Genetic change as the engine of evolution."),
        S("epigenetics", "Epigenetics", "Chemical marks that switch genes on and off without changing DNA."),
      ]),
      G("genomics", "Genomics", "Studying whole genomes: sequencing, mapping and comparing them.", [
        S("human-genome", "Human Genome", "The complete set of human DNA and what it contains."),
        S("genome-sequencing", "Genome Sequencing", "How entire genomes are read and assembled."),
        S("comparative-genomics", "Comparative Genomics", "Comparing genomes across species to find shared biology."),
        S("functional-genomics", "Functional Genomics", "What genome sequences actually do in cells."),
        S("genome-mapping", "Genome Mapping", "Locating genes and features along chromosomes."),
        S("genomics-research", "Genomics Research", "How genomics research is done and checked."),
      ]),
      G("genes-chromosomes", "Genes & Chromosomes", "Gene expression, regulation, alleles, inheritance and variation.", [
        S("gene-expression", "Gene Expression", "How a gene's instructions become RNA and protein."),
        S("gene-regulation", "Gene Regulation", "How cells control which genes are active, where and when."),
        S("chromosomes", "Chromosomes", "Packaged DNA structures that carry genes."),
        S("alleles", "Alleles", "Different versions of the same gene."),
        S("dominant-recessive", "Dominant & Recessive", "Why some trait versions show and others stay hidden."),
        S("inheritance", "Inheritance", "Patterns by which traits pass from parents to children."),
        S("genetic-variation", "Genetic Variation", "Why individuals differ at the DNA level."),
      ]),
      G("genetic-engineering", "Genetic Engineering", "CRISPR, gene editing and synthetic biology, with evidence and limits stated plainly.", [
        S("crispr", "CRISPR", "A programmable system for editing DNA, adapted from bacteria."),
        S("gene-editing", "Gene Editing", "Tools that change DNA sequences deliberately."),
        S("gene-therapy", "Gene Therapy", "Treating disease by delivering or editing genes, research status explained."),
        S("genetic-modification", "Genetic Modification", "Changing organisms' DNA for research, medicine and agriculture."),
        S("synthetic-genomes", "Synthetic Genomes", "Building genomes from chemical parts."),
        S("editing-technologies", "Editing Technologies", "The toolbox beyond CRISPR: base and prime editing."),
      ]),
      G("genetic-disorders", "Genetic Disorders", "Inherited and chromosomal conditions explained for education. Not medical advice.", [
        S("inherited-disorders", "Inherited Disorders", "Conditions caused by inherited gene variants."),
        S("chromosomal-disorders", "Chromosomal Disorders", "Conditions involving chromosome number or structure."),
        S("rare-diseases", "Rare Diseases", "Why rare genetic conditions are hard to diagnose and study."),
        S("genetic-testing", "Genetic Testing", "What genetic tests can and cannot tell you. Education only."),
        S("genetic-counseling", "Genetic Counseling", "How specialists help people understand genetic information."),
        S("disorders-research", "Disorders Research", "Research approaches and their current limits."),
      ]),
      G("ancestry-evolution", "Ancestry & Evolution", "Human origins, ancient DNA, migration and genetic diversity.", [
        S("human-origins", "Human Origins", "What fossils and DNA together say about our beginnings."),
        S("ancient-dna", "Ancient DNA", "Reading genomes from long-dead individuals."),
        S("human-migration", "Human Migration", "How populations moved and mixed across the planet."),
        S("ancestry", "Ancestry", "What ancestry genetics can and cannot claim."),
        S("genetic-history", "Genetic History", "History reconstructed from genomes."),
        S("genetic-diversity", "Genetic Diversity", "Why diversity matters for populations and health research."),
      ]),
    ],
  },
  {
    slug: "human-body", name: "Human Body", hue: "#f472b6",
    desc: "Anatomy, the 11 organ systems, brain and neuroscience, immunology and the microbes that live with us.",
    groups: [
      G("anatomy", "Anatomy", "The structure of the human body, system by system.", [
        S("skeletal-system", "Skeletal System", "Bones, joints and the frame that supports movement."),
        S("muscular-system", "Muscular System", "Muscles and how contraction produces movement."),
        S("nervous-system", "Nervous System", "Brain, spinal cord and nerves carrying signals."),
        S("cardiovascular-system", "Cardiovascular System", "Heart and blood vessels moving blood around the body."),
        S("respiratory-system", "Respiratory System", "Lungs and breathing: taking in oxygen, removing carbon dioxide."),
        S("digestive-system", "Digestive System", "Breaking food down and absorbing nutrients."),
        S("endocrine-system", "Endocrine System", "Hormones and the glands that release them."),
        S("immune-system", "Immune System", "Defence against infection, explained step by step."),
        S("urinary-system", "Urinary System", "Kidneys filtering blood and balancing fluids."),
        S("reproductive-system", "Reproductive System", "The biology of human reproduction, educational overview."),
        S("integumentary-system", "Integumentary System", "Skin, hair and nails: barrier, sensor and regulator."),
        S("lymphatic-system", "Lymphatic System", "Lymph, nodes and fluid balance in immunity."),
      ]),
      G("human-biology", "Human Biology", "Cells, tissues, growth and how the body maintains balance.", [
        S("cells-tissues", "Cells & Tissues", "The building blocks of the body and how they organise."),
        S("growth-development", "Growth & Development", "From embryo to adult: stages and controls."),
        S("homeostasis", "Homeostasis", "How the body keeps temperature, fluids and chemistry stable."),
        S("metabolism", "Metabolism", "Energy conversion: building up and breaking down molecules."),
        S("senses", "The Senses", "Vision, hearing, touch, taste, smell and balance."),
      ]),
      G("brain-neuroscience", "Brain & Neuroscience", "Neurons, brain regions, memory, sleep and consciousness research.", [
        S("neurons", "Neurons", "The signalling cells of the nervous system."),
        S("brain-regions", "Brain Regions", "What different parts of the brain do."),
        S("memory-learning", "Memory & Learning", "How experiences become lasting memories."),
        S("sleep", "Sleep Science", "Why we sleep and what happens during sleep stages."),
        S("consciousness", "Consciousness", "What science can and cannot yet explain about awareness."),
      ]),
      G("immunology", "Immunology", "Innate and adaptive immunity, vaccines and immune disorders, educational only.", [
        S("innate-immunity", "Innate Immunity", "The fast, general first line of defence."),
        S("adaptive-immunity", "Adaptive Immunity", "Antibodies, T cells and immune memory."),
        S("vaccines", "Vaccines", "How vaccines train the immune system, evidence explained."),
        S("immune-disorders", "Immune Disorders", "When immunity is too weak, too strong or misdirected."),
      ]),
      G("human-microbiology", "Microbiology & the Body", "The microbiome and microbes that affect human health.", [
        S("microbiome", "The Microbiome", "Trillions of microbes living in and on us."),
        S("bacteria-viruses", "Bacteria & Viruses", "How they differ and how infections spread."),
        S("antibiotics", "Antibiotics & Resistance", "How antibiotics work and why resistance grows."),
      ]),
    ],
  },
  {
    slug: "discoveries", name: "Discoveries", hue: "#fbbf24",
    desc: "Breakthroughs, landmark papers and research explained, with source, date, method and limits stated for every claim.",
    groups: [
      G("latest-discoveries", "Latest Discoveries", "Recent findings, labelled by evidence type. Press releases are not peer review.", [
        S("breakthroughs", "Breakthroughs", "Findings that changed what scientists thought was possible."),
        S("research-papers", "Research Papers", "Important papers summarised with methodology and limitations."),
        S("new-findings", "New Findings", "Fresh results and how much weight they can carry yet."),
        S("research-explained", "Research Explained", "How to read a study: samples, controls, statistics, replication."),
      ]),
      G("discoveries-by-field", "By Field", "Landmark discoveries organised by discipline.", [
        S("biology-discoveries", "Biology", "Discoveries that reshaped life science."),
        S("physics-discoveries", "Physics", "From atoms to gravitational waves."),
        S("chemistry-discoveries", "Chemistry", "Elements, structures and reactions that mattered."),
        S("space-discoveries", "Space", "Planets, moons and signals from the universe."),
        S("archaeology", "Archaeology", "What buried evidence reveals about the past."),
        S("historical-discoveries", "Historical Discoveries", "The experiments and observations behind modern science."),
      ]),
      G("archive", "Discovery Archive", "A dated archive of landmark research covered by this platform.", [
        S("landmark-archive", "Landmark Archive", "Verified landmark studies with sources and dates."),
        S("timeline-archive", "Timeline Archive", "Discoveries placed on the science timeline."),
      ]),
    ],
  },
  {
    slug: "technology", name: "Technology", hue: "#818cf8",
    desc: "AI, robotics, biotechnology, quantum computing and the instruments extending human senses.",
    groups: [
      G("computing-ai", "Computing & AI", "Artificial intelligence, machine learning and quantum computing.", [
        S("artificial-intelligence", "Artificial Intelligence", "What AI systems do, how they learn and where they fail."),
        S("machine-learning", "Machine Learning", "Models that find patterns in data."),
        S("quantum-computing", "Quantum Computing", "Qubits, superposition and realistic timelines."),
        S("robotics", "Robotics", "Machines that sense, decide and act in the physical world."),
        S("brain-computer-interfaces", "Brain-Computer Interfaces", "Reading and writing signals between brain and machine."),
      ]),
      G("biotechnology", "Biotechnology", "Biotech, nanotech and medical technology.", [
        S("biotech", "Biotechnology", "Using living systems to make products and medicines."),
        S("nanotechnology", "Nanotechnology", "Engineering at molecular scale."),
        S("medical-technology", "Medical Technology", "Imaging, devices and diagnostics, educational overview."),
        S("genetic-technologies", "Genetic Technologies", "Sequencers, editors and synthesis machines."),
      ]),
      G("future-technology", "Future Technology", "Renewables, materials, space tech and what is realistically next.", [
        S("renewable-energy", "Renewable Energy", "Solar, wind, storage and grid science."),
        S("advanced-materials", "Advanced Materials", "Graphene, metamaterials and designed matter."),
        S("space-technology", "Space Technology", "Rockets, satellites and life-support engineering."),
        S("scientific-instruments", "Scientific Instruments", "Tools that let science measure the unmeasurable."),
        S("future-tech", "Future Tech Watch", "Emerging technology with hype separated from evidence."),
      ]),
    ],
  },
  {
    slug: "space", name: "Space", hue: "#38bdf8",
    desc: "Astronomy, planets, stars, black holes, exoplanets and the search for life beyond Earth.",
    groups: [
      G("astronomy", "Astronomy", "Observing the universe: telescopes, stars and galaxies.", [
        S("telescopes", "Telescopes", "How telescopes collect light across the spectrum."),
        S("stars", "Stars", "How stars form, shine and die."),
        S("galaxies", "Galaxies", "Island universes of stars, gas and dark matter."),
        S("black-holes", "Black Holes", "Gravity so strong that light cannot escape."),
        S("cosmology", "Cosmology", "The origin, structure and fate of the universe."),
      ]),
      G("solar-system", "Solar System", "Our Sun, eight planets, moons, asteroids and comets.", [
        S("the-sun", "The Sun", "Our star: fusion, solar wind and space weather."),
        S("planets", "Planets", "Eight worlds compared: rock, gas and ice giants."),
        S("moons", "Moons", "Moons with oceans, volcanoes and atmospheres."),
        S("asteroids-comets", "Asteroids & Comets", "Leftover building blocks of the solar system."),
        S("earth-from-space", "Earth From Space", "What satellites reveal about our own planet."),
      ]),
      G("exploration", "Exploration", "Missions, exoplanets and astrobiology.", [
        S("space-missions", "Space Missions", "Robotic and human missions, past and planned."),
        S("exoplanets", "Exoplanets", "Worlds around other stars and how we find them."),
        S("astrobiology", "Astrobiology", "The search for life beyond Earth, evidence first."),
        S("human-spaceflight", "Human Spaceflight", "Keeping humans alive and healthy off Earth."),
      ]),
    ],
  },
  {
    slug: "education", name: "Education", hue: "#a78bfa",
    desc: "Learning paths from beginner to advanced: guides, questions, quizzes, experiments and study skills.",
    groups: [
      G("learning-paths", "Learning Paths", "Structured routes through science by level.", [
        S("beginners", "Science for Beginners", "Start here: core ideas in plain language."),
        S("intermediate", "Intermediate", "Deeper mechanisms and real data."),
        S("advanced", "Advanced", "Research-level concepts and open problems."),
        S("study-guides", "Study Guides", "Revision guides organised by topic."),
        S("exam-prep", "Exam Preparation", "Concepts examiners test, explained clearly."),
      ]),
      G("learn-by-doing", "Learn by Doing", "Experiments, questions, quizzes and visual learning.", [
        S("experiments-at-home", "Experiments", "Safe, simple investigations with real method."),
        S("science-questions", "Science Questions", "Everyday questions answered with evidence."),
        S("quizzes", "Quizzes", "Test understanding with explanations, not just scores."),
        S("visual-learning", "Visual Learning", "Diagrams, models and visual explanations."),
        S("videos", "Video Guides", "What to watch and how to judge science video quality."),
      ]),
    ],
  },
  {
    slug: "explore", name: "Explore", hue: "#2dd4bf",
    desc: "Every topic, article, scientist, term, question and interactive tool on the platform, in one place.",
    groups: [
      G("browse", "Browse Everything", "Indexes of all content types.", [
        S("all-topics", "All Topics", "The complete topic map."),
        S("all-articles", "All Articles", "Every published article, newest first."),
        S("authors", "Authors", "Who writes and reviews this platform."),
        S("scientists", "Scientists", "Profiles of scientists and innovators."),
        S("institutions", "Institutions", "Research institutions referenced by our sources."),
      ]),
      G("reference", "Reference", "Timeline, glossary, experiments and resources.", [
        S("timeline", "Science Timeline", "Verified milestones across disciplines."),
        S("glossary", "Glossary", "Plain-language definitions of scientific terms."),
        S("experiments-index", "Experiments Index", "Landmark and learning experiments."),
        S("inventions", "Inventions", "Inventions that changed science and society."),
        S("questions", "Question Explorer", "Questions readers actually ask, answered honestly."),
        S("visual-science", "Visual Science", "Diagrams and visual explanations."),
        S("infographics", "Infographics", "Data made visual, with sources stated."),
        S("resources", "Resources", "Official sources and further reading."),
      ]),
    ],
  },
];

export const navSections = sections;

export function sectionPath(s: Section) { return `/${s.slug}/`; }
export function groupPath(s: Section, g: Group) { return `/${s.slug}/${g.slug}/`; }
export function subPath(s: Section, g: Group, sub: Sub) { return `/${s.slug}/${g.slug}/${sub.slug}/`; }

export const allGroups = sections.flatMap((s) => s.groups.map((g) => ({ s, g, path: groupPath(s, g) })));
export const allSubs = sections.flatMap((s) => s.groups.flatMap((g) => g.subs.map((sub) => ({ s, g, sub, path: subPath(s, g, sub) }))));

export const tools = [
  { slug: "dna-explorer", name: "DNA Explorer", desc: "Rotate a double helix, click bases and labels, and test base pairing.", path: "/interactive-lab/dna-explorer/" },
  { slug: "cell-explorer", name: "Cell Explorer", desc: "Animal and plant cells with clickable organelles.", path: "/interactive-lab/cell-explorer/" },
  { slug: "periodic-table", name: "Periodic Table", desc: "All 118 elements: search, filter by category, inspect verified data.", path: "/interactive-lab/periodic-table/" },
  { slug: "brain-explorer", name: "Brain Explorer", desc: "Major brain regions and what each one does.", path: "/interactive-lab/brain-explorer/" },
  { slug: "solar-system-explorer", name: "Solar System Explorer", desc: "The Sun and eight planets. Sizes and distances are not to scale.", path: "/interactive-lab/solar-system-explorer/" },
  { slug: "science-timeline", name: "Science Timeline", desc: "Verified milestones filtered by discipline, with sources.", path: "/interactive-lab/science-timeline/" },
  { slug: "quiz", name: "Science Quiz", desc: "Topic and difficulty quiz with instant feedback and explanations.", path: "/interactive-lab/quiz/" },
  { slug: "unit-converter", name: "Unit Converter", desc: "Real conversions for length, mass, temperature, energy and data.", path: "/interactive-lab/unit-converter/" },
  { slug: "punnett-square", name: "Punnett Square Calculator", desc: "Predict offspring genotype ratios for a single gene cross.", path: "/interactive-lab/punnett-square/" },
  { slug: "glossary-search", name: "Glossary Search", desc: "Search every defined term on the platform.", path: "/interactive-lab/glossary-search/" },
  { slug: "research-explorer", name: "Research Explorer", desc: "Landmark research filtered by field and publication type.", path: "/interactive-lab/research-explorer/" },
  { slug: "molecular-visual-library", name: "Molecular Visual Library", desc: "Original diagrams of DNA, RNA, proteins and cells.", path: "/interactive-lab/molecular-visual-library/" },
  { slug: "question-explorer", name: "Question Explorer", desc: "Everyday science questions with evidence-based answers.", path: "/interactive-lab/question-explorer/" },
];

export const staticPages: Record<string, { title: string; desc: string; body: string[] }> = {
  about: { title: "About Science / DNA", desc: "An independent science publication: who we are and what we are not.", body: ["Science / DNA is an independent global science, genetics and discovery knowledge platform. We explain established science clearly, label emerging research honestly, and separate evidence from speculation.", "We are not a university, hospital, government agency or official institution, and we do not present ourselves as one. We are not a medical provider, a genetic testing service or a diagnostic service.", "Every article states its difficulty level, evidence quality, limitations and sources. Where science is unsettled, we say so."] },
  mission: { title: "Our Mission", desc: "Make reliable science understandable without making it false.", body: ["Our mission is simple: help any curious reader understand real science, from DNA to deep space, without dumbing it down into error.", "We prioritise accuracy over speed, sources over slogans, and honest uncertainty over false confidence."] },
  team: { title: "Team", desc: "Editorial team and how content is produced.", body: ["Content is produced by the Science / DNA editorial team and checked against official and peer-reviewed sources before publication.", "Named author and reviewer profiles will be published here as the team page is finalised. Until then, articles carry the editorial team byline and no invented credentials are shown anywhere on this site."] },
  "editorial-standards": { title: "Editorial Standards", desc: "Evidence hierarchy, sourcing rules and corrections policy.", body: ["Evidence hierarchy: systematic reviews and meta-analyses first, then peer-reviewed studies, established textbooks, official institutions and agencies, and primary datasets. A press release is not peer review and is labelled as such.", "We never invent statistics, studies, dates, quotes, authors or credentials. Established knowledge, emerging research, hypothesis and speculation are labelled differently in every article.", "Health content is educational only. We do not diagnose, prescribe, recommend tests or collect genetic or health data."] },
  "scientific-review": { title: "Scientific Review Process", desc: "How articles move from draft to published.", body: ["Workflow: Draft, Editorial Review, Scientific Review, Approved, Scheduled, Published, with archive and revision history at every step.", "A review badge is shown only when a completed review record exists in the CMS. No badge is displayed for unreviewed content."] },
  corrections: { title: "Corrections", desc: "How we fix mistakes, publicly.", body: ["When we get something wrong, we correct the article, note what changed and keep the correction visible.", "To report an error, use the contact page and include the article URL and the source you believe we should check."] },
  contact: { title: "Contact", desc: "Reach the editorial team.", body: ["The contact form backend is not connected yet, so this page does not pretend to send messages. The form below is shown in its honest not-connected state.", "Once a contact provider is connected, this page will confirm delivery only after a real send succeeds."] },
  newsletter: { title: "Newsletter: Stay Curious. Discover More.", desc: "A science digest with sources, not hype.", body: ["The newsletter provider is not connected yet. Signup is shown in its honest not-connected state and no email is collected or stored by this page.", "When connected, one digest will cover new discoveries, explainers and interactive tools, with unsubscribe in every issue."] },
  account: { title: "Account", desc: "Reader accounts are planned, not faked.", body: ["Reader accounts require an authentication provider and database that are not connected yet. This page will not fake a login.", "When accounts launch, they will store reading preferences only. We will never ask for genetic or health data."] },
  privacy: { title: "Privacy Policy", desc: "What data this site collects: as little as possible.", body: ["This site does not collect genetic data, health data or medical information, and never will as part of reading articles.", "Newsletter and contact forms are not connected to a provider yet, so submitting them stores nothing. If analytics is added, this policy will name the provider and what it measures before it is enabled.", "Server logs kept by the hosting provider may include IP addresses and requested URLs for security and reliability."] },
  terms: { title: "Terms of Use", desc: "Terms for using this educational platform.", body: ["Content on Science / DNA is for general education. It is not medical advice, diagnosis, treatment or a substitute for a qualified professional.", "You may link to our pages and quote short excerpts with attribution. Do not republish full articles without permission.", "We work to keep information accurate but science changes; check the article date and sources for current understanding."] },
  cookie: { title: "Cookie Policy", desc: "Cookies used by this site.", body: ["This site sets no advertising or tracking cookies in its current phase. Essential hosting cookies may be used for security and load balancing.", "If optional cookies are ever introduced, they will be listed here with a consent choice before they run."] },
  disclaimer: { title: "Disclaimer", desc: "Education only, not medical or professional advice.", body: ["Science / DNA is an independent educational publication. Nothing here is medical advice, genetic counseling, diagnosis or treatment.", "Genetic information is complex and personal. Decisions about testing or health belong with qualified professionals who know your situation.", "External links point to official sources for further reading; we do not control their content."] },
  accessibility: { title: "Accessibility", desc: "Our accessibility commitments and known limits.", body: ["We build with semantic HTML, keyboard-accessible menus, visible focus states, sufficient colour contrast and reduced-motion support.", "If any page is hard to use with assistive technology, tell us through the contact page once it is connected, and we will prioritise the fix."] },
  sitemap: { title: "Sitemap", desc: "Every indexable page on Science / DNA.", body: ["A human-readable index of the platform. The machine-readable version is at /sitemap.xml."] },
};
