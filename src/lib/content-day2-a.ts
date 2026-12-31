import type { Article } from "./content-articles-1";

// Day 2 articles, 31 December 2026 (batch A: 5 articles).
// Spotlight extras today: Human Body and Discoveries (rotation after Day 1 DNA and Science).
export const articlesDay2A: Article[] = [
  {
    slug: "how-earthquakes-are-measured",
    path: "/science/earth-science/seismology/how-earthquakes-are-measured/",
    title: "How Earthquakes Are Measured: Magnitude vs Intensity",
    dek: "Magnitude measures an earthquake at its source. Intensity measures shaking at one place. This global guide uses metric units and United States examples.",
    category: "Science",
    subcategory: "Seismology",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2026-12-31",
    takeaways: [
      "One earthquake has one preferred magnitude, but many intensity values.",
      "Moment magnitude, written Mw, is now the standard for larger earthquakes.",
      "Each whole magnitude step means about 32 times more energy release.",
      "Depth, distance and local ground decide how strong shaking feels.",
    ],
    sections: [
      {
        heading: "Quick answer: two different measurements",
        body: [
          "Magnitude is the size of the earthquake at its source. Intensity is how strongly the ground shook at one location. The U.S. Geological Survey (USGS) states this difference clearly. One event has a single magnitude. The same event can cause weak shaking far away. It can cause severe shaking near the fault.",
          "This guide is global in scope. It uses kilometres first, with miles in brackets. United States scales are named where they apply. Other countries use related intensity scales. Their labels can differ, so never mix them without checking.",
        ],
        table: {
          caption: "Magnitude compared with intensity, checked against USGS guidance on 31 December 2026",
          headers: ["Measure", "What it describes", "How many values"],
          rows: [
            ["Magnitude", "Size of the earthquake at the source", "One preferred value"],
            ["Intensity", "Shaking and effects at one place", "Many values, place by place"],
            ["Depth", "How far below the surface rupture began", "One estimate, revised with data"],
          ],
        },
      },
      {
        heading: "How seismometers record an earthquake",
        body: [
          "A seismometer senses ground motion. A seismograph records that motion over time. Modern instruments are digital and very sensitive. They record waves from earthquakes across the planet. Scientists compare arrival times at many stations. Those times help locate the epicentre and depth.",
          "The epicentre is the point on the surface above the rupture start. The hypocentre is the underground starting point. Rupture can then spread along a fault. A large rupture may run for hundreds of kilometres. That is why one point cannot describe the whole event.",
        ],
      },
      {
        heading: "Richter scale and moment magnitude",
        body: [
          "Charles Richter introduced local magnitude in 1935. People still call every magnitude a Richter value. That habit is now misleading. USGS says Richter magnitude is mainly used for small local earthquakes. Larger events use moment magnitude, or Mw.",
          "Moment magnitude starts from seismic moment. USGS defines it as rigidity multiplied by fault area and slip. Rigidity is the strength of the rock. Area is how much fault surface moved. Slip is how far the fault moved. Bigger area or more slip means a bigger earthquake.",
        ],
        table: {
          caption: "Common magnitude scales and their limits",
          headers: ["Scale", "Based on", "Best use"],
          rows: [
            ["Local magnitude, ML", "Wave amplitude on local instruments", "Small, nearby earthquakes"],
            ["Moment magnitude, Mw", "Rigidity, rupture area and slip", "Moderate and large earthquakes"],
            ["Modified Mercalli, MMI", "Observed shaking and damage", "Intensity at a place, not size"],
          ],
        },
      },
      {
        heading: "A worked example: why one step is huge",
        body: [
          "Magnitude is logarithmic, not linear. Each whole step means ten times the measured wave amplitude. It also means about 32 times more energy release. So a magnitude 7 releases about 32 times the energy of a magnitude 6. A magnitude 8 releases about 32 x 32, or 1,024 times, the energy of a magnitude 6. These are energy comparisons, not damage predictions.",
          "Damage depends on much more than energy. A shallow magnitude 6 under a city can be deadly. A deep magnitude 7 far offshore may cause little damage. Buildings, soil, warning time and population all matter. Never rank danger by magnitude alone.",
        ],
      },
      {
        heading: "Intensity, ShakeMaps and local ground",
        body: [
          "In the United States, intensity uses the Modified Mercalli scale. It runs from I, not felt, to XII, extreme. USGS builds ShakeMaps after significant earthquakes. They combine instrument records with public reports. Soft sediment can amplify shaking. Hard rock often shakes less at the same distance.",
          "Locality matters here. A report from one town does not describe the next town. Distance from the rupture matters too. So does rupture direction. Energy can focus toward some places. That is why intensity maps look uneven.",
        ],
      },
      {
        heading: "Common mistakes when reading earthquake news",
        body: [
          "First reports are estimates. Magnitude and depth often change after review. A change from 6.8 to 6.6 is normal science. It is not usually a cover-up. Always check the reporting agency and update time.",
          "Also check units and place names carefully. A depth of 10 kilometres is about 6 miles. A depth of 300 kilometres is about 186 miles. Deep earthquakes usually cause less surface damage. Shallow ones deserve closer attention.",
        ],
      },
    ],
    references: [
      { label: "USGS: Earthquake Magnitude, Energy Release, and Shaking Intensity", url: "https://www.usgs.gov/programs/earthquake-hazards/earthquake-magnitude-energy-release-and-shaking-intensity" },
      { label: "Magnitude vs Intensity: How Earthquakes Are Measured", url: "https://seismowatch.com/learn/earthquake-magnitude-vs-intensity/" },
    ],
    evidence: "Established measurement science. Magnitude, intensity and seismic moment definitions follow USGS guidance checked on 31 December 2026. Energy ratios are standard logarithmic relationships.",
    limitations: "This article explains measurement only. It does not predict earthquakes. It does not assess risk for any building or place. Local hazard advice must come from local authorities.",
    faqs: [
      { q: "What is the difference between magnitude and intensity?", a: "Magnitude is the size of the earthquake at its source, with one preferred value. Intensity is the shaking at one place, so one earthquake has many intensity values." },
      { q: "Is the Richter scale still used?", a: "Yes, but mainly for small local earthquakes. USGS says moment magnitude is more accurate for other earthquakes, especially large ones." },
      { q: "How much bigger is magnitude 7 than magnitude 6?", a: "Wave amplitude is about ten times larger. Energy release is about 32 times larger. Damage does not rise by a fixed amount." },
      { q: "Why do magnitude numbers change after an earthquake?", a: "Early values use limited station data. Scientists revise them as more records arrive and rupture models improve." },
      { q: "Can a smaller earthquake cause more damage?", a: "Yes. A shallow earthquake under a populated area can damage more than a larger, deep or remote earthquake." },
      { q: "What does Mw mean?", a: "Mw means moment magnitude. It is calculated from rock rigidity, rupture area and fault slip." },
    ],
    keywords: ["how earthquakes are measured", "magnitude vs intensity", "moment magnitude", "Richter scale", "Modified Mercalli scale"],
  },
  {
    slug: "how-genetic-testing-works",
    path: "/dna-genetics/genetic-disorders/genetic-testing/how-genetic-testing-works/",
    title: "How Genetic Testing Works: Types, Steps and Limits",
    dek: "Genetic testing looks for changes in genes, chromosomes or proteins. This education guide explains the steps, result types and limits worldwide.",
    category: "DNA & Genetics",
    subcategory: "Genetic Testing",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2026-12-31",
    takeaways: [
      "Genetic tests can examine one variant, many genes, or a whole genome.",
      "A result is information, not a complete prediction of a life.",
      "Variants of uncertain significance are common and need expert review.",
      "Rules and services differ by country, so local guidance matters.",
    ],
    sections: [
      {
        heading: "Quick answer: what a genetic test actually does",
        body: [
          "A genetic test examines DNA, chromosomes or related proteins. MedlinePlus describes it as a medical test for changes in genes, chromosomes or proteins. The laboratory reads selected information from a sample. Specialists then interpret what the findings mean. Interpretation is as important as the reading itself.",
          "This is an education article for a global audience. It is not medical advice. It does not recommend any test. Availability, consent rules and privacy law differ by country. A qualified local professional can explain local options.",
        ],
        table: {
          caption: "Main scopes of genetic testing at a glance",
          headers: ["Scope", "What is examined", "Typical question"],
          rows: [
            ["Single variant", "One known DNA change", "Is this exact variant present?"],
            ["Gene panel", "A selected set of genes", "Could one of these genes explain this?"],
            ["Exome", "Protein-coding parts of genes", "Where is a rare cause hiding?"],
            ["Genome", "Nearly all DNA", "What changes exist across the genome?"],
            ["Chromosome test", "Number or structure of chromosomes", "Is a large section missing or extra?"],
          ],
        },
      },
      {
        heading: "Step by step: sample to report",
        body: [
          "Testing usually starts with a blood or saliva sample. The laboratory extracts DNA from cells in that sample. Machines then read the DNA sequence. Computers align the reads against a reference genome. Analysts list differences, called variants.",
          "Most variants are harmless human variation. Experts filter variants by frequency and predicted effect. They check scientific databases and published evidence. Then they classify the most relevant findings. A report explains the result and its limits.",
        ],
      },
      {
        heading: "Types of test by purpose",
        body: [
          "Diagnostic testing looks for a cause of existing symptoms. Predictive testing looks for risk before symptoms appear. Carrier testing checks variants that could pass to children. Newborn screening looks for conditions where early treatment helps. Each purpose has different consent and counselling needs.",
          "Direct-to-consumer tests are sold without a clinician ordering them. Quality and interpretation vary widely. Ancestry estimates are not medical diagnoses. Health claims from such tests need careful checking. Confirm important findings in a clinical laboratory.",
        ],
      },
      {
        heading: "A worked example: scope changes the answer",
        body: [
          "Imagine an illustrative test that checks 10 known variants. It finds none of them. That result rules out only those 10 variants. It does not rule out every genetic cause. A panel checking 100 genes searches more widely. It also finds more uncertain variants. Wider is not always clearer. The right scope depends on the question.",
        ],
      },
      {
        heading: "What results can and cannot prove",
        body: [
          "A pathogenic variant can confirm a genetic cause. It rarely predicts exact severity or timing. Other genes, environment and chance also matter. A negative result lowers some possibilities. It does not prove that genetics plays no role.",
          "A variant of uncertain significance, or VUS, is unresolved. Evidence is not yet strong enough to classify it. Classifications can change as research grows. Families should not make major decisions from a VUS alone. Specialist review is essential.",
        ],
      },
      {
        heading: "Privacy, family and locality",
        body: [
          "Genetic information can affect relatives too. One person's result may reveal family risk. Consent should cover storage and data sharing. Ask who can access the data. Ask how long samples are kept.",
          "Locality matters. The United States, United Kingdom, Canada and Australia have different rules. Insurance and employment protections also differ. Never assume one country's law applies elsewhere. Check local official guidance before testing.",
        ],
      },
    ],
    references: [
      { label: "MedlinePlus: Genetic Testing handbook", url: "https://medlineplus.gov/download/genetics/understanding/testing.pdf" },
      { label: "National Human Genome Research Institute: Frequently Asked Questions About Genetic Testing", url: "https://www.genome.gov/FAQ/Genetic-Testing" },
    ],
    evidence: "Established clinical genetics education. Definitions and test categories follow MedlinePlus and NHGRI material checked on 31 December 2026.",
    limitations: "Education only, not medical advice, diagnosis or a test recommendation. No genetic data is collected here. Personal decisions need a qualified genetics professional in the reader's country.",
    faqs: [
      { q: "How does genetic testing work?", a: "A laboratory extracts DNA from a sample, reads selected regions, compares them with a reference, and specialists interpret the variants found." },
      { q: "What sample is used for genetic testing?", a: "Blood and saliva are common samples. The right sample depends on the test and laboratory." },
      { q: "What is a variant of uncertain significance?", a: "It is a DNA change whose health effect is not yet known. It should not be treated as a diagnosis." },
      { q: "Does a negative genetic test rule out genetic disease?", a: "No. It rules out only what that test examined and could detect. Other genetic causes may remain." },
      { q: "Is genetic testing the same as ancestry testing?", a: "No. Ancestry testing estimates geographic origins. Clinical genetic testing examines specific health-related variants with medical interpretation." },
      { q: "Why does country matter for genetic testing?", a: "Consent, privacy, insurance protection and service access differ by country. Local rules must be checked locally." },
    ],
    keywords: ["how genetic testing works", "types of genetic tests", "variant of uncertain significance", "genetic testing limitations"],
  },
  {
    slug: "how-the-heart-pumps-blood",
    path: "/human-body/anatomy/cardiovascular-system/how-the-heart-pumps-blood/",
    title: "How the Heart Pumps Blood: Chambers, Valves and Cycle",
    dek: "The heart is a four-chamber pump with one-way valves. This global guide traces blood through both circuits, with metric and imperial units.",
    category: "Human Body",
    subcategory: "Cardiovascular System",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2026-12-31",
    takeaways: [
      "The right side sends oxygen-poor blood to the lungs.",
      "The left side sends oxygen-rich blood to the body.",
      "Four valves keep blood moving in one direction.",
      "Systole squeezes, diastole relaxes and refills.",
    ],
    sections: [
      {
        heading: "Quick answer: two pumps in one organ",
        body: [
          "The heart contains two pumps side by side. The right pump sends blood to the lungs. The left pump sends blood to the rest of the body. A wall called the septum separates the sides. This design keeps the two blood streams apart.",
          "This guide serves readers in every country. Volumes use millilitres and litres first. Fluid ounces appear where helpful. Anatomy is the same worldwide. Medical advice is not given here.",
        ],
        table: {
          caption: "The four chambers and their jobs",
          headers: ["Chamber", "Receives blood from", "Sends blood to"],
          rows: [
            ["Right atrium", "Body, through venae cavae", "Right ventricle"],
            ["Right ventricle", "Right atrium", "Lungs, through pulmonary artery"],
            ["Left atrium", "Lungs, through pulmonary veins", "Left ventricle"],
            ["Left ventricle", "Left atrium", "Body, through aorta"],
          ],
        },
      },
      {
        heading: "Follow one drop of blood",
        body: [
          "Oxygen-poor blood returns from the body to the right atrium. It passes through the tricuspid valve into the right ventricle. The ventricle squeezes. Blood moves through the pulmonary valve into the pulmonary artery. That artery carries blood to the lungs.",
          "In the lungs, blood releases carbon dioxide. It picks up oxygen. Oxygen-rich blood returns through pulmonary veins to the left atrium. It passes through the mitral valve into the left ventricle. The left ventricle then pumps it through the aortic valve into the aorta.",
        ],
      },
      {
        heading: "Valves: one-way doors driven by pressure",
        body: [
          "Valves do not have their own motors. Pressure differences open and close them. When ventricular pressure rises, inlet valves close. Outlet valves then open. When pressure falls, outlet valves close. This prevents backflow.",
          "The American Heart Association lists four valves. They are tricuspid, pulmonary, mitral and aortic. Their closing helps produce heart sounds. A leaking or narrowed valve changes flow. Only clinical assessment can judge a person's valves.",
        ],
        table: {
          caption: "Heart valves and the flow they guard",
          headers: ["Valve", "Between", "Prevents backflow into"],
          rows: [
            ["Tricuspid", "Right atrium and right ventricle", "Right atrium"],
            ["Pulmonary", "Right ventricle and pulmonary artery", "Right ventricle"],
            ["Mitral", "Left atrium and left ventricle", "Left atrium"],
            ["Aortic", "Left ventricle and aorta", "Left ventricle"],
          ],
        },
      },
      {
        heading: "Systole, diastole and the electrical signal",
        body: [
          "Systole is the squeeze phase. Diastole is relaxation and filling. A natural pacemaker, the sinoatrial node, starts each beat. Electrical signals spread through the atria first. They then reach the ventricles after a short delay. That delay lets the atria top up the ventricles.",
          "The left ventricle has the thickest wall. It pumps against higher pressure than the right side. It must supply the whole body. The right ventricle supplies only the nearby lungs. Structure matches workload.",
        ],
      },
      {
        heading: "A worked example: cardiac output",
        body: [
          "Cardiac output equals heart rate multiplied by stroke volume. Stroke volume is blood ejected per beat. Use illustrative resting numbers only. At 70 beats per minute and 70 millilitres per beat, output is 70 x 70 = 4,900 millilitres per minute. That is 4.9 litres, about 1.3 US gallons, each minute.",
          "Real values vary with body size, fitness and activity. Exercise raises both rate and stroke volume. These illustrative numbers are not a health target. They simply show the arithmetic.",
        ],
      },
      {
        heading: "Why two circuits matter",
        body: [
          "The pulmonary circuit is short and lower pressure. The systemic circuit is long and higher pressure. Separating them protects delicate lung vessels. It also delivers oxygen efficiently. Fish manage with one circuit. Mammals and birds evolved complete separation.",
          "This is established anatomy, checked against American Heart Association material on 31 December 2026. It explains normal structure only. Symptoms need qualified medical assessment in the reader's locality.",
        ],
      },
    ],
    references: [
      { label: "American Heart Association: How the Healthy Heart Works", url: "https://www.heart.org/en/health-topics/congenital-heart-defects/about-congenital-heart-defects/how-the-healthy-heart-works" },
      { label: "Georgia Tech: The Mammalian Cardiac Cycle", url: "https://organismalbio.biosci.gatech.edu/nutrition-transport-and-homeostasis/the-mammalian-cardiac-cycle/" },
    ],
    evidence: "Established human anatomy and physiology. Chamber, valve and circuit descriptions follow American Heart Association guidance checked on 31 December 2026.",
    limitations: "Education only. This article does not diagnose heart conditions or interpret symptoms, scans or heart-rate readings for any person.",
    faqs: [
      { q: "How does the heart pump blood?", a: "Atria receive blood, ventricles squeeze it onward, and four pressure-driven valves keep flow one-way through the lung and body circuits." },
      { q: "Which side of the heart pumps to the lungs?", a: "The right side pumps oxygen-poor blood to the lungs through the pulmonary artery." },
      { q: "Why is the left ventricle wall thicker?", a: "It pumps blood through the whole body against higher pressure, so its muscle wall is thicker." },
      { q: "What is the difference between systole and diastole?", a: "Systole is contraction and ejection. Diastole is relaxation and filling." },
      { q: "What starts each heartbeat?", a: "The sinoatrial node, a natural pacemaker in the right atrium, starts the electrical signal." },
      { q: "How much blood does the heart pump per minute?", a: "It varies. Illustrative resting arithmetic, 70 beats times 70 millilitres, gives 4.9 litres per minute." },
    ],
    keywords: ["how the heart pumps blood", "heart chambers and valves", "cardiac cycle", "pulmonary and systemic circulation"],
  },
  {
    slug: "how-insulin-was-discovered",
    path: "/discoveries/discoveries-by-field/biology-discoveries/how-insulin-was-discovered/",
    title: "How Insulin Was Discovered in Toronto, 1921 to 1922",
    dek: "Insulin was isolated in Toronto, Canada, in 1921 and first used in a patient in 1922. Four researchers shared the work and the credit dispute.",
    category: "Discoveries",
    subcategory: "Biology Discoveries",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2026-12-31",
    takeaways: [
      "The key work happened at the University of Toronto, Canada.",
      "Banting, Best, Collip and Macleod each played a distinct role.",
      "A patient first received insulin in January 1922.",
      "Banting and Macleod received the 1923 Nobel Prize.",
    ],
    sections: [
      {
        heading: "Quick answer: a Toronto team effort",
        body: [
          "Insulin was discovered through work in Toronto, Canada, in 1921. Frederick Banting proposed the approach. Charles Best assisted with the dog experiments. John Macleod provided laboratory space and supervision. James Collip purified the extract for human use.",
          "Locality matters in this story. The laboratory was Canadian. Early manufacturing involved Canada and the United States. Credit arguments followed for decades. This article separates each person's verified role.",
        ],
        table: {
          caption: "Insulin discovery timeline, Toronto, Canada",
          headers: ["Date", "Event", "Place"],
          rows: [
            ["October 1920", "Banting records his research idea", "London, Ontario, Canada"],
            ["May 1921", "Experiments begin with Best", "University of Toronto"],
            ["December 1921", "Collip joins to purify extract", "University of Toronto"],
            ["January 1922", "First patient receives insulin", "Toronto, Canada"],
            ["1923", "Nobel Prize to Banting and Macleod", "Stockholm, Sweden"],
          ],
        },
      },
      {
        heading: "The problem: a missing pancreatic secretion",
        body: [
          "By 1920, scientists knew the pancreas mattered in diabetes. Removing the pancreas in dogs caused diabetic symptoms. Researchers suspected an internal secretion from the islets. Nobody had isolated it in usable form. Digestive juices seemed to destroy it during extraction.",
          "Banting suggested tying off pancreatic ducts. The digestive tissue would shrink. The islets might survive. Extract from the remaining tissue might then work. It was a testable idea, not a guaranteed solution.",
        ],
      },
      {
        heading: "Dog experiments in the summer of 1921",
        body: [
          "Macleod gave Banting laboratory space in Toronto. Best, a young research student, assisted him. They prepared pancreatic extracts from dogs. Injected into diabetic dogs, extracts lowered blood glucose. Results were promising but variable.",
          "The team later used cattle pancreases. That offered a more practical supply. Still, crude extract was not safe enough for people. Purification became the decisive next step.",
        ],
      },
      {
        heading: "Purification and the first patient",
        body: [
          "Biochemist James Collip joined in December 1921. He developed a purer, more concentrated extract. Diabetes UK records that Leonard Thompson, aged 14, first received insulin in January 1922. His condition improved with the purified preparation. A fatal disease had become treatable.",
          "A worked timeline shows the speed. Idea in October 1920, experiments in May 1921, patient treatment in January 1922. That is about 15 months from notebook idea to human use. Speed explains the rapid Nobel Prize in 1923.",
        ],
      },
      {
        heading: "Credit, patents and the Nobel dispute",
        body: [
          "The 1923 Nobel Prize went to Banting and Macleod. Banting shared his prize money with Best. Macleod shared his with Collip. Historians still debate exact credit shares. The Canadian Encyclopedia calls it one of the most controversial breakthroughs in medical history.",
          "Patents were assigned to the University of Toronto. Licensing enabled wider manufacture. That decision shaped access, though access remains unequal worldwide today. Discovery alone never guarantees availability.",
        ],
      },
      {
        heading: "What the discovery did and did not prove",
        body: [
          "The work proved a pancreatic extract could control diabetic symptoms. It did not explain every cause of diabetes. It did not cure the underlying disease. Modern insulin production later moved to recombinant DNA methods. That is a separate, later technology story.",
          "This history is established and well documented. Dates above follow Diabetes UK and The Canadian Encyclopedia, checked on 31 December 2026. Treatment decisions belong with qualified clinicians.",
        ],
      },
    ],
    references: [
      { label: "Diabetes UK: Who discovered insulin?", url: "https://www.diabetes.org.uk/our-research/about-our-research/our-impact/discovery-of-insulin" },
      { label: "The Canadian Encyclopedia: The Discovery of Insulin", url: "https://thecanadianencyclopedia.ca/en/article/the-discovery-of-insulin" },
      { label: "Endocrine Reviews: Insulin, a 100-Year-Old Discovery", url: "https://academic.oup.com/edrv/article/42/5/503/6323380" },
    ],
    evidence: "Established medical history with dated primary milestones. Roles and dates follow Diabetes UK, The Canadian Encyclopedia and a peer-reviewed centenary review, checked on 31 December 2026.",
    limitations: "History and education only. This article gives no diabetes treatment advice and does not assess any insulin product or regimen.",
    faqs: [
      { q: "Who discovered insulin?", a: "Frederick Banting, Charles Best, James Collip and John Macleod all contributed at the University of Toronto in 1921 to 1922." },
      { q: "Where was insulin discovered?", a: "At the University of Toronto in Toronto, Canada." },
      { q: "When was insulin first used in a patient?", a: "In January 1922, when 14-year-old Leonard Thompson received insulin in Toronto." },
      { q: "Who won the Nobel Prize for insulin?", a: "Frederick Banting and John Macleod shared the 1923 Nobel Prize in Physiology or Medicine." },
      { q: "What did James Collip do?", a: "Collip purified and concentrated the pancreatic extract so it could be used more safely in people." },
      { q: "Did insulin cure diabetes?", a: "No. Insulin controls blood glucose and saves lives, but it does not cure the underlying condition." },
    ],
    keywords: ["how insulin was discovered", "insulin discovery Toronto 1921", "Banting Best Collip Macleod", "first insulin patient 1922"],
  },
  {
    slug: "how-machine-learning-works",
    path: "/technology/computing-ai/machine-learning/how-machine-learning-works/",
    title: "How Machine Learning Works: Data, Training and Testing",
    dek: "Machine learning finds patterns in examples instead of following only hand-written rules. This global guide explains training, testing and bias.",
    category: "Technology",
    subcategory: "Machine Learning",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2026-12-31",
    takeaways: [
      "A model learns adjustable numbers from training examples.",
      "Training, validation and test data must stay separate.",
      "Overfitting means memorising examples instead of learning patterns.",
      "Biased data produces biased models, however clever the maths.",
    ],
    sections: [
      {
        heading: "Quick answer: learning from examples",
        body: [
          "Machine learning is a part of artificial intelligence. Programmers do not write every rule by hand. Instead, a model adjusts internal numbers using examples. Those numbers are called parameters or weights. After training, the model predicts answers for new inputs.",
          "This guide is global and vendor neutral. Examples use plain units and counts. No product is recommended. Laws on automated decisions differ by country. Local rules must be checked for real deployments.",
        ],
        table: {
          caption: "Three main kinds of machine learning",
          headers: ["Kind", "Learns from", "Example task"],
          rows: [
            ["Supervised", "Examples with known answers", "Classify email as spam or not"],
            ["Unsupervised", "Examples without answers", "Group similar customers"],
            ["Reinforcement", "Rewards and penalties", "Learn a game strategy"],
          ],
        },
      },
      {
        heading: "Features, labels and models",
        body: [
          "Inputs are called features. In a house example, features could include floor area. Floor area might be 90 square metres, about 969 square feet. The answer to predict, such as price, is the label. A model is a mathematical function from features to prediction.",
          "A simple model might multiply area by a weight. It then adds a bias term. Learning means finding weights that reduce prediction error. Complex models use millions or billions of weights. The principle stays the same.",
        ],
      },
      {
        heading: "Training: guess, measure, adjust",
        body: [
          "Training starts with poor predictions. A loss function measures how wrong they are. Calculus finds which direction reduces the loss. This method is called gradient descent. The model adjusts its weights a little. It repeats this loop many times.",
          "More data can help, but quality matters more. Wrong labels teach wrong patterns. Missing groups create blind spots. Duplicate records can leak answers. Data preparation is usually the largest part of the work.",
        ],
      },
      {
        heading: "A worked example: splitting 1,000 examples",
        body: [
          "Suppose an illustrative dataset has 1,000 labelled examples. A common split uses 700 for training. Another 150 guide model choices as validation data. The final 150 form a test set. That is 700 + 150 + 150 = 1,000. Test data stays untouched until the end.",
          "Testing on training data proves almost nothing. The model has already seen those answers. Honest scores need unseen examples. This single rule prevents many inflated claims.",
        ],
        table: {
          caption: "Illustrative data split for 1,000 examples",
          headers: ["Split", "Examples", "Purpose"],
          rows: [
            ["Training", "700", "Adjust model weights"],
            ["Validation", "150", "Choose settings and compare models"],
            ["Test", "150", "Final honest score on unseen data"],
          ],
        },
      },
      {
        heading: "Overfitting, underfitting and bias",
        body: [
          "Overfitting means memorising training noise. Training scores look excellent. New data exposes the weakness. Fixes include more data, simpler models and regularisation. Early stopping also helps.",
          "Underfitting is the opposite failure. The model is too simple for the pattern. Bias is different again. If training data under-represents a group, predictions for that group suffer. Fairness checks must use local context and law.",
        ],
      },
      {
        heading: "What machine learning cannot prove",
        body: [
          "A model finds statistical patterns. Patterns are not automatically causes. A prediction can be accurate and still unfair. It can also fail when the world changes. Monitoring after deployment is essential.",
          "Ask three questions of any machine learning claim. What data trained it? What unseen data tested it? Who could be harmed by errors? Clear answers separate evidence from hype.",
        ],
      },
    ],
    references: [
      { label: "Machine Learning Explained Simply, With a First Python Model", url: "https://lattey.org/guides/machine-learning-explained" },
      { label: "Overfitting and Regularisation", url: "https://www.explain-ai.org/overfitting-regularization" },
    ],
    evidence: "Established computer science concepts. Training loops, data splits and overfitting definitions follow standard educational sources checked on 31 December 2026.",
    limitations: "Conceptual education only. No product, vendor or deployment is endorsed. Legal duties for automated decisions vary by country and sector.",
    faqs: [
      { q: "How does machine learning work?", a: "A model adjusts internal weights using training examples, reducing prediction error, then applies the learned pattern to new inputs." },
      { q: "What is the difference between AI and machine learning?", a: "Machine learning is one part of AI. AI is the wider field of systems performing tasks linked to intelligence." },
      { q: "What is overfitting?", a: "Overfitting is memorising training examples, including noise, so performance drops on new data." },
      { q: "Why split data into training and test sets?", a: "The test set gives an honest score on examples the model never saw during training." },
      { q: "Does more data always improve a model?", a: "No. Biased, mislabelled or leaked data can make a model worse or misleading." },
      { q: "Can machine learning prove cause and effect?", a: "Not by itself. It finds patterns. Causal claims need suitable study design and evidence." },
    ],
    keywords: ["how machine learning works", "machine learning training data", "overfitting explained", "supervised unsupervised reinforcement learning"],
  },
];
