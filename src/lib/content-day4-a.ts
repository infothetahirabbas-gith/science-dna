import type { Article } from "./content-articles-1";

// Day 4 articles, 2 January 2027 (batch A: 5 articles).
export const articlesDay4A: Article[] = [
{
  "slug": "telomeres-explained",
  "path": "/dna-genetics/genes-chromosomes/chromosomes/telomeres-explained/",
  "title": "Telomeres Explained: Chromosome Caps, Shortening and Telomerase",
  "dek": "Telomeres are repetitive DNA caps at chromosome ends. They shorten as many cells divide, and telomerase can rebuild them in some cells. Global education guide.",
  "category": "DNA & Genetics",
  "subcategory": "Chromosomes",
  "difficulty": "Beginner",
  "minutes": 9,
  "updated": "2027-01-02",
  "takeaways": [
    "Human telomeres repeat the DNA sequence TTAGGG many times.",
    "They protect chromosome ends from being treated as broken DNA.",
    "Many cells lose a little telomere length at each division.",
    "Telomere length is not a simple clock for a whole person."
  ],
  "sections": [
    {
      "heading": "Quick answer: a disposable buffer at each chromosome end",
      "body": [
        "A telomere is a stretch of repetitive DNA at the end of a chromosome. In humans the repeat is TTAGGG, copied over and over. Proteins called shelterin bind these repeats and hide the end from DNA repair systems. Without that protection, the cell could mistake a normal chromosome end for a dangerous break.",
        "This is a global education article, metric first where measurements appear. It explains cell biology only. It is not medical advice, and it does not interpret any telomere test. A single length measurement cannot tell one person how long they will live."
      ],
      "table": {
        "caption": "Telomeres at a glance, checked against NHGRI guidance on 2 January 2027",
        "headers": [
          "Feature",
          "What it means",
          "Why it matters"
        ],
        "rows": [
          [
            "Repeat sequence",
            "TTAGGG in humans",
            "No protein-coding genes in the repeat buffer"
          ],
          [
            "Location",
            "Both ends of each linear chromosome",
            "Protects nearby genes from end loss"
          ],
          [
            "Shortening",
            "A little lost in many dividing cells",
            "Can trigger senescence when critically short"
          ],
          [
            "Telomerase",
            "Enzyme that adds repeats back",
            "Active in some stem, germline and cancer cells"
          ]
        ]
      }
    },
    {
      "heading": "Why chromosome ends are hard to copy",
      "body": [
        "DNA polymerase, the enzyme that builds new DNA strands, needs a short primer to start. At the very tip of a linear chromosome, removing the final primer leaves a small gap that cannot be filled in the usual way. This is called the end-replication problem.",
        "Telomeres solve it by being expendable. The cell loses repeats from the buffer instead of losing genes. That is why the shoelace aglet comparison is useful, with one flaw: an aglet does not shrink each time you use the shoe, while a telomere often does shrink at each division."
      ]
    },
    {
      "heading": "Shortening, senescence and cell ageing",
      "body": [
        "As telomeres shorten, a cell may eventually stop dividing permanently. That state is called replicative senescence. Senescence can protect against uncontrolled growth, because a damaged cell that cannot divide cannot easily form a tumour.",
        "Senescent cells are not simply dead. They stay metabolically active and release signals that affect neighbours. Too many senescent cells can disturb tissue repair. The balance between protection and harm is an active research area, not a settled slogan about ageing."
      ]
    },
    {
      "heading": "Telomerase: rebuilding the cap",
      "body": [
        "Telomerase is an enzyme with its own RNA template. It adds TTAGGG repeats back onto chromosome ends. Elizabeth Blackburn, Carol Greider and Jack Szostak shared the 2009 Nobel Prize in Physiology or Medicine for work on telomeres and telomerase.",
        "Telomerase is active in germline cells that make eggs and sperm, and in some stem cells. Most ordinary body cells keep it low or off. Many cancer cells switch it back on, which helps them keep dividing. That makes telomerase both a guardian of renewal and a target in cancer research."
      ]
    },
    {
      "heading": "A worked example: counting divisions, carefully",
      "body": [
        "Use illustrative arithmetic only. If a cell lost an illustrative 100 base pairs per division, then 30 divisions would remove 100 x 30 = 3,000 base pairs, or 3 kilobases. Real loss varies by cell type, oxidative stress and telomerase activity.",
        "So do not turn that sum into a personal countdown. Different tissues divide at different rates. Blood cells, skin cells and brain cells live very different lives. A telomere result from one tissue does not describe every tissue in the body."
      ]
    },
    {
      "heading": "What telomere tests can and cannot say",
      "body": [
        "Commercial tests usually estimate average telomere length in a blood or saliva sample. Averages hide the shortest telomeres, which may matter most. Laboratory methods also differ, so results from different companies may not be comparable.",
        "Population studies link shorter telomeres with some age-related outcomes on average. That is not the same as predicting one person's future. Genes, smoking, illness, stress and chance all enter the picture. Anyone worried about a result should discuss it with a qualified clinician in their own country."
      ]
    },
    {
      "heading": "Common mistakes about telomeres",
      "body": [
        "Mistake one: longer is always better. Very long telomeres can also carry risks, because cells that keep dividing have more chances to accumulate harmful changes. Biology rarely rewards a single maximum.",
        "Mistake two: telomeres explain all ageing. They are one mechanism among many, alongside DNA damage, protein quality control, immune change and tissue loss. A good explanation keeps telomeres important without making them magic."
      ]
    },
    {
      "heading": "Telomeres across species",
      "body": [
        "Telomere length differs wildly between species. Some animals carry much longer telomeres than humans yet live far shorter lives. That breaks any simple rule that longer telomeres mean a longer-lived animal.",
        "What matters is regulation in context: how often cells divide, how telomerase is controlled, and how cancer risk is managed. Evolution tunes the whole system, not one measurement. Comparing species teaches caution about single-number explanations of ageing."
      ]
    }
  ],
  "references": [
    {
      "label": "National Human Genome Research Institute: Telomere",
      "url": "https://www.genome.gov/genetics-glossary/Telomere"
    },
    {
      "label": "Nobel Prize: Blackburn, Greider and Szostak, 2009",
      "url": "https://www.nobelprize.org/prizes/medicine/2009/press-release/"
    }
  ],
  "evidence": "Established molecular biology. Repeat sequence, shortening and telomerase follow NHGRI and Nobel Prize summaries checked on 2 January 2027.",
  "limitations": "Education only. Telomere length varies by tissue and method, and this article does not assess ageing, disease risk or any commercial test.",
  "faqs": [
    {
      "q": "What is a telomere in simple words?",
      "a": "It is a repetitive DNA cap at the end of a chromosome. It protects the end and acts as a buffer that can shorten without losing genes."
    },
    {
      "q": "Why do telomeres shorten?",
      "a": "Cells cannot fully copy the very tip of a linear chromosome with the usual machinery, so many divisions lose a little of the repeat buffer."
    },
    {
      "q": "What does telomerase do?",
      "a": "Telomerase adds telomere repeats back. It is active in germline and some stem cells, low in most body cells, and often reactivated in cancer cells."
    },
    {
      "q": "Do short telomeres mean I will age fast?",
      "a": "No single measurement can say that. Results vary by tissue and laboratory method, and ageing has many mechanisms beyond telomeres."
    },
    {
      "q": "Can lifestyle change telomere length?",
      "a": "Studies report associations, but claims for specific products or routines often outrun the evidence. This article makes no treatment recommendation."
    },
    {
      "q": "Why do cancer cells care about telomeres?",
      "a": "To keep dividing, many cancer cells maintain their telomeres, often by switching telomerase back on. Blocking that is one research strategy."
    }
  ],
  "keywords": [
    "telomeres explained",
    "telomerase",
    "chromosome ends",
    "TTAGGG",
    "cell senescence"
  ]
},
{
  "slug": "polygenic-scores-explained",
  "path": "/dna-genetics/genomics/genome-sequencing/polygenic-scores-explained/",
  "title": "Polygenic Scores Explained: Many Small Genetic Effects, One Number",
  "dek": "A polygenic score adds up many small genetic effects from a genome-wide study. It estimates relative tendency, not destiny, and it works unevenly across ancestries.",
  "category": "DNA & Genetics",
  "subcategory": "Genomics",
  "difficulty": "Intermediate",
  "minutes": 9,
  "updated": "2027-01-02",
  "takeaways": [
    "A polygenic score is a weighted sum of many DNA variants.",
    "It comes from genome-wide association studies, called GWAS.",
    "Scores perform best in populations similar to the study sample.",
    "A high score is not a diagnosis and a low score is not protection."
  ],
  "sections": [
    {
      "heading": "Quick answer: adding many tiny effects",
      "body": [
        "A polygenic score combines hundreds to millions of DNA variants into one number. Each variant contributes a small weight learned from a genome-wide association study. The score ranks people by genetic tendency for a trait or disease relative to a reference group.",
        "This global guide uses no invented risk figures. It explains the method and its limits. It is education only, not medical advice, and it does not recommend taking or avoiding any test. Rules for genetic testing differ by country."
      ],
      "table": {
        "caption": "Polygenic score ingredients, checked on 2 January 2027",
        "headers": [
          "Ingredient",
          "Role",
          "Main weakness"
        ],
        "rows": [
          [
            "GWAS sample",
            "Finds variants linked to a trait",
            "May not represent every ancestry"
          ],
          [
            "Effect weights",
            "Say how much each variant counts",
            "Estimated with uncertainty"
          ],
          [
            "Your genotypes",
            "Which variants you carry",
            "Genotyping can miss rare variants"
          ],
          [
            "Reference group",
            "Sets what average means",
            "Percentiles change with the group"
          ]
        ]
      }
    },
    {
      "heading": "From GWAS to a score",
      "body": [
        "A GWAS compares DNA across many people with and without a trait. Variants that appear more often in one group get a statistical association. Most common variants have tiny effects on their own. Adding them together can still separate groups on average.",
        "Association is not automatically causation. A measured variant may simply sit near the causal variant and be inherited with it. That tagging pattern, called linkage disequilibrium, differs between populations. This is one reason a score can travel badly."
      ]
    },
    {
      "heading": "Why ancestry changes performance",
      "body": [
        "Most large GWAS historically studied people of European ancestry. Allele frequencies differ across populations, and so do linkage patterns. A score trained in one population therefore often predicts less well in another, even when the underlying biology is shared.",
        "Newer multi-ancestry studies improve this, but they do not erase it. Fair use requires validation in the population where the score will be applied. A percentile without a stated reference group is a number looking for its meaning."
      ]
    },
    {
      "heading": "Relative risk is not absolute risk",
      "body": [
        "A score usually gives relative position: for example, higher than most people in a reference group. It does not by itself give the chance that an event will happen by a stated age. That absolute risk also depends on age, sex, environment, medical history and chance.",
        "Illustrative arithmetic shows why. If an illustrative baseline risk were 2 in 100 and a score doubled relative risk, the result would be about 4 in 100, not certainty. Those numbers are invented for arithmetic only and describe no real disease or person."
      ]
    },
    {
      "heading": "Where scores may help, and where they mislead",
      "body": [
        "Researchers study polygenic scores for risk stratification, for example alongside age and clinical measures. Any clinical use needs evidence that acting on the score improves outcomes, not merely that it predicts.",
        "Scores for social and behavioural traits are especially easy to misuse. They capture statistical correlations, indirect family effects and population structure, not a fixed inner essence. Using them to label children or groups would be scientifically weak and ethically dangerous."
      ]
    },
    {
      "heading": "Questions to ask about any score",
      "body": [
        "Ask which GWAS trained the score, which ancestries were included, and how performance was validated. Ask whether the result is relative or absolute, over what time period, and compared with whom. Ask what action, if any, evidence supports.",
        "If a seller cannot answer those questions plainly, treat the number as entertainment at best. A genome is not a horoscope, and a percentile is not a plan."
      ]
    },
    {
      "heading": "How researchers validate a score",
      "body": [
        "Validation means testing a score in people who were not used to train it. Researchers check discrimination, whether higher scores really rank cases above controls, and calibration, whether predicted and observed rates agree.",
        "A score can rank reasonably yet calibrate badly in a new population. That is why a percentile imported from another ancestry or health system can mislead even when the DNA measurement itself is accurate."
      ]
    }
  ],
  "references": [
    {
      "label": "National Human Genome Research Institute: Polygenic Risk Score",
      "url": "https://www.genome.gov/Health/Genomics-and-Medicine/Polygenic-risk-scores"
    },
    {
      "label": "Nature Communications Medicine: inclusiveness improves polygenic risk scores",
      "url": "https://www.nature.com/articles/s43856-024-00647-z"
    }
  ],
  "evidence": "Method and ancestry limits follow NHGRI guidance and peer-reviewed reviews checked on 2 January 2027. No disease-specific risk figure is claimed.",
  "limitations": "Education only. Score performance depends on trait, training data and population. This article does not assess any commercial score or personal risk.",
  "faqs": [
    {
      "q": "What is a polygenic score?",
      "a": "It is a weighted sum of many DNA variants associated with a trait in a GWAS. It ranks genetic tendency relative to a reference group."
    },
    {
      "q": "Does a high polygenic score mean I will get the disease?",
      "a": "No. It shifts probability, not certainty. Absolute risk also depends on age, environment, medical history and chance."
    },
    {
      "q": "Why do scores work worse in some ancestries?",
      "a": "Training studies underrepresent many populations, and allele frequencies and linkage patterns differ, so weights transfer imperfectly."
    },
    {
      "q": "What is the difference between relative and absolute risk?",
      "a": "Relative risk compares groups. Absolute risk states how often an event happens in a group over a stated period."
    },
    {
      "q": "Can a polygenic score diagnose a condition?",
      "a": "No. Diagnosis uses clinical findings and validated tests. A score is a statistical tendency measure, not a diagnosis."
    },
    {
      "q": "Should I buy a polygenic score test?",
      "a": "This article cannot advise you. Ask about validation, ancestry fit, absolute risk and supported actions, and discuss health questions with a qualified clinician."
    }
  ],
  "keywords": [
    "polygenic score explained",
    "polygenic risk score",
    "GWAS",
    "ancestry bias genetics",
    "relative vs absolute risk"
  ]
},
{
  "slug": "how-blood-types-work",
  "path": "/human-body/anatomy/cardiovascular-system/how-blood-types-work/",
  "title": "How Blood Types Work: ABO, Rh and Why Matching Matters",
  "dek": "Blood types come from markers on red blood cells. The ABO and Rh systems explain compatibility, inheritance and why hospitals test before transfusion.",
  "category": "Human Body",
  "subcategory": "Cardiovascular System",
  "difficulty": "Beginner",
  "minutes": 9,
  "updated": "2027-01-02",
  "takeaways": [
    "ABO type depends on A and B antigens on red blood cells.",
    "Rh positive means the RhD antigen is present.",
    "Antibodies in plasma react against missing A or B antigens.",
    "Hospitals always test and cross-match; never rely on memory."
  ],
  "sections": [
    {
      "heading": "Quick answer: markers and antibodies",
      "body": [
        "Your ABO blood type describes which antigens sit on your red blood cells: A, B, both, or neither for type O. Your plasma usually contains antibodies against the A or B antigens you lack. Mixing incompatible blood can make red cells clump and break apart.",
        "This is a global education article. Transfusion practice is regulated nationally and locally, and hospitals test every unit. Nothing here replaces a blood service, a laboratory result or clinical judgement in your country."
      ],
      "table": {
        "caption": "ABO types at a glance",
        "headers": [
          "Type",
          "Red cell antigens",
          "Plasma antibodies"
        ],
        "rows": [
          [
            "A",
            "A",
            "Anti-B"
          ],
          [
            "B",
            "B",
            "Anti-A"
          ],
          [
            "AB",
            "A and B",
            "Neither anti-A nor anti-B"
          ],
          [
            "O",
            "Neither A nor B",
            "Anti-A and anti-B"
          ]
        ]
      }
    },
    {
      "heading": "How ABO type is inherited",
      "body": [
        "ABO type is controlled mainly by one gene with three common versions: A, B and O. A and B are both expressed when present together, giving type AB. O is recessive, so a person with one A copy and one O copy has type A.",
        "That is why two type A parents can occasionally have a type O child, if both carry a hidden O copy. Rare genetic exceptions exist, which is why laboratory typing beats family arithmetic when health is at stake."
      ]
    },
    {
      "heading": "Rh positive and Rh negative",
      "body": [
        "The Rh system has many antigens; the one reported as positive or negative is usually RhD. Rh positive red cells carry RhD. Rh negative red cells do not. Unlike ABO antibodies, anti-D usually forms only after exposure through transfusion or pregnancy.",
        "That exposure history matters in pregnancy care. If an Rh negative mother carries an Rh positive baby, preventive treatment may be offered under local guidelines. Details belong to maternity services in each country, not to a general article."
      ]
    },
    {
      "heading": "Compatibility, stated carefully",
      "body": [
        "For red cell transfusion, type O negative cells lack A, B and RhD antigens, so they are often used when there is no time to type. Type AB positive people lack anti-A and anti-B and carry RhD, so they can receive red cells from more types.",
        "Plasma compatibility runs the other way, because plasma carries antibodies. That reversal confuses many charts. Real services also consider other antigens, patient history and cross-matching. A simplified table is for learning, never for deciding a transfusion."
      ]
    },
    {
      "heading": "A worked inheritance example",
      "body": [
        "Illustrative example only. Suppose both parents are genotype AO, so both have type A blood. Each child has a 1 in 4 chance of OO, which is type O; a 2 in 4 chance of AO, type A; and a 1 in 4 chance of AA, type A.",
        "So the expected pattern is 3 in 4 type A and 1 in 4 type O for each child. Each child is an independent draw. A family with three type A children has not used up its chances."
      ]
    },
    {
      "heading": "Why blood services ask for every type",
      "body": [
        "Blood components have short shelf lives, and demand is uneven. Rare types are needed precisely because substitutes may not be suitable. Regular donation by people of all types keeps the system resilient.",
        "Donation rules, age limits and deferral periods differ by country. The reliable source is your national or regional blood service. If you do not know your type, donation and clinical testing are the safe ways to learn it."
      ]
    },
    {
      "heading": "Beyond ABO and Rh",
      "body": [
        "ABO and RhD are only the best-known blood group systems. Dozens more antigens can matter, especially for people who receive repeated transfusions or during pregnancy. Laboratories test for clinically significant antibodies beyond the headline type.",
        "This depth is invisible in simple charts. It is also why blood services keep detailed records and why a patient may need specially matched units even when their ABO type looks common."
      ]
    }
  ],
  "references": [
    {
      "label": "American Red Cross: Blood Types",
      "url": "https://www.redcrossblood.org/donate-blood/blood-types.html"
    },
    {
      "label": "NHS Blood and Transplant: Blood Groups",
      "url": "https://www.blood.co.uk/why-give-blood/blood-types/"
    }
  ],
  "evidence": "ABO and Rh mechanisms follow national blood service education pages checked on 2 January 2027.",
  "limitations": "Education only. Compatibility charts are simplified. Transfusion and pregnancy decisions require laboratory testing and local clinical guidelines.",
  "faqs": [
    {
      "q": "What determines ABO blood type?",
      "a": "Which A and B antigens are present on red blood cells, controlled mainly by versions of the ABO gene."
    },
    {
      "q": "Why is O negative called universal donor?",
      "a": "Its red cells lack A, B and RhD antigens, so they suit more recipients in emergencies. Hospitals still test and cross-match whenever possible."
    },
    {
      "q": "Can two type A parents have a type O child?",
      "a": "Yes, if both carry a hidden O copy. Each child then has a 1 in 4 chance of type O in the simple model."
    },
    {
      "q": "What does Rh positive mean?",
      "a": "The RhD antigen is present on red blood cells. Rh negative means it is absent."
    },
    {
      "q": "Does blood type affect personality or diet?",
      "a": "There is no reliable scientific evidence for personality or diet claims based on ABO type. Treat such claims as marketing, not biology."
    },
    {
      "q": "How can I find my blood type safely?",
      "a": "Through blood donation or clinical laboratory testing in your country, not through home guesswork or family memory."
    }
  ],
  "keywords": [
    "how blood types work",
    "ABO blood group",
    "Rh positive negative",
    "blood type inheritance",
    "universal donor"
  ]
},
{
  "slug": "how-mri-scans-work",
  "path": "/technology/future-technology/how-mri-scans-work/",
  "title": "How MRI Scans Work: Magnets, Radio Waves and Hydrogen",
  "dek": "MRI uses a strong magnet and radio pulses to map hydrogen in water and fat. It makes detailed images without ionising radiation, but metal safety rules are strict.",
  "category": "Technology",
  "subcategory": "Future Technology",
  "difficulty": "Beginner",
  "minutes": 9,
  "updated": "2027-01-02",
  "takeaways": [
    "MRI maps signals from hydrogen nuclei in water and fat.",
    "A strong magnet aligns protons; radio pulses disturb them.",
    "Gradient fields encode where each signal came from.",
    "MRI uses no ionising radiation, unlike X-ray and CT."
  ],
  "sections": [
    {
      "heading": "Quick answer: listening to hydrogen",
      "body": [
        "Magnetic resonance imaging, or MRI, places the body in a strong magnetic field. Hydrogen nuclei, abundant in water and fat, align slightly with that field. A radiofrequency pulse disturbs the alignment, and as the nuclei relax they emit faint radio signals that receivers detect.",
        "This global guide explains the physics only. It does not say whether any person should have a scan. Screening for implants and metal, contrast decisions and interpretation belong to imaging services in each country."
      ],
      "table": {
        "caption": "MRI compared with X-ray and CT",
        "headers": [
          "Feature",
          "MRI",
          "X-ray and CT"
        ],
        "rows": [
          [
            "Signal source",
            "Hydrogen nuclei in tissue",
            "X-rays passing through the body"
          ],
          [
            "Ionising radiation",
            "No",
            "Yes"
          ],
          [
            "Soft tissue contrast",
            "Usually excellent",
            "CT good, plain X-ray limited"
          ],
          [
            "Main hazard",
            "Strong magnet and metal objects",
            "Radiation dose management"
          ],
          [
            "Speed",
            "Often slower, noisy",
            "Usually faster"
          ]
        ]
      }
    },
    {
      "heading": "The magnet and proton alignment",
      "body": [
        "Each hydrogen nucleus behaves like a tiny magnet. Normally these point in random directions and cancel out. In the scanner field, a small excess aligns with the field, creating measurable magnetisation. Clinical scanners commonly use fields of 1.5 or 3 tesla.",
        "That field is always on in most superconducting scanners, even between patients. It can pull ferromagnetic objects with dangerous force. This is why controlled zones, screening questionnaires and trained staff are not bureaucracy; they are physics."
      ]
    },
    {
      "heading": "Radio pulses and relaxation",
      "body": [
        "A radio pulse at the resonant frequency tips the magnetisation away from alignment. When the pulse stops, nuclei relax back. Two time constants, called T1 and T2, describe different parts of that recovery and differ between tissues.",
        "By choosing pulse timing, radiographers emphasise different tissue contrasts. Fluid, fat, muscle and many abnormalities therefore appear with different brightness. The image is a map of magnetic behaviour, not a photograph taken with light."
      ]
    },
    {
      "heading": "Gradients: giving every signal an address",
      "body": [
        "A uniform field alone would mix signals from the whole body. Gradient coils add small, controlled field variations across space. Resonant frequency and phase then depend on position, so a computer can reconstruct slices and volumes.",
        "Switching gradients rapidly makes the loud knocking sounds of MRI. Hearing protection is standard. Faster switching can also stimulate nerves in some sequences, which scanners limit by design and protocol."
      ]
    },
    {
      "heading": "A worked example: why field strength matters",
      "body": [
        "Illustrative comparison only. Hydrogen resonance frequency rises in proportion to field strength, roughly 42.6 megahertz per tesla. At 1.5 tesla that is about 64 megahertz. At 3 tesla it is about 128 megahertz, exactly double in this simple sum.",
        "Higher field can give more signal and finer detail. It can also increase artefacts, heating concerns and implant restrictions. Stronger is a tool with trade-offs, not an automatic upgrade for every question."
      ]
    },
    {
      "heading": "Contrast agents and safety limits",
      "body": [
        "Some examinations use gadolinium-based contrast to change relaxation and highlight vessels or lesions. Contrast is a medicine with benefits and risks, screened under local rules, including kidney function and allergy history.",
        "Pacemakers, implants, aneurysm clips and metal fragments need individual assessment. Some devices are MR conditional under strict conditions; others are unsafe. Never guess. The imaging department must know exactly what is inside the body before the scan."
      ]
    },
    {
      "heading": "Functional MRI and diffusion imaging",
      "body": [
        "Functional MRI tracks blood oxygen changes linked to brain activity. It does not read thoughts, and its colourful maps are statistical comparisons between conditions, not direct pictures of neurons firing.",
        "Diffusion MRI follows water movement to infer white matter pathways. Both methods extend the same magnetic resonance physics. Their limits matter: motion, blood flow differences and analysis choices can all shape the result."
      ]
    }
  ],
  "references": [
    {
      "label": "National Institute of Biomedical Imaging and Bioengineering: MRI",
      "url": "https://www.nibib.nih.gov/science-education/science-topics/magnetic-resonance-imaging-mri"
    },
    {
      "label": "RadiologyInfo.org: Magnetic Resonance Imaging",
      "url": "https://www.radiologyinfo.org/en/info/mri"
    }
  ],
  "evidence": "Mechanism and safety framing follow NIBIB and FDA education pages checked on 2 January 2027. Field strengths are common clinical values, not a survey.",
  "limitations": "Education only. Suitability, implant safety, contrast and interpretation require the imaging service and referring clinician.",
  "faqs": [
    {
      "q": "Does MRI use radiation?",
      "a": "MRI uses radiofrequency energy and magnetic fields, not ionising radiation. That differs from X-ray and CT, which do use ionising radiation."
    },
    {
      "q": "Why is MRI so loud?",
      "a": "Gradient coils switch rapidly inside the strong magnetic field and vibrate, producing knocking sounds. Hearing protection is provided."
    },
    {
      "q": "Why must metal be removed before MRI?",
      "a": "The magnet can pull ferromagnetic objects and can affect some implants. Screening decides what is safe, conditional or unsafe."
    },
    {
      "q": "What do T1 and T2 mean?",
      "a": "They are relaxation time constants describing how hydrogen magnetisation recovers after a radio pulse. Different tissues have different values, creating contrast."
    },
    {
      "q": "Is a 3 tesla scanner always better than 1.5 tesla?",
      "a": "No. Higher field can add signal and detail but also artefacts and restrictions. The right choice depends on the clinical question and the patient."
    },
    {
      "q": "Why do I have to stay still?",
      "a": "Signals are collected over time and mapped to positions. Movement blurs or misplaces detail, just as it would in a long-exposure photograph."
    }
  ],
  "keywords": [
    "how MRI works",
    "magnetic resonance imaging",
    "MRI vs CT",
    "T1 T2 relaxation",
    "MRI safety metal"
  ]
},
{
  "slug": "how-ocean-tides-work",
  "path": "/science/earth-science/oceanography/how-ocean-tides-work/",
  "title": "How Ocean Tides Work: The Moon, the Sun and Local Coasts",
  "dek": "Tides are long ocean waves driven mainly by the Moon's uneven gravity. Coast shape decides timing and height, so local tables beat global rules.",
  "category": "Science",
  "subcategory": "Oceanography",
  "difficulty": "Beginner",
  "minutes": 9,
  "updated": "2027-01-02",
  "takeaways": [
    "The Moon's tidal pull is over twice the Sun's tidal effect.",
    "Two tidal bulges form on opposite sides of Earth.",
    "Spring tides align Sun and Moon; neap tides oppose them.",
    "Local coast shape can change range from centimetres to metres."
  ],
  "sections": [
    {
      "heading": "Quick answer: uneven gravity stretches the ocean",
      "body": [
        "Tides happen because the Moon pulls more strongly on the side of Earth facing it than on the far side. That difference, the tidal force, stretches the ocean into two bulges. Earth rotates through those bulges, so many coasts see two high tides a day.",
        "This guide is global and metric first. It does not predict water levels anywhere. For boating, fishing, coastal walking or flood safety, use official tide tables and warnings for your exact place and date."
      ],
      "table": {
        "caption": "Tide types at a glance, after NOAA guidance checked on 2 January 2027",
        "headers": [
          "Pattern",
          "What happens",
          "Typical cause"
        ],
        "rows": [
          [
            "Semi-diurnal",
            "Two high and two low tides daily",
            "Rotation through two bulges"
          ],
          [
            "Diurnal",
            "One high and one low daily",
            "Basin shape and latitude effects"
          ],
          [
            "Spring tide",
            "Larger range",
            "Sun and Moon aligned at new or full Moon"
          ],
          [
            "Neap tide",
            "Smaller range",
            "Sun and Moon at right angles at quarter Moon"
          ]
        ]
      }
    },
    {
      "heading": "Why there are two bulges, not one",
      "body": [
        "The near-side ocean is pulled toward the Moon most strongly. Earth's centre is pulled less, and the far-side ocean least of all. Relative to Earth, water therefore gathers on both the near and far sides. The far bulge is not the Moon pulling water through the planet.",
        "The Sun also raises tides. Its total gravity at Earth is far stronger than the Moon's, but it is much farther away, so its tidal difference across Earth is smaller. NOAA summarises the Moon's tidal pull as over twice the Sun's."
      ]
    },
    {
      "heading": "Spring and neap tides",
      "body": [
        "At new and full Moon, Sun, Earth and Moon are roughly aligned. Solar and lunar tidal forces add, producing spring tides with larger range. The name has nothing to do with the season; it describes water springing higher.",
        "At quarter Moons, the Sun and Moon pull at right angles. Their effects partly cancel, producing neap tides with smaller range. When spring tide coincides with the Moon at perigee, its closest approach, ranges grow further."
      ]
    },
    {
      "heading": "Why your coast breaks the simple model",
      "body": [
        "Oceans are not a uniform layer on a smooth ball. Continents block flow, shallow seas slow waves, and bays can resonate like water sloshing in a bath. The Bay of Fundy in Canada is famous for exceptionally large range from such amplification.",
        "Elsewhere, enclosed seas may have tiny astronomical tides, while wind and air pressure dominate daily changes. Storm surge is a separate hazard driven by weather. A calm spring tide and a storm surge arriving together can flood places that usually stay dry."
      ]
    },
    {
      "heading": "A worked example: timing drift",
      "body": [
        "Illustrative timing only. Because the Moon moves along its orbit while Earth rotates, high tide at many places arrives roughly 50 minutes later each day. If high tide were at 06:00 on day one, a simple estimate gives about 06:50 on day two and 07:40 on day three.",
        "Real tables differ because local response, Moon distance and declination all matter. Use the drift idea to understand why tide times march through the clock, not to plan crossing a causeway."
      ]
    },
    {
      "heading": "Tides, energy and ecosystems",
      "body": [
        "Tidal currents move sediment, nutrients and larvae. Intertidal zones, exposed at low tide and covered at high tide, support specialised species worldwide. Protecting them means respecting local access rules and wildlife guidance.",
        "Tidal energy schemes harvest currents or range where geography allows. They are predictable in a way wind and solar are not, but sites are limited and ecological effects need assessment. Predictability is valuable; it is not a licence to build anywhere."
      ]
    },
    {
      "heading": "Reading a tide table like a scientist",
      "body": [
        "A tide table gives predicted height and time for a stated datum at a stated place. Predictions come from harmonic analysis of past observations combined with astronomy. Weather can push actual water above or below prediction.",
        "Comparing prediction with observation separates astronomy from meteorology. A persistent gap during a storm is often surge or wind setup. That distinction helps forecasters warn about flooding without blaming the Moon for weather."
      ]
    }
  ],
  "references": [
    {
      "label": "NOAA: Tides",
      "url": "https://www.noaa.gov/education/resource-collections/ocean-coasts/tides"
    },
    {
      "label": "NOAA JetStream: Tides",
      "url": "https://www.noaa.gov/jetstream/ocean/tides"
    }
  ],
  "evidence": "Tidal mechanism, spring and neap definitions follow NOAA education pages checked on 2 January 2027.",
  "limitations": "Education only. Local timing, height, currents and flood risk require official local tables, charts and weather warnings.",
  "faqs": [
    {
      "q": "Why are there two high tides a day in many places?",
      "a": "Earth rotates through two tidal bulges on opposite sides of the planet, so many coasts pass through both each day."
    },
    {
      "q": "Does the Moon pull water straight up?",
      "a": "Not mainly. Tides come from the difference in lunar gravity across Earth, which stretches the ocean horizontally into bulges."
    },
    {
      "q": "What is a spring tide?",
      "a": "A tide with larger range near new or full Moon, when solar and lunar tidal forces align. It is not named for the season."
    },
    {
      "q": "What is a neap tide?",
      "a": "A tide with smaller range near quarter Moons, when Sun and Moon pull at right angles and partly cancel."
    },
    {
      "q": "Why do tide times change each day?",
      "a": "The Moon moves along its orbit as Earth rotates, so the bulge alignment reaches a coast later, often by roughly 50 minutes a day."
    },
    {
      "q": "Can this article tell me when to cross a beach safely?",
      "a": "No. Use official local tide tables, charts and warnings for your exact place, date and weather."
    }
  ],
  "keywords": [
    "how tides work",
    "spring tide neap tide",
    "tidal force Moon",
    "semi-diurnal tide",
    "Bay of Fundy tides"
  ]
},
];
