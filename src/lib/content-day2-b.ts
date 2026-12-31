import type { Article } from "./content-articles-1";

// Day 2 articles, 31 December 2026 (batch B: 5 articles).
export const articlesDay2B: Article[] = [
  {
    slug: "life-cycle-of-a-star",
    path: "/space/astronomy/stars/life-cycle-of-a-star/",
    title: "Life Cycle of a Star: Birth, Main Sequence and Death",
    dek: "A star's mass decides its life and death. Sun-like stars become white dwarfs. Massive stars explode as supernovae. Distances use light-years.",
    category: "Space",
    subcategory: "Stars",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2026-12-31",
    takeaways: [
      "Stars are born when gas clouds collapse under gravity.",
      "Mass is the single most important property of a star.",
      "The Sun will become a red giant, then a white dwarf.",
      "Massive stars end in supernovae, leaving neutron stars or black holes.",
    ],
    sections: [
      {
        heading: "Quick answer: mass decides everything",
        body: [
          "A star's birth mass decides its brightness, lifetime and death. Heavy stars burn fast and die young. Light stars burn slowly for immense spans. The Sun sits in the middle. Its total main-sequence life is about 10 billion years.",
          "This guide is global astronomy education. Distances use light-years and kilometres. One light-year is about 9.46 trillion kilometres. That is about 5.88 trillion miles. No locality on Earth changes stellar physics.",
        ],
        table: {
          caption: "Stellar life by birth mass, approximate textbook values",
          headers: ["Birth mass", "Main-sequence life", "Final remnant"],
          rows: [
            ["0.1 times the Sun", "Trillions of years", "White dwarf, eventually"],
            ["1 times the Sun", "About 10 billion years", "White dwarf"],
            ["10 times the Sun", "Tens of millions of years", "Neutron star"],
            ["25 times the Sun", "Several million years", "Neutron star or black hole"],
          ],
        },
      },
      {
        heading: "Birth in cold gas clouds",
        body: [
          "Stars form in cold clouds of gas and dust. Gravity pulls dense clumps inward. The clump heats as it shrinks. It becomes a protostar with a spinning disc. Planets can form in that disc.",
          "When the core reaches about 10 million kelvin, hydrogen fusion begins. Fusion pressure balances gravity. A true star is born. Objects below about 0.08 solar masses never ignite properly. They become brown dwarfs.",
        ],
      },
      {
        heading: "The main sequence: the long middle",
        body: [
          "Stars spend most of life on the main sequence. Core fusion turns hydrogen into helium. The Sun has done this for about 4.6 billion years. It has roughly 5 billion years of this stage left. Massive stars finish far sooner.",
          "A worked comparison shows why. A star 10 times the Sun's mass has 10 times the fuel. But it burns fuel far more than 10 times faster. Its life drops to tens of millions of years. More fuel does not mean a longer life.",
        ],
      },
      {
        heading: "Sun-like stars: red giant to white dwarf",
        body: [
          "When core hydrogen runs out, the core contracts. Hydrogen fuses in a shell around it. Outer layers swell and cool. The star becomes a red giant. The future Sun may swallow Mercury and Venus.",
          "Later, the star sheds its outer layers. The glowing shell is called a planetary nebula. The name is historical and misleading. No planet is involved. The exposed core remains as a white dwarf, about Earth-sized.",
        ],
      },
      {
        heading: "Massive stars: supernovae and remnants",
        body: [
          "Stars above about 8 solar masses go further. They fuse carbon, neon, oxygen and silicon. An iron core finally forms. Fusing iron absorbs energy instead of releasing it. The core collapses in under a second.",
          "The outer layers explode as a supernova. The remnant is a neutron star or black hole. Supernovae scatter heavy elements into space. Those elements later build planets and life. Our bodies contain stardust in a literal sense.",
        ],
        table: {
          caption: "Two stellar endings compared",
          headers: ["Feature", "Sun-like star", "Massive star"],
          rows: [
            ["Giant stage", "Red giant", "Red supergiant"],
            ["Final fusion", "Helium to carbon and oxygen", "Up to iron"],
            ["Ending", "Planetary nebula", "Supernova explosion"],
            ["Remnant", "White dwarf", "Neutron star or black hole"],
          ],
        },
      },
      {
        heading: "How astronomers know this",
        body: [
          "No astronomer watches one star's whole life. Instead, telescopes observe millions of stars at different stages. Star clusters are especially useful. Their stars share age and distance. Models then connect the stages into one life cycle.",
          "This is established astrophysics with active research at the edges. Exact mass boundaries are refined over time. The broad sequence is secure. It rests on physics tested in laboratories and telescopes alike.",
        ],
      },
    ],
    references: [
      { label: "CK-12 Foundation: Life Cycles of Stars", url: "https://www.ck12.org/book/ck-12-earth-science-concepts/r4/section/15.4/" },
      { label: "The Life Cycle of a Star", url: "https://www.celestialexplorer.org/guides/life-cycle-of-a-star" },
    ],
    evidence: "Established astrophysics. Stages, mass thresholds and lifetimes are standard textbook values checked against educational sources on 31 December 2026. Lifetimes are approximations.",
    limitations: "Simplified life cycle. Binary stars, rotation and metallicity can change outcomes. Exact remnant boundaries remain research topics.",
    faqs: [
      { q: "What is the life cycle of a star?", a: "Stars form from collapsing gas, fuse hydrogen on the main sequence, become giants, then end as white dwarfs, neutron stars or black holes." },
      { q: "What decides how a star dies?", a: "Birth mass decides most of it. Low-mass stars end gently. Massive stars explode as supernovae." },
      { q: "How long will the Sun live?", a: "About 10 billion years on the main sequence in total. It is roughly halfway through that stage." },
      { q: "What is a white dwarf?", a: "It is the dense exposed core of a Sun-like star, about Earth-sized, slowly cooling over immense time." },
      { q: "What causes a supernova?", a: "In massive stars, an iron core collapses under gravity. The rebounding outer layers explode." },
      { q: "Are we made of stardust?", a: "Many elements in our bodies were forged in stars and scattered by stellar winds and supernovae. That claim is literal." },
    ],
    keywords: ["life cycle of a star", "how stars are born and die", "main sequence red giant white dwarf", "supernova neutron star"],
  },
  {
    slug: "scientific-method-explained",
    path: "/education/learning-paths/study-guides/scientific-method-explained/",
    title: "The Scientific Method Explained: Hypothesis to Evidence",
    dek: "The scientific method tests ideas against evidence. This global study guide covers hypotheses, variables, controls, replication and peer review.",
    category: "Education",
    subcategory: "Study Guides",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2026-12-31",
    takeaways: [
      "A hypothesis must be testable and able to be wrong.",
      "Fair tests change one variable and control the rest.",
      "Replication by independent teams builds trust.",
      "A theory is a well-tested explanation, not a guess.",
    ],
    sections: [
      {
        heading: "Quick answer: test ideas, do not just argue them",
        body: [
          "The scientific method is a cycle for testing explanations. Observe something. Ask a precise question. Propose a testable hypothesis. Predict what should happen. Test the prediction with evidence. Revise the idea based on results.",
          "This study guide serves students in every country. School curricula name steps slightly differently. The logic is shared worldwide. Examples use metric units first. Imperial equivalents appear where useful.",
        ],
        table: {
          caption: "Scientific method steps at a glance",
          headers: ["Step", "Question it answers", "Output"],
          rows: [
            ["Observe", "What is happening?", "A recorded pattern"],
            ["Question", "Why might it happen?", "A precise research question"],
            ["Hypothesise", "What explanation could be tested?", "A falsifiable hypothesis"],
            ["Predict", "What should we see if it is right?", "A measurable prediction"],
            ["Test", "What does evidence show?", "Data from a fair test"],
            ["Revise", "Does the idea survive?", "Supported, revised or rejected idea"],
          ],
        },
      },
      {
        heading: "Hypotheses must be able to fail",
        body: [
          "A hypothesis is not a casual guess. It is a testable explanation. Good hypotheses state what result would count against them. Philosopher Karl Popper called this falsifiability. Unfalsifiable claims cannot be tested scientifically.",
          "Compare two statements. Plants grow better with care is vague. Seedlings given 16 hours of light will grow taller in 30 days is testable. Height can be measured in centimetres. Thirty days is about one month. Precision makes testing possible.",
        ],
      },
      {
        heading: "Variables and fair tests",
        body: [
          "The independent variable is what you change. The dependent variable is what you measure. Controlled variables stay the same. A control group receives no change. It provides the baseline for comparison.",
          "Change two things at once and results become ambiguous. You cannot tell which change mattered. Fair design prevents that confusion. Blinding also helps where expectations could bias results. Double-blind designs hide group assignments from both sides.",
        ],
        table: {
          caption: "Variables in a seedling light experiment",
          headers: ["Variable type", "Example", "Why it matters"],
          rows: [
            ["Independent", "Hours of light per day", "The factor being tested"],
            ["Dependent", "Seedling height in centimetres", "The measured outcome"],
            ["Controlled", "Soil, water, temperature, seed type", "Kept equal for fairness"],
            ["Control group", "Seedlings with standard light", "Baseline for comparison"],
          ],
        },
      },
      {
        heading: "A worked example: repeats beat single results",
        body: [
          "Imagine an illustrative class experiment with 2 groups. Each group has 10 seedlings. Total seedlings equal 2 x 10 = 20. One tall seedling cannot dominate the conclusion. Averages across 10 plants are steadier. Repeats reduce the effect of random variation.",
          "Sample size still has limits. Twenty seedlings in one classroom do not settle global agriculture. Scope of conclusions must match scope of evidence. That restraint is part of good science.",
        ],
      },
      {
        heading: "Replication and peer review",
        body: [
          "Peer review checks methods before publication. Experts look for errors and weak logic. Replication is stronger still. Independent teams repeat the study. Findings that survive many replications earn trust.",
          "Failed replication is useful information. It can reveal hidden conditions or original errors. Science corrects itself through this process. Correction is a feature, not a scandal by itself.",
        ],
      },
      {
        heading: "Hypothesis, theory and law",
        body: [
          "Everyday language confuses these words. A hypothesis is a testable explanation. A theory is a well-tested explanation tying together much evidence. Evolution by natural selection is a theory in this strong sense. A law describes a consistent pattern, often mathematically.",
          "Correlation also needs care. Two things rising together does not prove one causes the other. A hidden third factor may drive both. Controlled tests and strong designs separate cause from coincidence.",
        ],
      },
    ],
    references: [
      { label: "Khan Academy: The Scientific Method", url: "https://rosetta.to/u/khanacademy/the-scientific-method" },
      { label: "The Scientific Method in Anatomy and Physiology", url: "https://anatomyfundamentals.online/learn/foundations/scientific-method-ap/" },
    ],
    evidence: "Established science education. Definitions of hypothesis, variables, controls and replication follow standard teaching sources checked on 31 December 2026.",
    limitations: "Simplified cycle. Real research loops, branches and uses observation where experiments are impossible, such as astronomy and geology.",
    faqs: [
      { q: "What are the steps of the scientific method?", a: "Observe, question, hypothesise, predict, test, analyse, revise and communicate. Real research repeats and reorders these steps." },
      { q: "What makes a good hypothesis?", a: "It is specific, testable and falsifiable. It predicts a measurable result that could prove it wrong." },
      { q: "What is a control group?", a: "It is the baseline group that does not receive the change being tested, so results can be compared fairly." },
      { q: "Why is replication important?", a: "Independent repetition shows whether a result is reliable or was a fluke, error or hidden-condition effect." },
      { q: "Is a scientific theory just a guess?", a: "No. A theory is a well-tested explanation supported by extensive evidence." },
      { q: "Does correlation prove causation?", a: "No. A hidden third factor may explain both patterns. Controlled evidence is needed for causal claims." },
    ],
    keywords: ["scientific method explained", "steps of the scientific method", "hypothesis variables control group", "replication peer review"],
  },
  {
    slug: "history-of-the-microscope",
    path: "/explore/reference/inventions/history-of-the-microscope/",
    title: "History of the Microscope: Janssen, Hooke and Leeuwenhoek",
    dek: "The microscope emerged in the Netherlands around 1590, then Hooke and Leeuwenhoek revealed cells and microbes. Credit for the first design is disputed.",
    category: "Explore",
    subcategory: "Inventions",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2026-12-31",
    takeaways: [
      "Compound microscopes appeared in the Netherlands around 1590.",
      "Robert Hooke coined the word cell in 1665.",
      "Leeuwenhoek first observed bacteria in the 1670s.",
      "Electron microscopes later broke the limits of light.",
    ],
    sections: [
      {
        heading: "Quick answer: no single inventor",
        body: [
          "No single person invented the microscope alone. Dutch spectacle makers built early compound microscopes around 1590. Robert Hooke popularised microscopy in England. Antonie van Leeuwenhoek, in Delft, Netherlands, saw microbes first. Later inventors corrected lenses and broke light's limits.",
          "Locality is central to this history. Middelburg and Delft in the Netherlands, and London in England, lead the early story. Dates before 1620 rest on later claims. Historians treat them carefully.",
        ],
        table: {
          caption: "Microscope milestones with places",
          headers: ["Date", "Milestone", "Place"],
          rows: [
            ["Around 1590", "Early compound microscope claimed", "Middelburg, Netherlands"],
            ["1625", "Word microscope coined", "Rome, Italy"],
            ["1665", "Hooke publishes Micrographia", "London, England"],
            ["1674", "Leeuwenhoek observes protozoa", "Delft, Netherlands"],
            ["1931", "First electron microscope", "Berlin, Germany"],
            ["1981", "Scanning tunnelling microscope", "Zurich, Switzerland"],
          ],
        },
      },
      {
        heading: "Dutch spectacle makers and a disputed claim",
        body: [
          "A compound microscope uses two lens systems. The objective forms an image. The eyepiece magnifies it further. Zacharias Janssen and his father Hans are often credited around 1590. Hans Lippershey is a rival claimant.",
          "The claim surfaced decades later, in 1655. Zacharias would have been very young in 1590. Historians therefore mark the attribution disputed. The technology clearly existed by the 1620s. Exact first credit remains unresolved.",
        ],
      },
      {
        heading: "Hooke, Micrographia and the word cell",
        body: [
          "Robert Hooke published Micrographia in London in 1665. Its engravings showed a flea, a fly's eye and cork. Cork contained rows of tiny empty boxes. Hooke called them cells, after small rooms. The word stuck for all biology.",
          "Hooke's instrument was compound, with multiple lenses. Images suffered colour fringes and blur. Even so, the book transformed public imagination. A hidden microscopic world clearly existed.",
        ],
      },
      {
        heading: "Leeuwenhoek and the first microbes",
        body: [
          "Antonie van Leeuwenhoek took the opposite approach. He used one tiny, superb lens. His best instruments resolved details around a micrometre. One micrometre is 0.001 millimetres. In 1674 he observed protozoa in water. In 1676 he described bacteria.",
          "A worked magnification example explains his advantage. Total magnification equals objective times eyepiece. A 10x objective with a 40x eyepiece gives 400x. Leeuwenhoek reached comparable power with one lens. Resolution, not magnification alone, revealed microbes.",
        ],
      },
      {
        heading: "Correcting lenses, then leaving light behind",
        body: [
          "Achromatic lenses reduced colour fringes in the 1700s. Joseph Jackson Lister improved objective design in 1830. Ernst Abbe set out resolution theory in 1873. Light microscopes then approached physical limits. Visible light cannot resolve the smallest structures.",
          "Ernst Ruska and Max Knoll built the first electron microscope in 1931. Electrons have far shorter wavelengths than visible light. Resolution leapt forward. Scanning tunnelling microscopes, from 1981, image surfaces atom by atom. Each step opened a smaller world.",
        ],
        table: {
          caption: "Microscope types compared",
          headers: ["Type", "Uses", "Typical strength"],
          rows: [
            ["Simple", "One lens", "Leeuwenhoek's microbes"],
            ["Compound light", "Objective plus eyepiece", "Cells and tissues"],
            ["Electron", "Beam of electrons", "Viruses and cell structures"],
            ["Scanning tunnelling", "Quantum tunnelling current", "Individual atoms on surfaces"],
          ],
        },
      },
      {
        heading: "Why this invention changed science",
        body: [
          "Microscopes made cell theory possible. They founded microbiology. They later enabled modern medicine, materials science and nanotechnology. Few instruments expanded human senses so far. The story also warns against lone-inventor myths. Tools evolve through many hands and places.",
        ],
      },
    ],
    references: [
      { label: "Timeline of Microscope Technology", url: "https://en.wikipedia.org/wiki/Timeline_of_microscope_technology" },
      { label: "History of Microscopes: Evolution and Timeline", url: "https://www.microscope.com/education-center/history-of-microscopes" },
    ],
    evidence: "Established history of science. Milestone dates follow the microscope technology timeline checked on 31 December 2026. The around-1590 attribution is labelled disputed.",
    limitations: "Early dates rely on later testimony. Magnification figures for surviving Leeuwenhoek lenses are estimates from measured instruments.",
    faqs: [
      { q: "Who invented the microscope?", a: "No single person. Dutch spectacle makers built early compound microscopes around 1590, with credit disputed between Janssen and Lippershey claims." },
      { q: "Who coined the word cell?", a: "Robert Hooke coined cell in Micrographia in 1665, describing box-like structures in cork." },
      { q: "Who first saw bacteria?", a: "Antonie van Leeuwenhoek described bacteria in 1676 using his single-lens microscopes in Delft, Netherlands." },
      { q: "What is a compound microscope?", a: "It uses an objective lens to form an image and an eyepiece to magnify that image further." },
      { q: "When was the electron microscope invented?", a: "Ernst Ruska and Max Knoll built the first electron microscope in 1931 in Berlin, Germany." },
      { q: "Why does resolution matter more than magnification?", a: "Magnifying a blurry image adds no detail. Resolution decides the smallest features that can be distinguished." },
    ],
    keywords: ["history of the microscope", "who invented the microscope", "Hooke Micrographia cell", "Leeuwenhoek bacteria"],
  },
  {
    slug: "why-we-sleep-sleep-stages",
    path: "/human-body/brain-neuroscience/sleep/why-we-sleep-sleep-stages/",
    title: "Why We Sleep: REM, Deep Sleep and the Night Cycle",
    dek: "Sleep cycles through light, deep and REM stages about every 90 minutes. This global guide explains each stage and what sleep does for the brain.",
    category: "Human Body",
    subcategory: "Sleep Science",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2026-12-31",
    takeaways: [
      "Sleep is active brain work, not a shutdown.",
      "One full cycle takes about 80 to 100 minutes.",
      "Deep sleep dominates early night, REM later night.",
      "Circadian rhythm and sleep pressure jointly time sleep.",
    ],
    sections: [
      {
        heading: "Quick answer: sleep is structured, not blank",
        body: [
          "Sleep moves through predictable stages all night. Non-REM sleep includes light and deep stages. REM sleep brings vivid dreams and an active brain. The U.S. National Institutes of Health describes cycles of about 80 to 100 minutes. Most people complete four to six cycles nightly.",
          "This guide is global sleep education. Times use minutes and hours. Seasons and daylight differ by hemisphere and latitude. Light exposure advice must fit local conditions. This article does not diagnose sleep disorders.",
        ],
        table: {
          caption: "Sleep stages at a glance",
          headers: ["Stage", "Brain pattern", "Main features"],
          rows: [
            ["N1, light", "Transition rhythms", "Drifting off, easily woken"],
            ["N2, light", "Sleep spindles", "Most of the night spent here"],
            ["N3, deep", "Slow delta waves", "Physical restoration, hard to wake"],
            ["REM", "Wake-like activity", "Vivid dreams, muscle paralysis"],
          ],
        },
      },
      {
        heading: "Non-REM sleep: light to deep",
        body: [
          "Stage N1 is the brief doorway into sleep. Muscles relax and awareness fades. Stage N2 follows, with bursts called sleep spindles. People spend most of the night in N2. Heart rate and temperature fall.",
          "Stage N3 is deep, slow-wave sleep. Brain waves become large and slow. Waking from N3 feels groggy and disoriented. Deep sleep concentrates in the first half of the night. It supports physical recovery and growth hormone release.",
        ],
      },
      {
        heading: "REM sleep: the dreaming brain",
        body: [
          "REM means rapid eye movement. First REM usually arrives about 90 minutes after falling asleep. Brain activity resembles wakefulness. Most vivid dreaming happens here. Dreaming can also occur in non-REM sleep.",
          "During REM, most voluntary muscles are paralysed. This atonia stops people acting out dreams. Breathing and heart rate become irregular. REM periods lengthen toward morning. That is why late sleep feels dream-rich.",
        ],
      },
      {
        heading: "A worked example: planning by cycles",
        body: [
          "Use illustrative arithmetic only. Five cycles at 90 minutes equal 450 minutes. That is 7.5 hours of sleep. Six cycles equal 540 minutes, or 9 hours. Real cycles vary between 70 and 120 minutes. Cycle maths cannot prescribe personal sleep needs.",
          "Age, health and individual differences matter. Adults generally need 7 or more hours nightly. Teenagers need more. Persistent sleep problems deserve qualified assessment locally.",
        ],
      },
      {
        heading: "Two clocks: circadian rhythm and sleep pressure",
        body: [
          "The circadian clock runs on roughly 24 hours. Light through the eyes sets it daily. Darkness triggers melatonin release from the pineal gland. Melatonin signals night, it does not force sleep alone.",
          "Sleep pressure builds while awake. Adenosine is one signal involved. Pressure falls during sleep. Jet lag shows both systems at work. The clock says one time, pressure says another. Recovery takes days, not minutes.",
        ],
        table: {
          caption: "Two sleep-regulating systems compared",
          headers: ["System", "Driven by", "Effect"],
          rows: [
            ["Circadian rhythm", "Light and dark cycle", "Times alertness and melatonin"],
            ["Sleep homeostasis", "Hours spent awake", "Builds sleep pressure"],
            ["Interaction", "Both systems together", "Sets sleep timing and depth"],
          ],
        },
      },
      {
        heading: "What sleep does, and what remains unknown",
        body: [
          "Sleep supports learning and memory consolidation. It supports immune function and hormone regulation. Brain waste clearance increases during sleep in animal studies. Human evidence is growing but incomplete. Scientists still debate exact mechanisms.",
          "Established facts are the stages and cycles. Emerging research covers clearance and memory details. No single theory explains all sleep functions. Honest uncertainty belongs in any sleep article.",
        ],
      },
    ],
    references: [
      { label: "National Institutes of Health: Healthy Sleep", url: "https://health.nih.gov/node/8405" },
      { label: "Sleep and the Brain", url: "https://thehumanbrain.ca/study/sleep" },
    ],
    evidence: "Established sleep physiology for stages and cycles, following NIH material checked on 31 December 2026. Clearance mechanisms are labelled emerging research.",
    limitations: "Education only, not medical advice. Sleep needs vary. Snoring, apnoea or persistent insomnia need qualified local assessment.",
    faqs: [
      { q: "Why do we sleep?", a: "Sleep supports memory, immune function, hormone regulation and brain maintenance. Exact mechanisms remain under active research." },
      { q: "What are the stages of sleep?", a: "Non-REM stages N1, N2 and deep N3, plus REM sleep. They repeat in cycles through the night." },
      { q: "How long is one sleep cycle?", a: "About 80 to 100 minutes on average, with real variation between people and across the night." },
      { q: "When does REM sleep happen?", a: "First REM usually begins about 90 minutes after falling asleep, and REM periods lengthen toward morning." },
      { q: "What is deep sleep good for?", a: "Deep N3 sleep supports physical restoration and growth hormone release, concentrated early in the night." },
      { q: "What controls sleep timing?", a: "Circadian rhythm, set by light, and sleep pressure, which builds during waking hours, act together." },
    ],
    keywords: ["why we sleep", "sleep stages REM NREM", "deep sleep benefits", "circadian rhythm sleep cycle"],
  },
  {
    slug: "discovery-of-penicillin",
    path: "/discoveries/discoveries-by-field/biology-discoveries/discovery-of-penicillin/",
    title: "Discovery of Penicillin: Fleming, Florey and Chain",
    dek: "Penicillin was observed in London in 1928 and turned into a medicine at Oxford from 1939. Fleming, Florey and Chain shared the 1945 Nobel Prize.",
    category: "Discoveries",
    subcategory: "Biology Discoveries",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2026-12-31",
    takeaways: [
      "Alexander Fleming observed the mould effect in London in 1928.",
      "Oxford researchers turned penicillin into a usable drug from 1939.",
      "Norman Heatley's practical chemistry was essential.",
      "Fleming warned about antibiotic resistance in 1945.",
    ],
    sections: [
      {
        heading: "Quick answer: observation, then teamwork",
        body: [
          "Penicillin's discovery had two distinct acts. Alexander Fleming observed antibacterial mould in London, England, in 1928. A University of Oxford team then made it a medicine from 1939. Neither act alone changed medicine. Together they launched the antibiotic era.",
          "Locality matters throughout. Observation happened in London. Development happened in Oxford. Mass production scaled in the United States during the Second World War. Credit belongs across all three places.",
        ],
        table: {
          caption: "Penicillin timeline with places",
          headers: ["Year", "Event", "Place"],
          rows: [
            ["1928", "Fleming observes mould killing bacteria", "London, England"],
            ["1929", "Fleming publishes findings", "London, England"],
            ["1939", "Oxford team begins systematic work", "Oxford, England"],
            ["1940", "Mouse experiments show protection", "Oxford, England"],
            ["1945", "Nobel Prize to Fleming, Florey, Chain", "Stockholm, Sweden"],
          ],
        },
      },
      {
        heading: "Fleming's contaminated plate, 1928",
        body: [
          "Fleming worked at St Mary's Hospital in London. Returning from holiday in September 1928, he examined culture plates. One plate grew blue-green Penicillium mould. Staphylococcus bacteria near the mould had died. Bacteria farther away grew normally.",
          "He cultured the mould and tested its broth. It killed several bacterial species. In 1929 he named the active substance penicillin. The mould is now identified as Penicillium rubens. Fleming could not purify enough for treatment.",
        ],
      },
      {
        heading: "Oxford turns observation into medicine",
        body: [
          "Howard Florey led the Sir William Dunn School of Pathology at Oxford. Ernst Chain and Norman Heatley joined the effort from 1939. Chain and Edward Abraham concentrated the drug. Heatley devised reverse extraction to move penicillin between solvents. Practical chemistry saved the project repeatedly.",
          "In May 1940, treated mice survived streptococcal infection. Untreated mice died. Human trials followed. Early patients improved, but supply ran out. Production, not proof, became the bottleneck.",
        ],
      },
      {
        heading: "A worked timeline: 17 years to Nobel",
        body: [
          "From observation in 1928 to Nobel Prize in 1945 is 17 years. From Oxford restart in 1939 to prize is 6 years. The gap shows a common pattern. Discovery is rarely the hardest step. Purification, trials and manufacturing decide impact.",
          "Wartime demand accelerated production in the United States. Fermentation methods improved yields enormously. Penicillin reached soldiers and then civilians widely after 1945. Dorothy Hodgkin later determined its structure, earning the 1964 Chemistry Nobel Prize.",
        ],
      },
      {
        heading: "Credit and the resistance warning",
        body: [
          "Fleming, Florey and Chain shared the 1945 Nobel Prize. Heatley received no Nobel Prize. Oxford later gave him an honorary doctorate in 1990. Historians now stress shared credit. Alert observation met organised teamwork.",
          "In his 1945 Nobel lecture, Fleming warned about resistance. Careless or insufficient use could breed resistant microbes. That warning proved prescient. Antibiotic resistance is now a global health threat. Stewardship rules differ by country and must be followed locally.",
        ],
        table: {
          caption: "Who contributed what to penicillin",
          headers: ["Person", "Contribution", "Place"],
          rows: [
            ["Alexander Fleming", "Observed and named penicillin", "London"],
            ["Howard Florey", "Led Oxford development team", "Oxford"],
            ["Ernst Chain", "Biochemistry and concentration", "Oxford"],
            ["Norman Heatley", "Extraction and production methods", "Oxford"],
            ["Dorothy Hodgkin", "Determined chemical structure", "Oxford"],
          ],
        },
      },
      {
        heading: "What penicillin did and did not do",
        body: [
          "Penicillin transformed treatment of many bacterial infections. It does nothing against viruses. It does not treat every bacterium. Resistance limits some uses today. Newer antibiotics followed, each with limits.",
          "This history is established and documented. Dates follow standard historical records checked on 31 December 2026. Antibiotic use decisions belong with qualified clinicians in the reader's country.",
        ],
      },
    ],
    references: [
      { label: "Discovery of Penicillin", url: "https://en.wikipedia.org/wiki/Discovery_of_penicillin" },
      { label: "History of Penicillin", url: "https://en.wikipedia.org/wiki/History_of_penicillin" },
    ],
    evidence: "Established medical history. Dates, places and roles follow documented historical records checked on 31 December 2026. The exact September 1928 day is traditionally quoted, not notebook-proven.",
    limitations: "History and education only. No antibiotic advice is given. Resistance patterns and prescribing rules vary by country.",
    faqs: [
      { q: "Who discovered penicillin?", a: "Alexander Fleming observed its antibacterial effect in London in 1928. Howard Florey's Oxford team turned it into a medicine from 1939." },
      { q: "When was penicillin discovered?", a: "Fleming made the key observation in September 1928 and published in 1929." },
      { q: "Who won the Nobel Prize for penicillin?", a: "Alexander Fleming, Howard Florey and Ernst Chain shared the 1945 Nobel Prize in Physiology or Medicine." },
      { q: "What did Norman Heatley do?", a: "Heatley devised extraction methods and production techniques that kept the Oxford penicillin work going." },
      { q: "Does penicillin work on viruses?", a: "No. Penicillin acts on susceptible bacteria. It has no effect on viral infections." },
      { q: "Did Fleming predict antibiotic resistance?", a: "Yes. In his 1945 Nobel lecture he warned that careless use could breed resistant microbes." },
    ],
    keywords: ["discovery of penicillin", "Fleming Florey Chain 1928", "penicillin Oxford development", "antibiotic resistance warning"],
  },
];
