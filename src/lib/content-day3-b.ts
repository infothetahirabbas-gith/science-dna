import type { Article } from "./content-articles-1";

// Day 3 articles, 1 January 2027 (batch B: 5 articles).
export const articlesDay3B: Article[] = [
  {
    slug: "solar-eclipses-explained",
    path: "/space/astronomy/the-sun/solar-eclipses-explained/",
    title: "Solar Eclipses Explained: Total, Annular and Partial",
    dek: "A solar eclipse happens when the new Moon passes between Earth and the Sun. Total, annular and partial eclipses differ by alignment and distance.",
    category: "Space",
    subcategory: "The Sun",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2027-01-01",
    takeaways: [
      "Solar eclipses happen only at new Moon, near a lunar node.",
      "The Moon's orbit is tilted about 5 degrees to Earth's orbit.",
      "Totality is visible only from a narrow path on Earth.",
      "Never look at the Sun without certified eclipse glasses, except during brief totality.",
    ],
    sections: [
      {
        heading: "Quick answer: the Moon's shadow falls on Earth",
        body: [
          "A solar eclipse happens when the Moon passes between Earth and the Sun. The Moon must be at new Moon. Its shadow then falls on part of Earth. People inside that shadow see the Sun partly or fully covered. The exact type depends on alignment and distance.",
          "This guide serves readers in every country. Eclipse paths are local, even though the astronomy is global. A total eclipse may cross one region and miss a neighbouring country completely. Distances use kilometres first, with miles in brackets. Always check the path for your own town or city.",
        ],
        table: {
          caption: "Solar eclipse types at a glance, checked against NASA sources on 1 January 2027",
          headers: ["Type", "What you see", "Why it happens"],
          rows: [
            ["Total", "Sun fully covered, corona visible", "Moon appears large enough to cover the Sun"],
            ["Annular", "Bright ring around the Moon", "Moon is farther away and appears smaller"],
            ["Partial", "Part of the Sun covered", "Only the penumbra reaches you, or alignment is off-centre"],
            ["Hybrid", "Total in places, annular in others", "Earth's curvature changes the apparent sizes along the path"],
          ],
        },
      },
      {
        heading: "Why eclipses do not happen every month",
        body: [
          "The Moon orbits Earth about once a month. At new Moon, it sits roughly toward the Sun. Yet most months bring no solar eclipse. The Moon's orbit is tilted by about 5 degrees compared with Earth's orbit around the Sun. Usually the Moon passes above or below the Sun in the sky.",
          "Twice a year, the geometry lines up better. These periods are called eclipse seasons. The Moon crosses the plane of Earth's orbit at points called nodes. A new Moon near a node can produce a solar eclipse. That is why eclipses cluster in seasons instead of arriving monthly.",
        ],
      },
      {
        heading: "Umbra, penumbra and antumbra",
        body: [
          "The Moon casts more than one kind of shadow. The umbra is the darkest central shadow. Inside it, the Sun is fully covered during a total eclipse. The penumbra surrounds the umbra. Inside the penumbra, only part of the Sun is covered, so you see a partial eclipse.",
          "The antumbra lies beyond the tip of the umbra. It appears when the Moon is too far away to cover the Sun fully. Observers in the antumbra see an annular eclipse. The Sun forms a bright ring, sometimes called a ring of fire. That ring is still far too bright to view unprotected.",
        ],
        table: {
          caption: "The Moon's three shadows compared",
          headers: ["Shadow", "Sun's appearance", "Eclipse type"],
          rows: [
            ["Umbra", "Fully covered", "Total"],
            ["Penumbra", "Partly covered", "Partial"],
            ["Antumbra", "Bright ring remains", "Annular"],
          ],
        },
      },
      {
        heading: "How common are solar eclipses?",
        body: [
          "Earth sees between 2 and 5 solar eclipses in a year. Most years bring 2. Five in one year is rare. Yet any one place sees totality far less often. The path of totality is narrow, often only about 100 to 250 kilometres wide. That is about 60 to 155 miles.",
          "NASA's eclipse catalog lists 11,898 solar eclipses from 2000 BCE to 3000 CE. Of those, about 35.3 percent are partial. About 33.2 percent are annular. About 26.7 percent are total. About 4.8 percent are hybrid. Those shares describe the whole catalog, not any single year.",
        ],
      },
      {
        heading: "A worked example: reading the catalog shares",
        body: [
          "Take the catalog total of 11,898 eclipses. Total eclipses are about 26.7 percent of that number. Multiply 11,898 by 0.267. The result is about 3,177. So the catalog contains roughly 3,177 total eclipses across 5,000 years. This arithmetic uses the published percentage, so it is approximate.",
          "Now divide 5,000 years by about 3,177 total eclipses. The result is about 1.6 years per total eclipse somewhere on Earth. That does not mean your town gets one every 1.6 years. Most paths fall over oceans or remote land. Local waits can last centuries.",
        ],
      },
      {
        heading: "Safety: protect your eyes every time",
        body: [
          "Never look directly at the Sun without proper protection. Regular sunglasses are not enough. Use certified eclipse glasses that meet the ISO 12312-2 standard. Check them for scratches or damage before use. Supervise children closely. A camera, telescope or binoculars need a proper solar filter on the front.",
          "The only safe moment for unprotected viewing is brief totality. That is when the Moon fully covers the Sun's bright disc. As soon as bright sunlight returns, protection must go back on. During annular and partial eclipses, there is no safe unprotected moment at all. When in doubt, keep the glasses on.",
        ],
      },
      {
        heading: "What an eclipse does and does not prove",
        body: [
          "Eclipses confirm orbital mechanics with great precision. Astronomers predict paths years ahead. Totality also lets scientists study the Sun's corona, its faint outer atmosphere. The corona is normally hidden by the Sun's glare. Eclipse observations remain scientifically useful alongside space telescopes.",
          "Planning ahead makes the experience far better. Check the exact path and local times well before the day. Arrive early, because roads near the centre line can fill quickly. Watch the changing light and shadows as totality approaches. Crescent-shaped images appear through gaps in leaves. Those small details reward patience and preparation.",
          "An eclipse does not change weather in any lasting way. Temperatures can dip briefly in the shadow. Animals may react to the sudden darkness. Those are short local effects. Claims about health, luck or disasters have no scientific support.",
          "Photographers need the same care as visual observers. A solar filter belongs in front of the lens during partial phases. Only during totality can filters come off briefly. Practice the sequence before the event, because totality lasts only minutes. Missing the moment while adjusting equipment is a common regret. Simple viewing often beats complicated setups.",
        ],
      },
    ],
    references: [
      { label: "NASA Eclipse Web Site: Solar Eclipse Catalog", url: "https://eclipse.gsfc.nasa.gov/SEcat5/catalog.html" },
      { label: "NASA Science: Types of Solar Eclipses", url: "https://science.nasa.gov/eclipses/types/" },
    ],
    evidence: "Established astronomy. Eclipse types, shadows, seasons and catalog figures follow NASA sources checked on 1 January 2027. Catalog counts cover 2000 BCE to 3000 CE.",
    limitations: "General education only. Exact paths, times and durations differ for every eclipse and every locality. Always check a current NASA path map and local safety guidance before an event.",
    faqs: [
      { q: "What causes a solar eclipse?", a: "The new Moon passes between Earth and the Sun, and its shadow falls on part of Earth." },
      { q: "Why is there no eclipse every month?", a: "The Moon's orbit is tilted about 5 degrees, so it usually passes above or below the Sun. Eclipses need a new Moon near a node." },
      { q: "What is the difference between total and annular eclipses?", a: "In a total eclipse the Moon covers the Sun fully. In an annular eclipse the Moon is farther away, so a bright ring remains." },
      { q: "How many solar eclipses happen each year?", a: "Between 2 and 5 solar eclipses happen somewhere on Earth each year." },
      { q: "Is it safe to look at a solar eclipse?", a: "Only with certified eclipse glasses, except during the brief totality of a total eclipse. Partial and annular phases always need protection." },
      { q: "How wide is the path of totality?", a: "It is narrow, often about 100 to 250 kilometres wide, which is about 60 to 155 miles." },
    ],
    keywords: ["solar eclipses explained", "total annular partial eclipse", "why solar eclipses happen", "solar eclipse safety glasses"],
  },
  {
    slug: "spaced-repetition-science",
    path: "/education/learning-paths/study-guides/spaced-repetition-science/",
    title: "Spaced Repetition: The Science of Remembering More",
    dek: "Spaced repetition spreads review over time instead of cramming. Combined with retrieval practice, it helps many learners remember material for longer.",
    category: "Education",
    subcategory: "Study Guides",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2027-01-01",
    takeaways: [
      "Memory fades quickly at first, then more slowly over time.",
      "Spacing reviews out usually beats one long cramming session.",
      "Trying to recall an answer strengthens memory more than rereading.",
      "No schedule guarantees exam results for any individual learner.",
    ],
    sections: [
      {
        heading: "Quick answer: review little and often, with growing gaps",
        body: [
          "Spaced repetition means reviewing material in several short sessions spread over time. The gaps between reviews usually grow longer. You review just as you start to forget. Each successful recall makes the memory stronger. One long cramming session feels productive, but the material fades faster.",
          "This guide serves students and self-learners in every country. School systems, exam dates and term lengths differ by locality. The memory principles are shared, but your timetable must fit your own school or course. Examples use days and weeks, which work in any time zone. Adapt the schedule to your real deadlines.",
        ],
        table: {
          caption: "Spaced repetition at a glance, checked against learning science sources on 1 January 2027",
          headers: ["Idea", "What it means", "What to do"],
          rows: [
            ["Forgetting curve", "Memory drops fast, then levels off", "Review soon after first learning"],
            ["Spacing effect", "Spread practice beats massed practice", "Split review into several sessions"],
            ["Retrieval practice", "Recalling strengthens memory", "Test yourself before checking answers"],
            ["Expanding gaps", "Longer gaps suit stronger memories", "Wait longer between later reviews"],
          ],
        },
      },
      {
        heading: "The forgetting curve: Ebbinghaus in 1885",
        body: [
          "German psychologist Hermann Ebbinghaus studied his own memory in 1885. He memorised lists of nonsense syllables. Then he tested how much he retained over time. Retention fell steeply at first. The decline then slowed. This pattern is called the forgetting curve.",
          "His exact numbers came from one person and artificial material. Modern research uses richer material and many learners. The broad shape still holds. New learning is fragile at first. Timely review slows the loss. Each review can flatten the curve further.",
        ],
      },
      {
        heading: "Retrieval practice: test, do not just reread",
        body: [
          "Rereading notes feels familiar, and familiarity can fool you. Recognising a page is not the same as recalling it. Retrieval practice means pulling the answer from memory. Flashcards, practice questions and blank-page recall all count. Check the answer only after a genuine attempt.",
          "Effortful recall seems to strengthen the memory trace. Researchers at UCLA's Bjork Learning and Forgetting Lab study such desirable difficulties. Conditions that slow learning slightly can improve long-term retention. The difficulty must stay manageable. If you recall nothing at all, review the material and try again sooner.",
        ],
        table: {
          caption: "Study methods compared for long-term retention",
          headers: ["Method", "How it feels", "Typical retention"],
          rows: [
            ["Cramming in one session", "Fast and intense", "Fades quickly after the test"],
            ["Rereading notes", "Easy and familiar", "Weak recall under exam conditions"],
            ["Highlighting", "Neat and satisfying", "Little benefit on its own"],
            ["Spaced retrieval practice", "Effortful and slower", "Stronger, longer-lasting recall"],
          ],
        },
      },
      {
        heading: "A worked example: an illustrative review schedule",
        body: [
          "Here is an illustrative schedule, not a prescription. Learn a topic on Day 0. Review it on Day 1, Day 3, Day 7 and Day 16. That is 4 reviews after the first session. The gaps are 1, 2, 4 and 9 days. Each gap roughly doubles as the memory strengthens.",
          "Now count the total effort. Suppose each review takes 15 minutes. Four reviews take 4 x 15 = 60 minutes. Add a 30-minute first session. The total is 90 minutes spread over 16 days. The same 90 minutes in one cramming block usually leaves weaker memory a month later. Your ideal gaps may differ, so adjust them.",
        ],
      },
      {
        heading: "How to build your own system",
        body: [
          "Start with material worth remembering. Turn key points into questions with short answers. Keep one idea per card or question. Mix older and newer topics in each session. This mixing, called interleaving, forces you to choose the right approach. It feels harder and often works better.",
          "Paper cards work well. So do simple spreadsheets or flashcard apps. The tool matters less than the habit. Short daily sessions beat rare marathons. Track what you got wrong. Those items need shorter gaps. Items you recall easily can wait longer.",
        ],
      },
      {
        heading: "Limits: what the science does not promise",
        body: [
          "Spaced repetition improves average retention in studies. It does not guarantee any individual's exam result. Sleep, prior knowledge, teaching quality and test format all matter. Some skills need practice and feedback, not just recall. Understanding must come before memorising.",
          "Sleep deserves special mention. Memory consolidation continues during sleep after study. A late-night cramming session that steals sleep can undermine itself. Regular sleep, exercise and breaks support learning in general. Spaced repetition works best inside a healthy routine, not as a rescue trick. Small consistent sessions also reduce stress before exams.",
          "Gaps that are too long cause total forgetting. Gaps that are too short waste time. Finding your balance takes a few weeks of honest tracking. Treat published schedules as starting points. Your own recall results are the best guide for adjusting them.",
          "Teachers and course designers use the same principles. Low-stakes quizzes spread across a term give retrieval practice to a whole class. Cumulative tests revisit earlier material instead of dropping it. Students sometimes dislike the extra effort at first. Later results usually explain why the method was chosen. Effort during learning is not the same as failure.",
          "Finally, remember that forgetting is normal. A blank moment during review is information, not a verdict on ability. Shorten the gap for that item and try again. Over weeks, the pattern of wins and misses shows real progress. That visible progress keeps motivation alive far better than rereading ever did.",
          "A simple weekly rhythm keeps the system alive. Choose a fixed time, such as after breakfast or before dinner. Keep sessions short enough that starting feels easy. Review the hardest items first while attention is fresh. End by noting what to revisit next time. Consistency across weeks matters far more than any single perfect session or clever application.",
        ],
      },
    ],
    references: [
      { label: "The Learning Scientists: Spaced Practice", url: "https://www.learningscientists.org/blog/2016/7/21-1" },
      { label: "Bjork Learning and Forgetting Lab, UCLA: Research", url: "https://bjorklab.psych.ucla.edu/research/" },
    ],
    evidence: "Well-supported learning science. The forgetting curve, spacing effect and retrieval practice are established findings, checked against the sources above on 1 January 2027. The review schedule is illustrative.",
    limitations: "Average effects, not personal guarantees. Ideal gaps vary by learner, material and deadline. This guide is study education, not a promise of grades or exam outcomes.",
    faqs: [
      { q: "What is spaced repetition?", a: "It is reviewing material in short sessions spread over time, with gaps that grow as your memory strengthens." },
      { q: "What is the forgetting curve?", a: "It is the pattern, described by Ebbinghaus in 1885, where memory falls steeply at first and then more slowly." },
      { q: "Is spaced repetition better than cramming?", a: "For long-term retention, yes, in most studies. Cramming can help for an immediate test, but the material fades faster." },
      { q: "How often should I review?", a: "Start with growing gaps, such as Day 1, Day 3, Day 7 and Day 16 in the illustrative example, then adjust using your recall." },
      { q: "Do I need an app for spaced repetition?", a: "No. Paper flashcards or a simple list work. Apps only automate the scheduling." },
      { q: "Does spaced repetition guarantee good exam results?", a: "No. It improves retention on average, but results also depend on understanding, sleep, teaching and the exam itself." },
    ],
    keywords: ["spaced repetition science", "forgetting curve Ebbinghaus", "retrieval practice study method", "how to remember what you study"],
  },
  {
    slug: "history-of-the-telescope",
    path: "/explore/reference/inventions/history-of-the-telescope/",
    title: "History of the Telescope: From Galileo to Webb",
    dek: "The telescope began in the Netherlands in 1608 and reached space with Hubble and Webb. Larger apertures collect more light and reveal fainter objects.",
    category: "Explore",
    subcategory: "Inventions",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2027-01-01",
    takeaways: [
      "Hans Lippershey applied for a telescope patent in the Netherlands in 1608.",
      "Galileo improved the design in 1609 and saw Jupiter's moons in 1610.",
      "Newton built a reflecting telescope in 1668 to reduce colour fringing.",
      "Hubble launched in 1990 and Webb launched on 25 December 2021.",
    ],
    sections: [
      {
        heading: "Quick answer: four centuries of bigger, sharper eyes",
        body: [
          "The telescope turned astronomy from naked-eye watching into measured science. It began with simple lenses in the Netherlands. It grew through mirrors, photography and electronics. Today the largest telescopes sit on mountain tops and in space. Each generation sees fainter and more distant objects.",
          "This history is global. Key steps happened in the Netherlands, Italy, England and later the United States and partner countries. Sizes use metres and centimetres first, with feet and inches in brackets. Dates are calendar years unless a full launch date is given. No single country owns this story.",
        ],
        table: {
          caption: "Telescope milestones at a glance, checked against NASA sources on 1 January 2027",
          headers: ["Year", "Milestone", "Who or what"],
          rows: [
            ["1608", "Patent application for a spyglass", "Hans Lippershey, Netherlands"],
            ["1609-1610", "Improved telescope, Jupiter's moons", "Galileo Galilei, Italy"],
            ["1668", "First practical reflecting telescope", "Isaac Newton, England"],
            ["1990", "Hubble Space Telescope launched", "NASA and ESA"],
            ["2021", "James Webb Space Telescope launched", "NASA, ESA and CSA"],
          ],
        },
      },
      {
        heading: "1608 to 1610: Lippershey and Galileo",
        body: [
          "In 1608, Dutch spectacle maker Hans Lippershey applied for a patent. His device used two lenses in a tube. It made distant objects appear closer. The patent was not granted, partly because similar devices appeared at the same time. News of the invention spread quickly across Europe.",
          "Galileo Galilei heard of the device in 1609. He built improved versions with higher magnification. In 1610 he observed four moons orbiting Jupiter. He also saw mountains on the Moon and phases of Venus. Those observations challenged the idea that everything orbited Earth.",
        ],
      },
      {
        heading: "Refractors, reflectors and Herschel",
        body: [
          "Early telescopes used lenses and are called refractors. Lenses bend different colours by different amounts. That creates colour fringes around bright objects. Isaac Newton attacked the problem with a mirror instead. His reflecting telescope of 1668 used a curved metal mirror to gather light.",
          "Mirrors could be made larger than lenses. William Herschel built huge reflectors in England in the late 1700s. With them he discovered Uranus in 1781. Later reflectors used glass mirrors with reflective coatings. Most large research telescopes today are reflectors for this reason.",
        ],
        table: {
          caption: "Refracting and reflecting telescopes compared",
          headers: ["Feature", "Refractor (lenses)", "Reflector (mirrors)"],
          rows: [
            ["Light gathered by", "Front lens", "Curved primary mirror"],
            ["Colour fringing", "Common in simple designs", "Essentially none from the mirror"],
            ["Largest sizes", "Limited by lens weight and sag", "Mirrors can be segmented and huge"],
            ["Typical use today", "Small telescopes, cameras", "Most large research telescopes"],
          ],
        },
      },
      {
        heading: "A worked example: why aperture matters",
        body: [
          "Aperture means the diameter of the main lens or mirror. Light gathered grows with the area of that circle. Area scales with diameter squared. This worked example uses illustrative sizes. Compare a 10 centimetre telescope with a 20 centimetre one. The second is twice as wide.",
          "Square the ratio: 2 x 2 = 4. So the 20 centimetre telescope gathers about 4 times as much light. A 40 centimetre model gathers about 16 times as much as the 10 centimetre one. That is why astronomers chase diameter. More light means fainter objects and shorter exposures.",
        ],
      },
      {
        heading: "Hubble: astronomy above the atmosphere",
        body: [
          "Earth's atmosphere blurs starlight. Space telescopes avoid that blur. The Hubble Space Telescope launched in 1990. It orbits Earth and observes visible, ultraviolet and near-infrared light. Its mirror is 2.4 metres across, about 7.9 feet. Astronauts serviced it several times, correcting its early mirror flaw.",
          "Hubble measured the expansion of the universe more precisely. It imaged distant galaxies and star-forming regions. It also studied planets in our own solar system. Its archive remains a working scientific resource. Longevity came from servicing missions that newer telescopes may not receive.",
        ],
      },
      {
        heading: "Webb: infrared eyes on the early universe",
        body: [
          "The James Webb Space Telescope launched on 25 December 2021. Its segmented mirror is 6.5 metres across, about 21 feet. It observes mainly infrared light. Infrared passes through dust and carries light from very distant, early galaxies. A tennis-court-sized sunshield keeps its instruments cold.",
          "Webb does not orbit Earth closely like Hubble. It operates far from Earth at a gravitational balance point. That location suits its sunshield design. It also means astronaut servicing is not planned. Its discoveries extend the story that began with two lenses in a tube.",
          "Ground telescopes kept growing alongside space missions. Modern observatories use segmented mirrors, adaptive optics and sensitive electronic detectors. Adaptive optics corrects atmospheric blurring in real time with flexible mirrors. That technology narrowed the gap between ground and space for some observations. Space still wins where the atmosphere blocks the light completely. Both approaches now complement each other.",
          "Amateur telescopes follow the same physics at smaller scale. A modest reflector can show the rings of Saturn, the moons of Jupiter and bright nebulae. Dark skies matter as much as aperture for faint objects. Light pollution in cities hides much of the sky. Local astronomy clubs often share observing sites and advice. That community tradition stretches back centuries.",
          "The next generation aims larger still. Extremely large ground telescopes with mirrors tens of metres across are under construction. Their segmented designs echo the mirror of Webb, scaled up for the ground. Each leap in size has revealed objects nobody predicted. History suggests the surprises are not finished.",
          "Each era also changed who could do astronomy. Printed star charts, public observatories and later digital archives widened access. Today, survey telescopes release data that students anywhere can analyse. Citizen scientists help classify galaxies and hunt for transients in that data. The telescope began as a military spyglass. It became a shared instrument for understanding our place in the universe.",
        ],
      },
    ],
    references: [
      { label: "NASA Science: About the Hubble Space Telescope", url: "https://science.nasa.gov/mission/hubble/overview/about-hubble/" },
      { label: "NASA Science: James Webb Space Telescope", url: "https://science.nasa.gov/mission/webb/" },
    ],
    evidence: "Established history of astronomy. Dates for Lippershey, Galileo, Newton, Hubble and Webb follow standard records and NASA sources checked on 1 January 2027. The aperture example is illustrative arithmetic.",
    limitations: "A short history. Many makers, including Dutch and Italian contemporaries of Lippershey and Galileo, contributed. Radio, X-ray and gravitational-wave astronomy are outside this article's scope.",
    faqs: [
      { q: "Who invented the telescope?", a: "Hans Lippershey applied for a patent in the Netherlands in 1608. Similar devices appeared around the same time, so credit is shared." },
      { q: "What did Galileo discover with his telescope?", a: "In 1610 he saw four moons orbiting Jupiter, plus lunar mountains and the phases of Venus." },
      { q: "Why did Newton build a reflecting telescope?", a: "Mirrors avoid the colour fringing that simple lenses produce, and they can be made larger." },
      { q: "When were Hubble and Webb launched?", a: "Hubble launched in 1990. Webb launched on 25 December 2021." },
      { q: "Why does telescope size matter?", a: "Light gathered scales with diameter squared. Doubling the diameter collects about four times as much light." },
      { q: "Why put telescopes in space?", a: "Space avoids atmospheric blurring and absorption, giving sharper images and access to wavelengths blocked from the ground." },
    ],
    keywords: ["history of the telescope", "who invented the telescope", "Galileo Jupiter moons 1610", "Hubble Webb telescope history"],
  },
  {
    slug: "how-solar-panels-work",
    path: "/technology/future-technology/renewable-energy/how-solar-panels-work/",
    title: "How Solar Panels Work: Photons to Electricity",
    dek: "Solar panels turn sunlight into electricity through the photovoltaic effect. Silicon cells free electrons, and an inverter converts direct current to alternating current.",
    category: "Technology",
    subcategory: "Renewable Energy",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2027-01-01",
    takeaways: [
      "Photons from sunlight knock electrons loose in silicon cells.",
      "Panels produce direct current, and an inverter makes alternating current.",
      "Output depends on sunlight, angle, shade, temperature and panel quality.",
      "Rules, incentives and sun hours differ by country and region.",
    ],
    sections: [
      {
        heading: "Quick answer: light frees electrons, wires collect them",
        body: [
          "A solar panel converts sunlight directly into electricity. This is the photovoltaic effect. Light particles called photons strike a silicon cell. Their energy frees electrons inside the material. An internal electric field pushes those electrons one way. That flow is electric current.",
          "This explainer is global technology education. Sun hours, roof rules, grid rules and incentives differ by country, state and city. Never assume one locality's rules apply elsewhere. Power uses watts and kilowatts. Energy uses kilowatt-hours. Imperial equivalents appear where they help, such as square feet for roof area.",
        ],
        table: {
          caption: "Solar panel system at a glance, checked against US Department of Energy and EIA sources on 1 January 2027",
          headers: ["Part", "Job", "Output"],
          rows: [
            ["Solar cells", "Absorb photons, free electrons", "Direct current (DC)"],
            ["Panel", "Many cells wired together", "Higher DC voltage and power"],
            ["Inverter", "Converts DC to AC", "Alternating current for homes and grid"],
            ["Meter and grid link", "Measures use and export", "Billing depends on local rules"],
          ],
        },
      },
      {
        heading: "Inside a silicon solar cell",
        body: [
          "Most panels use silicon, the same base material as computer chips. Silicon is treated to form two layers. One layer has extra electrons. The other has spaces, called holes, where electrons fit. Where the layers meet, an electric field forms. That junction is the heart of the cell.",
          "When a photon with enough energy hits the cell, it frees an electron. The field sweeps the electron toward one side. Metal contacts collect the moving electrons. They flow through an external circuit, doing useful work. Then they return to complete the loop. No fuel burns and no parts move.",
        ],
      },
      {
        heading: "From cells to panels to usable power",
        body: [
          "One cell produces only about half a volt. Many cells are wired in series inside a panel. Their voltages add up. Panels are then combined into an array on a roof or ground mount. Glass and framing protect the cells from weather for decades.",
          "Panels produce direct current, or DC. Homes and grids use alternating current, or AC. An inverter performs that conversion. It also synchronises with the grid where connection is allowed. Batteries can store surplus energy for evening use. Whether export is paid, and how much, depends on local rules.",
        ],
        table: {
          caption: "What changes solar panel output",
          headers: ["Factor", "Effect on output", "Practical note"],
          rows: [
            ["Sunlight strength", "More sun, more power", "Clouds and winter reduce output"],
            ["Panel angle and direction", "Facing the sun helps", "Best angle depends on latitude"],
            ["Shade", "Can cut output sharply", "Even partial shade matters"],
            ["Heat", "Hot cells produce slightly less", "Airflow behind panels helps"],
            ["Dirt and snow", "Blocks light", "Rain cleans many roofs naturally"],
          ],
        },
      },
      {
        heading: "A worked example: illustrative daily energy",
        body: [
          "This worked example is illustrative, not a promise for any roof. Assume one panel rated at 400 watts. Assume the location gets 5 peak sun hours in a day. Peak sun hours compress a day's sunlight into equivalent full-strength hours. Multiply power by time to get energy.",
          "The arithmetic is 400 watts x 5 hours = 2,000 watt-hours. That equals 2 kilowatt-hours for the day. Ten such panels would give about 20 kilowatt-hours under the same assumptions. Real output is lower with shade, heat, dirt and inverter losses. Your locality's sun hours may be higher or lower.",
        ],
      },
      {
        heading: "Locality: sun, rules and incentives differ",
        body: [
          "A panel in a sunny desert region produces more than the same panel in a cloudy northern city. Latitude changes the sun's angle and day length. Seasons matter too. Winter days are shorter in both hemispheres, at opposite times of year. Local solar maps estimate this properly.",
          "Rules differ just as much. Permits, grid connection, export payments and incentives are set country by country, and often state by state. This article invents no prices and no incentive figures. Check your national energy agency and local utility for current rules. A qualified local installer can survey your roof.",
        ],
      },
      {
        heading: "Limits and honest expectations",
        body: [
          "Solar panels produce nothing at night. Output falls on cloudy days. They suit daytime demand and battery storage well. They do not remove the need for a grid or backup in most homes. Panel efficiency has improved over time, but no panel converts all sunlight to electricity.",
          "Manufacturing, transport and end-of-life recycling carry environmental costs. Those costs are real and studied openly. Over a panel's working life, generated electricity usually outweighs them in carbon terms. Exact balances depend on locality, grid mix and panel type. Claims should always name those conditions.",
          "Maintenance is usually simple. Panels have no moving parts to oil or replace. Rain washes away much dust in many climates. Dry, dusty regions may need occasional cleaning. Inverters typically need replacement sooner than panels do. A local installer can advise on checks suited to your locality and roof type.",
          "Safety and standards matter during installation. Roof work and electrical wiring carry real risks. Certified equipment and qualified installers reduce those risks. Grid-connected systems must stop exporting during power cuts. That protects repair crews working on lines. Local electrical codes set these requirements, and they differ between countries.",
          "Solar technology also serves places far from grids. Small systems power lights, phones and water pumps in remote communities. Satellites and space stations rely on solar arrays too. The same photovoltaic effect works in orbit, above clouds and weather. From rooftops to spacecraft, the basic physics stays identical.",
          "Looking ahead, researchers work on new cell materials and tandem designs. Layering materials that absorb different colours of light can raise efficiency. Cheaper manufacturing matters as much as laboratory records. Recycling methods for old panels are improving too. Progress is steady rather than magical. That steady progress is why solar power keeps spreading across very different localities worldwide.",
        ],
      },
    ],
    references: [
      { label: "US Department of Energy: Solar Photovoltaic Cell Basics", url: "https://www.energy.gov/eere/solar/solar-photovoltaic-cell-basics" },
      { label: "US Energy Information Administration: Photovoltaics and Electricity", url: "https://www.eia.gov/energyexplained/solar/photovoltaics-and-electricity.php" },
    ],
    evidence: "Established energy technology. The photovoltaic effect, silicon cell structure and inverter role follow US Department of Energy and EIA sources checked on 1 January 2027. The daily energy example is labelled illustrative.",
    limitations: "General education, not installation or financial advice. Output, prices, incentives and grid rules vary by locality and change over time. Verify current local rules before any purchase.",
    faqs: [
      { q: "How do solar panels generate electricity?", a: "Photons free electrons in silicon cells, and an internal electric field drives them through a circuit as direct current." },
      { q: "Why do solar panels need an inverter?", a: "Panels produce direct current, while homes and grids use alternating current. The inverter converts one to the other." },
      { q: "How much energy does one panel make in a day?", a: "It depends on rating and sun hours. Illustratively, a 400 watt panel over 5 peak sun hours makes about 2 kilowatt-hours." },
      { q: "Do solar panels work on cloudy days?", a: "Yes, but output falls because less sunlight reaches the cells. They produce nothing at night." },
      { q: "Does shade really matter?", a: "Yes. Even partial shade can cut output sharply, so panel placement should avoid shadows where possible." },
      { q: "Are solar incentives the same everywhere?", a: "No. Incentives, export payments and grid rules differ by country and region. Check your local energy agency and utility." },
    ],
    keywords: ["how solar panels work", "photovoltaic effect explained", "solar panel inverter DC AC", "peak sun hours kilowatt-hours"],
  },
  {
    slug: "international-space-station-explained",
    path: "/space/exploration/human-spaceflight/international-space-station-explained/",
    title: "International Space Station: Orbit, Crew and Science",
    dek: "The International Space Station has hosted people continuously since November 2000. It orbits about 400 kilometres up at roughly 28,000 kilometres per hour.",
    category: "Space",
    subcategory: "Human Spaceflight",
    difficulty: "Beginner",
    minutes: 8,
    updated: "2027-01-01",
    takeaways: [
      "The first module, Zarya, launched on 20 November 1998.",
      "People have lived aboard continuously since November 2000.",
      "It orbits about 400 kilometres up, roughly every 90 minutes.",
      "Partners are NASA, Roscosmos, ESA, JAXA and the Canadian Space Agency.",
    ],
    sections: [
      {
        heading: "Quick answer: a laboratory falling around Earth",
        body: [
          "The International Space Station, or ISS, is a crewed research laboratory in low Earth orbit. It does not float beyond gravity. It falls toward Earth while moving sideways so fast that it keeps missing. That continuous fall is why crews feel weightless. The station circles Earth roughly every 90 minutes.",
          "This guide is global space education. The station passes over many countries, and viewing times depend on your locality. Altitude uses kilometres first, with miles in brackets. Speed uses kilometres per hour. Check a local pass predictor for sightings from your town or city.",
        ],
        table: {
          caption: "International Space Station at a glance, checked against NASA and ESA sources on 1 January 2027",
          headers: ["Fact", "Approximate value", "Note"],
          rows: [
            ["First module launched", "20 November 1998", "Zarya, launched from Kazakhstan"],
            ["Continuous crew since", "November 2000", "Expedition 1 arrived that month"],
            ["Altitude", "About 400 km (250 miles)", "Adjusted over time to counter drag"],
            ["Speed", "About 28,000 km/h", "Roughly 17,500 miles per hour"],
            ["Orbit period", "About 90 minutes", "About 16 sunrises per day"],
          ],
        },
      },
      {
        heading: "Built in orbit, module by module",
        body: [
          "The station was assembled in space. Its first module, Zarya, launched on 20 November 1998. Zarya provided early power and propulsion. The Unity connecting node followed weeks later. Piece by piece, laboratories, airlocks, radiators and solar arrays were added. Visiting spacecraft delivered crew and cargo throughout.",
          "No single rocket could launch the finished station. Assembly needed many launches over years. Robotic arms helped move and attach large parts. Spacewalks connected cables and equipment. The result is the largest human-made object in orbit. Its solar arrays span roughly the length of a football field.",
        ],
      },
      {
        heading: "Partners and crew",
        body: [
          "Five space agencies operate the station together. They are NASA of the United States, Roscosmos of Russia, ESA of Europe, JAXA of Japan and the CSA of Canada. Each partner contributes modules, crew, cargo flights or robotics. Canada's robotic arm is a well-known example.",
          "Crews usually stay for months at a time. They rotate through visiting spacecraft. Crew size has varied as visiting vehicles changed. Astronauts exercise daily to protect bones and muscles. Weightlessness weakens both without countermeasures. Medical monitoring is part of station life.",
        ],
        table: {
          caption: "The five ISS partner agencies",
          headers: ["Agency", "Country or region", "Known contribution"],
          rows: [
            ["NASA", "United States", "Laboratories, crew and cargo flights"],
            ["Roscosmos", "Russia", "Early modules, crew transport history"],
            ["ESA", "Europe", "Columbus laboratory, cargo vehicles"],
            ["JAXA", "Japan", "Kibo laboratory, cargo vehicles"],
            ["CSA", "Canada", "Canadarm2 robotic arm"],
          ],
        },
      },
      {
        heading: "A worked example: distance travelled each day",
        body: [
          "This worked example uses approximate figures. The station travels at about 28,000 kilometres per hour. Multiply by 24 hours in a day. The arithmetic is 28,000 x 24 = 672,000. So the station covers roughly 672,000 kilometres per day. That is about 417,000 miles.",
          "Check it another way. One orbit takes about 90 minutes. A day holds 24 x 60 = 1,440 minutes. Divide 1,440 by 90 to get 16 orbits. Sixteen sunrises and sunsets per day follow from that. Both routes agree because they use the same approximate orbit.",
        ],
      },
      {
        heading: "Science that needs weightlessness",
        body: [
          "Microgravity changes how fluids, flames and crystals behave. Experiments aboard the station study those differences. Research covers human health, materials, biology and Earth observation. Results feed back into medicine and industry on Earth. Some studies prepare for longer missions to the Moon and Mars.",
          "The station also tests life-support systems. Water recycling is a key example. Crews recycle most of their water aboard. Closed-loop systems like that matter for deep-space travel. Every litre launched from Earth costs money and mass. Recycling reduces both.",
        ],
      },
      {
        heading: "Seeing it, and its eventual retirement",
        body: [
          "From the ground, the station can appear as a bright, steady moving light. It shines by reflected sunlight. Best views come near dawn or dusk, when your sky is dark but the station is sunlit. It crosses the sky in a few minutes. No telescope is needed for a sighting.",
          "The station will not orbit forever. Thin air at its altitude slowly drags it down. Partners plan an eventual controlled retirement into a remote ocean area. Timelines and successor stations remain under discussion. Until then, it remains humanity's longest-running outpost in space.",
          "Daily life aboard follows a tight schedule. Crew members maintain equipment, run experiments and exercise. They eat packaged and rehydrated food, with fresh supplies arriving on cargo flights. Sleep quarters are small private nooks. Communication with family and mission control is regular. Weekends exist, though emergencies ignore the calendar.",
          "The station also serves as a test bed for exploration. Systems for air, water and waste are proven over years, not weeks. Radiation exposure is monitored carefully. Lessons from station operations shape designs for lunar and Mars missions. Long-duration experience cannot be gained any other way. Every expedition adds to that record.",
          "International cooperation is the quiet achievement of the station. Hardware built on different continents works as one machine. Crews train together across languages and cultures. Agreements have survived political strain because the work is shared. That model informs plans for future stations. Science, not symbolism alone, keeps partners at the table.",
          "For students, the station offers a living classroom. Experiments designed by schools have flown aboard. Crew members answer questions from classrooms in many countries. Those links turn abstract physics into something visible overhead. A bright pass on a clear evening can start a lasting interest. Few lessons connect locality and orbit so directly.",
          "That visibility is part of its value. Many people first notice the station as a silent moving star. Learning that people live aboard changes the sight completely. It becomes a reminder of cooperation, engineering and curiosity, passing overhead roughly every ninety minutes.",
        ],
      },
    ],
    references: [
      { label: "NASA: International Space Station", url: "https://www.nasa.gov/international-space-station/" },
      { label: "ESA: International Space Station", url: "https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/International_Space_Station" },
    ],
    evidence: "Established spaceflight facts. Launch date, continuous crew, altitude, speed and partners follow NASA and ESA sources checked on 1 January 2027. Speed and distance figures are labelled approximate.",
    limitations: "General education. Altitude, crew size and visiting vehicles change over time. Viewing times depend on locality and date. Retirement plans may change as partners agree details.",
    faqs: [
      { q: "When was the International Space Station launched?", a: "Its first module, Zarya, launched on 20 November 1998. Assembly continued for years afterward." },
      { q: "How long have people lived on the ISS?", a: "Continuously since November 2000, when the first long-duration crew arrived." },
      { q: "How high and fast is the ISS?", a: "About 400 kilometres up, roughly 250 miles, travelling at about 28,000 kilometres per hour." },
      { q: "How many sunrises do crews see each day?", a: "About 16, because the station orbits roughly every 90 minutes." },
      { q: "Which agencies run the ISS?", a: "NASA, Roscosmos, ESA, JAXA and the Canadian Space Agency operate it together." },
      { q: "Can I see the ISS from the ground?", a: "Yes. Near dawn or dusk it can appear as a bright steady light crossing the sky in a few minutes." },
    ],
    keywords: ["international space station explained", "ISS orbit speed altitude", "how long people on ISS", "ISS partner agencies"],
  },
];
