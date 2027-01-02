import type { Article } from "./content-articles-1";

// Day 4 completion articles, 2 January 2027. The morning batch of 10 covered
// only 5 of the 8 sections, so these 3 complete the daily rotation:
// Discoveries, Education and Explore.
export const articlesDay4C: Article[] = [
{
  "slug": "discovery-of-oxygen",
  "path": "/discoveries/discoveries-by-field/chemistry-discoveries/discovery-of-oxygen/",
  "title": "Discovery of Oxygen: Scheele, Priestley and Lavoisier",
  "dek": "Three men, three countries, one gas. Scheele made oxygen first, Priestley published first, and Lavoisier explained it and gave it its name.",
  "category": "Discoveries",
  "subcategory": "Chemistry",
  "difficulty": "Beginner",
  "minutes": 8,
  "updated": "2027-01-02",
  "takeaways": [
    "Carl Wilhelm Scheele in Sweden made oxygen by about 1772 but published in 1777.",
    "Joseph Priestley in England made it on 1 August 1774 and published in 1775.",
    "Antoine Lavoisier in France explained combustion correctly and named the gas oxygen in 1777.",
    "The discovery killed the phlogiston theory and started modern chemistry."
  ],
  "sections": [
    {
      "heading": "Quick answer: who discovered oxygen?",
      "body": [
        "No single person discovered oxygen. The Swedish pharmacist Carl Wilhelm Scheele produced the gas first, by about 1772, and called it fire air. The English experimenter Joseph Priestley produced it independently on 1 August 1774 and published first, in 1775. The French chemist Antoine Lavoisier then proved what the gas does in burning and breathing, and named it oxygen in 1777.",
        "This is a global history of science article. Places are labelled by country, because Sweden, England and France each hold part of the story. Dates below were checked against Science History Institute biographies on 2 January 2027."
      ],
      "table": {
        "caption": "The three claims at a glance, checked 2 January 2027",
        "headers": ["Person", "Country", "Made the gas", "Published", "Contribution"],
        "rows": [
          ["Carl Wilhelm Scheele", "Sweden", "By about 1772", "1777", "First production, called it fire air"],
          ["Joseph Priestley", "England", "1 August 1774", "1775", "First publication, called it dephlogisticated air"],
          ["Antoine Lavoisier", "France", "Repeated the work from 1774", "1777", "Correct explanation, named it oxygen"]
        ]
      }
    },
    {
      "heading": "The wrong theory everyone started with: phlogiston",
      "body": [
        "In the 1700s most chemists believed in phlogiston. Burning was thought to release this invisible substance into the air. Air that had absorbed too much phlogiston could no longer support a flame. The theory explained some observations, but it struggled with one stubborn fact.",
        "When metals rust or burn into a powdery calx, they gain weight. If burning released something, the metal should get lighter. Defenders sometimes claimed phlogiston had negative weight. That patch was a warning sign. A theory that needs impossible properties is usually wrong."
      ]
    },
    {
      "heading": "Scheele in Sweden: first to make it, last to publish",
      "body": [
        "Scheele worked as a pharmacist in Sweden with modest equipment. By about 1772 he had heated several substances, including mercuric oxide and nitrates, and collected a gas that made candles burn brightly. He called it fire air, because fire seemed to need it.",
        "His book, Chemical Treatise on Air and Fire, was delayed at the printer. It finally appeared in 1777, years after he had done the work. On 30 September 1774 he also wrote to Lavoisier in Paris describing how to make the gas. Lavoisier never acknowledged the letter. A copy survived among Scheele papers and surfaced much later."
      ]
    },
    {
      "heading": "Priestley in England: 1 August 1774",
      "body": [
        "Priestley was a minister, teacher and tireless experimenter in England. On 1 August 1774 he used a large burning lens to focus sunlight onto red mercuric oxide inside a glass vessel. A gas came off, and he collected it. A candle burned in it with a remarkably strong flame.",
        "He also placed a mouse in the gas. The mouse lived longer than mice kept in ordinary air, and Priestley later breathed the gas himself. He called it dephlogisticated air, meaning air emptied of phlogiston and hungry to absorb more. In October 1774 he visited Paris and told Lavoisier exactly what he had done. He published his findings in 1775, before anyone else."
      ]
    },
    {
      "heading": "Lavoisier in France: weigh everything",
      "body": [
        "Lavoisier trusted the balance. He heated tin in a sealed vessel and weighed the whole thing before and after. The total weight did not change. When he opened the vessel, air rushed in, and the tin had gained exactly the weight of the air that returned. Something in air joins the metal. Nothing leaves it.",
        "That single result reversed the phlogiston picture. Burning and rusting do not release a substance. They consume part of the air. In 1777 Lavoisier argued that air is a mixture of two gases: one that supports burning and breathing, and one that supports neither. He named the active gas oxygen, from Greek words for acid former, because he wrongly believed every acid contains it. Hydrochloric acid does not, as Humphry Davy later showed. The name stayed anyway."
      ],
      "table": {
        "caption": "Phlogiston theory versus oxygen theory",
        "headers": ["Observation", "Phlogiston says", "Oxygen theory says"],
        "rows": [
          ["Metal gains weight when burned", "Phlogiston leaves, so weight should fall", "Oxygen joins the metal, so weight rises"],
          ["Candle dies in a sealed jar", "Air is saturated with phlogiston", "Oxygen in the jar is used up"],
          ["Mouse survives longer in the new gas", "Gas is empty of phlogiston", "Gas is pure oxygen, richer than air"],
          ["Total weight in sealed vessel", "Hard to predict", "Unchanged, matter is conserved"]
        ]
      }
    },
    {
      "heading": "Worked example: the weight Priestley could have weighed",
      "body": [
        "The reaction Priestley used is simple. Two units of mercuric oxide split into two units of mercury metal and one molecule of oxygen gas. In symbols: 2HgO becomes 2Hg plus O2. The numbers show why weighing settles arguments.",
        "Mercuric oxide has a molar mass of about 216.6 grams per mole. Two moles weigh about 433.2 grams. The oxygen released weighs 32.0 grams. So the solid left behind should weigh about 401.2 grams, a loss of about 7.4 percent. That missing mass is the gas. Lavoisier style bookkeeping, applied to Priestley own experiment, leaves no room for phlogiston. These are standard molar masses, rounded for illustration."
      ]
    },
    {
      "heading": "Why priority disputes like this still matter",
      "body": [
        "Science usually rewards publication, not private notebooks. Scheele did the work first but told the world last, so textbooks long gave Priestley the credit. Lavoisier explained the gas but did not credit either man fairly. Each claim captures a different part of discovery: making, publishing and understanding.",
        "The lesson is practical. A result that stays in a drawer changes nothing. Clear, dated, public records protect both the science and the scientist. Modern preprint servers exist partly because of disputes exactly like this one."
      ]
    },
    {
      "heading": "What this discovery does not prove",
      "body": [
        "Oxygen explained burning, rusting and breathing in one framework. It did not explain everything. Lavoisier acid claim was wrong, and his list of elements was incomplete. Later chemists corrected him while keeping his method: measure mass, balance equations, publish numbers.",
        "Credit also remains genuinely shared. Historians still debate how much Lavoisier owed to Scheele letter and Priestley Paris visit. The honest summary is the table at the top of this article, not a single hero name."
      ]
    }
  ],
  "references": [
    { "label": "Science History Institute: Joseph Priestley", "url": "https://www.sciencehistory.org/education/scientific-biographies/joseph-priestley/" },
    { "label": "Science History Institute: Antoine-Laurent Lavoisier", "url": "https://www.sciencehistory.org/education/scientific-biographies/antoine-laurent-lavoisier/" }
  ],
  "evidence": "Historical record: dated publications 1775 and 1777, Scheele 1774 letter, and Lavoisier quantitative experiments, summarised by the Science History Institute and checked on 2 January 2027.",
  "limitations": "Education only. Priority details rest on surviving letters and publication dates, and historians still debate credit. Molar masses are rounded standard values.",
  "faqs": [
    { "q": "Who discovered oxygen first?", "a": "Carl Wilhelm Scheele in Sweden made oxygen by about 1772. His book was delayed until 1777, so Joseph Priestley, who published in 1775, usually received the credit." },
    { "q": "When did Priestley discover oxygen?", "a": "On 1 August 1774, in England. He focused sunlight with a burning lens onto mercuric oxide and collected the gas that came off." },
    { "q": "Why is it called oxygen?", "a": "Lavoisier named it in 1777 from Greek words meaning acid former. He believed all acids contain oxygen. That belief was wrong, but the name stayed." },
    { "q": "What was phlogiston theory?", "a": "The idea that burning releases an invisible substance called phlogiston into air. It failed because burned metals gain weight instead of losing it." },
    { "q": "What did Lavoisier actually prove?", "a": "That burning and rusting consume part of the air. His sealed vessel experiments showed total weight stays constant while the metal gains the weight of absorbed oxygen." },
    { "q": "Did Lavoisier steal the discovery?", "a": "He learned of the gas from Priestley in Paris in October 1774 and likely received Scheele letter the same autumn, then published without fair credit. His explanation was original; his attribution was not." }
  ],
  "keywords": ["discovery of oxygen", "who discovered oxygen", "Priestley oxygen 1774", "Scheele fire air", "Lavoisier oxygen name", "phlogiston theory"]
},
{
  "slug": "active-recall-retrieval-practice",
  "path": "/education/learning-paths/study-guides/active-recall-retrieval-practice/",
  "title": "Active Recall: Retrieval Practice That Beats Rereading",
  "dek": "Closing the book and pulling answers from memory beats rereading, even though it feels harder. Here is the evidence and a simple method.",
  "category": "Education",
  "subcategory": "Study Guides",
  "difficulty": "Beginner",
  "minutes": 8,
  "updated": "2027-01-02",
  "takeaways": [
    "Active recall means producing an answer from memory before checking it.",
    "In a classic 2006 experiment, recall beat rereading 61 percent to 40 percent after one week.",
    "A 2013 review rated practice testing one of only two high utility study techniques.",
    "It feels harder than rereading, and that difficulty is part of why it works."
  ],
  "sections": [
    {
      "heading": "Quick answer: what is active recall?",
      "body": [
        "Active recall is studying by pulling information out of your memory instead of putting it in again. You close the book, answer a question, write what you remember, or explain the idea aloud. Only then do you check. Researchers call this retrieval practice, and its benefit is called the testing effect.",
        "This guide is for students anywhere in the world. It uses no country specific exam rules. Study times are given in minutes, and percentages come from named experiments checked on 2 January 2027."
      ],
      "table": {
        "caption": "Active recall at a glance",
        "headers": ["Question", "Answer"],
        "rows": [
          ["What counts as active recall?", "Producing an answer from memory before seeing it"],
          ["What does not count?", "Rereading, highlighting, copying notes, watching again"],
          ["Evidence rating", "High utility in the Dunlosky 2013 review of ten techniques"],
          ["Best partner technique", "Spaced repetition: recall again after days, not minutes"],
          ["Main catch", "It feels less productive, so students underrate it"]
        ]
      }
    },
    {
      "heading": "The experiment that convinced the field",
      "body": [
        "In 2006 Henry Roediger and Jeffrey Karpicke published a clean test in Psychological Science. Students read a short prose passage. One group studied it in four study periods. Another group studied once, then wrote down everything they could remember three times, with no feedback.",
        "Five minutes later, rereading looked better: 83 percent recalled against 71 percent. One week later the order reversed. The recall group remembered 61 percent, the rereaders only 40 percent. The rereaders had also felt more confident. Confidence after rereading is a poor guide to memory a week later."
      ]
    },
    {
      "heading": "It also beats making concept maps",
      "body": [
        "A fair objection is that rereading is a weak opponent. So in 2011 Karpicke and Janell Blunt compared retrieval against elaborative concept mapping, a respected study method, in the journal Science. Undergraduates learned a science text one of several ways, then returned a week later.",
        "The retrieval group averaged about 67 percent on questions testing facts and inferences. The concept mapping group averaged about 45 percent. Retrieval even won when the final test was itself a concept map. Producing answers from memory built more usable knowledge than organising ideas with the text open."
      ],
      "table": {
        "caption": "Two landmark results, checked 2 January 2027",
        "headers": ["Study", "Comparison", "Result after about one week"],
        "rows": [
          ["Roediger and Karpicke, 2006", "Recall practice vs rereading", "61 percent vs 40 percent recalled"],
          ["Karpicke and Blunt, 2011", "Retrieval vs concept mapping", "About 67 percent vs about 45 percent"],
          ["Dunlosky and colleagues, 2013", "Review of ten study techniques", "Practice testing rated high utility; rereading low"]
        ]
      }
    },
    {
      "heading": "Why pulling answers out works",
      "body": [
        "Retrieval is not just reading a memory out. It changes the memory. Each successful recall strengthens the route back to the information, so the next recall is easier and can start from weaker cues. Effort matters: a recall that takes real work tends to stick better than one that feels instant.",
        "Failed recall helps too, if you then check the answer. The gap between what you produced and what is correct tells your brain exactly what to repair. That is why feedback after trying beats feedback instead of trying."
      ]
    },
    {
      "heading": "Four ways to practise it",
      "body": [
        "Flashcards work if you answer before flipping the card. Turning early converts recall into rereading. Blank page recall works after any chapter or lecture: close everything, write for five to ten minutes, then open the source and mark gaps and errors.",
        "Practice questions work best when you must produce an answer, not recognise one. Past papers and end of chapter questions are ideal. Teaching aloud also counts: explain the idea in simple words, and notice where your explanation goes vague. That vagueness marks the edge of your understanding."
      ]
    },
    {
      "heading": "Worked example: one week of biology revision",
      "body": [
        "Suppose, illustratively, you have 60 key facts to learn and 20 minutes a day for five days. That is 100 minutes total. Rereading spends all 100 minutes looking at answers you already recognise. Recall spends the same 100 minutes differently.",
        "Day one: read once, then blank page recall for 10 minutes and check for 10. Days two to four: 20 minutes of flashcard recall, shuffled, answers spoken before flipping. Day five: a timed practice test, then check. Based on the 2006 result pattern, expect the recall plan to leave roughly half as much again in memory after a week: about 61 percent against 40 percent in that experiment. Your numbers will vary. The direction is the reliable part."
      ]
    },
    {
      "heading": "Common mistakes that cancel the benefit",
      "body": [
        "Peeking before answering is the biggest one. So is stopping after one correct recall: one success is where durable gains start, not where they finish. Recognition formats also dilute the effect. Multiple choice lets familiarity do the work, so prefer short answer when you can.",
        "Finally, do not cram all recalls into one sitting. Spread them across days. Retrieval practice and spaced repetition compound, which is why the 2013 review rated both as high utility."
      ]
    },
    {
      "heading": "Limits: what active recall does not do",
      "body": [
        "Recall strengthens what you practise. If your source is wrong, you will memorise errors efficiently, so check answers against a reliable source. Recall also does not replace understanding: you still need a first clear explanation before testing yourself on it.",
        "Most experiments used students and text based material. Effects are consistent across ages and subjects in reviews, but exact percentages will differ for skills like drawing, languages spoken aloud, or laboratory technique. Treat the percentages here as evidence of direction and rough size, not a personal guarantee."
      ]
    }
  ],
  "references": [
    { "label": "Roediger and Karpicke 2006, Psychological Science (PubMed)", "url": "https://pubmed.ncbi.nlm.nih.gov/16507066/" },
    { "label": "Karpicke and Blunt 2011, Science (PubMed)", "url": "https://pubmed.ncbi.nlm.nih.gov/21252317/" },
    { "label": "Dunlosky and colleagues 2013, review of ten study techniques (DOI)", "url": "https://doi.org/10.1177/1529100612453266" }
  ],
  "evidence": "Established learning science: controlled experiments in 2006 and 2011 plus the Dunlosky 2013 review rating practice testing high utility, checked on 2 January 2027.",
  "limitations": "Education guidance only, not a guarantee for any individual exam. Percentages come from specific experiments with students and prose or science texts.",
  "faqs": [
    { "q": "What is active recall in simple words?", "a": "Closing your notes and producing an answer from memory, then checking it. The effort of pulling information out strengthens memory more than reading it again." },
    { "q": "Is active recall better than rereading?", "a": "Yes for lasting memory. In the 2006 Roediger and Karpicke experiment, recall practice kept 61 percent after one week against 40 percent for rereading." },
    { "q": "How long should an active recall session be?", "a": "Short and repeated beats long and rare. Twenty focused minutes on several days, with answers produced before checking, is a practical starting pattern." },
    { "q": "Do flashcards count as active recall?", "a": "Only if you answer before flipping the card. Reading the question and answer together is rereading, not recall." },
    { "q": "What if I cannot remember anything?", "a": "Try anyway, then check immediately. The failed attempt plus feedback still improves later memory, and it shows you exactly what to restudy." },
    { "q": "Should I combine active recall with spaced repetition?", "a": "Yes. Recall after growing gaps of days is the strongest combination, and the 2013 Dunlosky review rated both techniques high utility." }
  ],
  "keywords": ["active recall", "retrieval practice", "testing effect", "how to study effectively", "active recall vs rereading", "practice testing evidence"]
},
{
  "slug": "history-of-the-thermometer",
  "path": "/explore/reference/inventions/history-of-the-thermometer/",
  "title": "History of the Thermometer: Galileo to Fahrenheit",
  "dek": "From Galileo air tube to Fahrenheit mercury scale and the Celsius reversal, how measuring temperature became a science anyone could repeat.",
  "category": "Explore",
  "subcategory": "Inventions",
  "difficulty": "Beginner",
  "minutes": 8,
  "updated": "2027-01-02",
  "takeaways": [
    "Galileo thermoscope of about 1593 showed change but measured nothing repeatable.",
    "Fahrenheit mercury thermometers of 1714 agreed with each other, which was the real breakthrough.",
    "Celsius proposed his scale in 1742 with the numbers upside down; others reversed it.",
    "Kelvin added absolute zero in 1848, and the kelvin is now the SI unit."
  ],
  "sections": [
    {
      "heading": "Quick answer: who invented the thermometer?",
      "body": [
        "Nobody invented it in one step. Galileo Galilei built a thermoscope around 1593 that showed temperature change. Santorio Santorio added a scale around 1612. Ferdinand II of Tuscany sealed liquid in glass in 1654. Daniel Gabriel Fahrenheit made mercury thermometers that agreed with each other in 1714, and that agreement turned a curiosity into an instrument.",
        "This is a global history article. Both Celsius and Fahrenheit are used throughout, because most of the world reports weather in Celsius while the United States still uses Fahrenheit. Dates were checked against a peer reviewed history of the thermometer on 2 January 2027."
      ],
      "table": {
        "caption": "Thermometer milestones at a glance",
        "headers": ["Year", "Who", "Advance"],
        "rows": [
          ["About 1593", "Galileo Galilei, Italy", "Air thermoscope shows change"],
          ["About 1612", "Santorio Santorio, Italy", "Numerical scale, early medical use"],
          ["1654", "Ferdinand II, Tuscany", "Sealed liquid in glass thermometer"],
          ["1714", "Daniel Gabriel Fahrenheit", "Reproducible mercury thermometer"],
          ["1742", "Anders Celsius, Sweden", "100 degree scale, originally inverted"],
          ["1848", "William Thomson, later Lord Kelvin", "Absolute temperature scale"]
        ]
      }
    },
    {
      "heading": "Thermoscopes: seeing change without measuring it",
      "body": [
        "Galileo device trapped air in a glass bulb with a tube dipping into water. Warm air expanded and pushed the water level down. Cool air contracted and pulled it up. It responded to temperature, but also to air pressure, so two devices rarely agreed and readings could not travel.",
        "Santorio, a physician in Padua, put numbers on the tube around 1612 and tried measuring patients. Robert Fludd published an illustration with a scale in 1638. The word thermometer itself appeared in French in 1624. The idea was ready; the instrument was not."
      ]
    },
    {
      "heading": "Sealed tubes and the search for fixed points",
      "body": [
        "In 1654 Ferdinand II, Grand Duke of Tuscany, sealed alcohol inside glass. Sealing removed the air pressure problem. The liquid simply expanded and contracted with temperature. Now the hard question changed: what do the numbers mean?",
        "A scale needs fixed points anyone can reproduce. In 1665 Christiaan Huygens suggested freezing and boiling water. Isaac Newton proposed a scale in 1701 with 0 at freezing water and 12 at body temperature. Ole Romer in Denmark built wine thermometers with 0 at an ice and salt mixture and 60 at boiling water. Each scale worked locally. None agreed with the others."
      ]
    },
    {
      "heading": "Fahrenheit: thermometers that finally agreed",
      "body": [
        "Fahrenheit was a German instrument maker working in the Netherlands. He made alcohol thermometers in 1709 and mercury thermometers in 1714. Mercury expands strongly and evenly, and his glasswork was precise. Two Fahrenheit thermometers in the same room gave the same reading. That reproducibility, more than any single number, is his real invention.",
        "His scale set 0 at an ice, water and salt mixture, 32 at freezing water, and 96 at human body temperature. The gap from 32 to 96 is 64, easy to divide by repeated halving when marking glass. He published the scale in 1724. After his death, boiling water was fixed at 212, which moved normal body temperature to the familiar 98.6 degrees Fahrenheit, or 37 degrees Celsius."
      ]
    },
    {
      "heading": "Celsius: the scale that started upside down",
      "body": [
        "Anders Celsius, a Swedish astronomer, proposed his scale in 1742. It had 100 degrees between freezing and boiling water, but reversed: 0 at boiling and 100 at freezing. He may have wanted to avoid negative numbers in Swedish winters, though his exact reasoning is debated.",
        "After Celsius died in 1744, colleagues including Carl Linnaeus and Marten Stromer reversed the scale to the modern form: 0 at freezing, 100 at boiling, at standard pressure. In 1948 an international conference adopted the name degree Celsius. Most countries now use it for weather, cooking and medicine."
      ],
      "table": {
        "caption": "The three scales compared, checked 2 January 2027",
        "headers": ["Point", "Celsius", "Fahrenheit", "Kelvin"],
        "rows": [
          ["Absolute zero", "-273.15", "-459.67", "0"],
          ["Water freezes", "0", "32", "273.15"],
          ["Human body, typical", "37", "98.6", "310.15"],
          ["Water boils at sea level", "100", "212", "373.15"]
        ]
      }
    },
    {
      "heading": "Kelvin and the modern definition",
      "body": [
        "In 1848 William Thomson, later Lord Kelvin, proposed a scale starting at absolute zero, the coldest possible temperature. The kelvin is now the SI unit of temperature. One kelvin equals one Celsius degree in size, so converting is simple addition: kelvin equals Celsius plus 273.15.",
        "Since 2019 the kelvin has been defined through the Boltzmann constant, a fixed number linking temperature to energy. The definition no longer depends on water at all. NIST in the United States and the BIPM in France publish the current SI definitions."
      ]
    },
    {
      "heading": "Worked example: converting a fever reading",
      "body": [
        "A thermometer in most of the world reads 37 degrees Celsius for a typical body temperature. To convert to Fahrenheit, multiply by 9, divide by 5, then add 32. Step by step: 37 times 9 is 333. Divided by 5 is 66.6. Plus 32 is 98.6 degrees Fahrenheit.",
        "The reverse works too: subtract 32, multiply by 5, divide by 9. The two scales cross at minus 40, where both read the same number. That crossover is a handy check that you have the formula the right way round."
      ]
    },
    {
      "heading": "From glass tubes to phones",
      "body": [
        "Thomas Allbutt in England made the first practical short clinical thermometer in 1867. It took about five minutes to read, against twenty minutes for earlier models. Mercury thermometers then dominated medicine and weather for a century, until mercury toxicity pushed many countries to restrict them.",
        "Modern thermometers use thermistors, infrared sensors or semiconductor chips. The physics changed completely. The requirement did not: a reading in one place must mean the same thing in another. Fahrenheit real legacy is that agreement, not his numbers."
      ]
    }
  ],
  "references": [
    { "label": "History of the Thermometer, peer reviewed review (PubMed Central)", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7120475/" },
    { "label": "NIST: SI Units, Temperature", "url": "https://www.nist.gov/pml/owm/si-units-temperature" }
  ],
  "evidence": "Historical record from a peer reviewed review of thermometer history plus NIST SI definitions, checked on 2 January 2027.",
  "limitations": "Education only, not medical guidance. Early dates around 1593 and 1612 are approximate, and Celsius reasoning for his inverted scale is debated by historians.",
  "faqs": [
    { "q": "Who invented the first thermometer?", "a": "Galileo built a thermoscope around 1593 that showed change. The first reproducible thermometer was Fahrenheit mercury instrument of 1714." },
    { "q": "Why is Fahrenheit 32 at freezing?", "a": "Fahrenheit set 0 at an ice, water and salt mixture, 32 at freezing water and 96 at body temperature. The 64 degree gap divided easily when marking glass." },
    { "q": "Was the Celsius scale really upside down?", "a": "Yes. Celsius proposed 0 at boiling and 100 at freezing in 1742. Colleagues reversed it after his death in 1744 to the modern form." },
    { "q": "How do I convert Celsius to Fahrenheit?", "a": "Multiply by 9, divide by 5, add 32. For example 37 degrees Celsius becomes 98.6 degrees Fahrenheit." },
    { "q": "What is absolute zero?", "a": "The coldest possible temperature, 0 kelvin, equal to minus 273.15 degrees Celsius. Kelvin proposed the scale in 1848." },
    { "q": "Why were mercury thermometers phased out?", "a": "Mercury is toxic, and broken thermometers spill it. Many countries restricted mercury devices, and digital and infrared thermometers replaced them." }
  ],
  "keywords": ["history of the thermometer", "who invented the thermometer", "Fahrenheit scale history", "Celsius scale inverted", "Galileo thermoscope", "Kelvin absolute zero"]
}
];
