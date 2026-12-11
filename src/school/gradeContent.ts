export type DiscoveryGrade = 6 | 7 | 8 | 9 | 10;
export type GradeScenario = {
  id: string;
  title: string;
  story: string;
  icon: string;
  options: { text: string; gains: number[] }[];
  hinglish: { title: string; story: string; options: string[] };
};
function scenario(
  id: string,
  title: string,
  story: string,
  options: string[],
  hiTitle = title,
  hiStory = story,
  hiOptions = options,
): GradeScenario {
  // Logical investigation / resource planning / creative human-centred action.
  const gains = [
    [14, 0, 0, 14, 0, 3],
    [4, 0, 14, 0, 3, 10],
    [0, 12, 0, 0, 14, 5],
  ];
  return {
    id,
    title,
    story,
    icon: id.split("-").at(-1)!,
    options: options.map((text, i) => ({ text, gains: gains[i] })),
    hinglish: { title: hiTitle, story: hiStory, options: hiOptions },
  };
}
export const gradeDecks: Record<
  DiscoveryGrade,
  { level: number; focus: string; scenarios: GradeScenario[] }
> = {
  6: {
    level: 1,
    focus: "Wonder, Observation & Pattern Logic",
    scenarios: [
      scenario(
        "g6-01",
        "Where will the little robot turn?",
        "A toy robot repeats forward, forward, right. You want to guess its next move.",
        [
          "Lay arrow cards on the floor and trace the pattern.",
          "Count how many cards we need before starting.",
          "Draw a colourful map and explain it to a friend.",
        ],
        "Chhota robot kidhar mudega?",
        "Robot do kadam aage, phir right jaata hai. Agla move kaise samjhoge?",
        [
          "Arrow cards laga kar pattern check karunga.",
          "Pehle ginunga kitne cards chahiye.",
          "Rang-biranga map bana kar dost ko samjhaunga.",
        ],
      ),
      scenario(
        "g6-02",
        "Plan a ₹500 picnic.",
        "Five friends have ₹500 for snacks and water. How would you begin?",
        [
          "Sort the items and compare packet sizes.",
          "Make a simple list so everyone gets a fair share.",
          "Ask what everyone likes and draw a picnic menu.",
        ],
        "₹500 ki picnic plan karo.",
        "Paanch doston ke snacks aur paani ke liye ₹500 hain. Shuru kaise karoge?",
        [
          "Packets ka size aur samaan compare karunga.",
          "List banaunga taaki sabko barabar mile.",
          "Sabki pasand poochh kar picnic menu banaunga.",
        ],
      ),
      scenario(
        "g6-03",
        "Why is the balcony plant drooping?",
        "One plant droops at noon while the one in shade looks happy. What would you try?",
        [
          "Check soil and shade, changing one thing at a time.",
          "Plan a small watering rota with a measured cup.",
          "Make a picture diary of the plants each day.",
        ],
        "Balcony ka paudha udaas kyun hai?",
        "Dhoop wala paudha jhuk gaya, chhaon wala theek hai. Kya try karoge?",
        [
          "Mitti aur chhaon ko ek-ek karke check karunga.",
          "Ek cup se paani dene ki baari banaunga.",
          "Roz dono paudhon ki picture diary banaunga.",
        ],
      ),
      scenario(
        "g6-04",
        "Make a game from old boxes.",
        "Your class has cardboard, bottle caps and string. How will you make a new game?",
        [
          "Test which ramp makes a cap travel farthest.",
          "Share the materials fairly between teams.",
          "Invent a story and paint the game board.",
        ],
        "Purane dabbon se game banao.",
        "Cardboard, dhakkan aur dhaaga mila hai. Naya game kaise banaoge?",
        [
          "Kaunsi dhalan par dhakkan door jaata hai, test karunga.",
          "Samaan teams mein barabar baantunga.",
          "Kahaani aur rangon se game board banaunga.",
        ],
      ),
      scenario(
        "g6-05",
        "Help a friend find the reading corner.",
        "The classroom has a new reading corner, but visitors keep missing it.",
        [
          "Follow the route and spot where people get lost.",
          "Organise books so the corner is easy to use.",
          "Draw a friendly sign and welcome visitors.",
        ],
        "Reading corner dhoondhne mein madad karo.",
        "Naya reading corner visitors ko mil nahi raha. Tum kya karoge?",
        [
          "Raasta chal kar dekhunga confusion kahan hai.",
          "Kitabein aasaan tareeke se lagaunga.",
          "Friendly sign bana kar sabka welcome karunga.",
        ],
      ),
    ],
  },
  7: {
    level: 2,
    focus: "Two-Step Cause & Effect",
    scenarios: [
      scenario(
        "g7-01",
        "The shop sold more but earned less.",
        "A shop sold extra notebooks after a discount, yet kept less money after costs. What next?",
        [
          "Compare cost per notebook before and after the discount.",
          "Build a two-step cost-and-sales budget.",
          "Ask shoppers why they chose the new offer.",
        ],
        "Zyada sales, par kam bachat?",
        "Discount ke baad notebooks zyada bike, par kharch ke baad paisa kam bacha. Ab?",
        [
          "Har notebook ka cost pehle aur baad mein compare karunga.",
          "Cost aur sales ka do-step budget banaunga.",
          "Customers se offer chunne ki wajah poochhunga.",
        ],
      ),
      scenario(
        "g7-02",
        "Is that viral headline real?",
        "A message says school closes tomorrow, but it has no date or source.",
        [
          "Check the original notice and its date.",
          "Plan a class check-before-sharing routine.",
          "Write a calm reply asking everyone to verify first.",
        ],
        "Viral headline sach hai?",
        "Message mein kal school band likha hai, par date aur source nahi hai.",
        [
          "Original notice aur uski date check karunga.",
          "Share karne se pehle checking routine banaunga.",
          "Sabko verify karne ke liye shaant reply likhunga.",
        ],
      ),
      scenario(
        "g7-03",
        "The school water tank keeps leaking.",
        "The tank fills, then water spills because nobody notices the rising level.",
        [
          "Trace filling and overflow to find when a sensor should react.",
          "Estimate wasted water and plan a checking rota.",
          "Make a clear warning sign for the tank team.",
        ],
        "Tank se paani phir beh gaya!",
        "Tank bharne ke baad paani girta hai kyunki level koi nahi dekhta.",
        [
          "Filling aur overflow dekh kar sensor ka time sochunga.",
          "Waste ginkar checking ki baari banaunga.",
          "Tank team ke liye clear warning sign banaunga.",
        ],
      ),
      scenario(
        "g7-04",
        "Get everyone onto the class bus.",
        "A slow queue and a missing name list delay your outing. Which approach suits you?",
        [
          "Observe the queue and test a better boarding order.",
          "Check the list and divide boarding jobs.",
          "Explain one friendly boarding rule to everyone.",
        ],
        "Class bus ko time par chalao.",
        "Slow queue aur missing list se outing late ho rahi hai.",
        [
          "Queue dekh kar naya boarding order test karunga.",
          "List check karke boarding ke kaam baantunga.",
          "Sabko ek friendly boarding rule samjhaunga.",
        ],
      ),
      scenario(
        "g7-05",
        "The library lost its labels.",
        "Books return to the wrong shelves, so the next reader cannot find them.",
        [
          "Find the two most often confused categories.",
          "Plan labels that fit the available printing budget.",
          "Create picture labels and ask classmates to test them.",
        ],
        "Library ke labels kho gaye.",
        "Galat shelf par kitab jaati hai aur agle reader ko milti nahi.",
        [
          "Sabse zyada confuse hone wali do categories dhoondhunga.",
          "Printing budget ke hisaab se labels plan karunga.",
          "Picture labels bana kar classmates se test karwaunga.",
        ],
      ),
    ],
  },
  8: {
    level: 3,
    focus: "Systems, Data & Design Thinking",
    scenarios: [
      scenario(
        "g8-01",
        "Read your city’s air-and-rain chart.",
        "Three days show changing rain and dust readings. Your class wants a safer outdoor activity plan.",
        [
          "Compare readings and check whether one pattern repeats.",
          "Plan activity times and resources around the data.",
          "Turn the chart into a simple public notice.",
        ],
        "Shehar ka rain aur dust chart padho.",
        "Teen din ke rain aur dust readings se outdoor activity plan banana hai.",
        [
          "Readings compare karke repeat hota pattern check karunga.",
          "Data ke hisaab se time aur samaan plan karunga.",
          "Chart se ek aasaan public notice banaunga.",
        ],
      ),
      scenario(
        "g8-02",
        "Fix the app button nobody understands.",
        "Students tap Delete instead of Save because two app buttons look alike.",
        [
          "Test button positions and record accidental taps.",
          "Compare the time and cost of two redesigns.",
          "Sketch clear labels and watch classmates try them.",
        ],
        "App mein galat button dab raha hai!",
        "Save aur Delete ek jaise dikhte hain, isliye galti ho rahi hai.",
        [
          "Button ki jagah badal kar wrong taps ginunga.",
          "Do redesign ka time aur cost compare karunga.",
          "Clear labels sketch karke classmates ko use karte dekhunga.",
        ],
      ),
      scenario(
        "g8-03",
        "Unclog the school-fest snack stall.",
        "Orders arrive quickly, but payment and collection share one narrow queue.",
        [
          "Map each step and test separate collection.",
          "Balance helpers, stock and the stall budget.",
          "Design signs that make the route obvious.",
        ],
        "Fest stall ki bheed suljhao.",
        "Payment aur collection ek queue mein hain, isliye line ruk rahi hai.",
        [
          "Har step map karke alag collection test karunga.",
          "Helpers, stock aur budget balance karunga.",
          "Aise signs banaunga jo raasta clear kar dein.",
        ],
      ),
      scenario(
        "g8-04",
        "Lights are on in an empty corridor.",
        "A motion sensor wants the lights off, but an emergency drill needs them on.",
        [
          "List both rules and decide which must take priority.",
          "Estimate energy use without weakening safety.",
          "Create a clear emergency override sign.",
        ],
        "Khaali corridor ki lights jal rahi hain.",
        "Motion sensor light band chahta hai, par emergency drill mein light chahiye.",
        [
          "Dono rules likh kar safety ki priority decide karunga.",
          "Safety ghataaye bina energy use ginoonga.",
          "Emergency override ka clear sign banaunga.",
        ],
      ),
      scenario(
        "g8-05",
        "Design a park that works for everyone.",
        "A proposed park has shade but no step-free path or drinking-water plan.",
        [
          "Map heat, movement and water points together.",
          "Compare the upkeep costs of two layouts.",
          "Ask different visitors to test a paper model.",
        ],
        "Sabke liye park design karo.",
        "Park mein chhaon hai, par aasaan raasta aur paani ka plan nahi.",
        [
          "Heat, chalne ke raaste aur paani ko saath map karunga.",
          "Do layouts ke maintenance cost compare karunga.",
          "Alag visitors se paper model test karwaunga.",
        ],
      ),
    ],
  },
  9: {
    level: 4,
    focus: "Multi-Variable Prototyping",
    scenarios: [
      scenario(
        "g9-01",
        "Do savings really beat rising prices?",
        "A savings balance grows 8%, while the price of your project materials rises 6%. How will you compare?",
        [
          "Model both growth factors instead of subtracting rupees blindly.",
          "Compare real buying power and a revised savings plan.",
          "Explain the trade-off using a clear infographic.",
        ],
      ),
      scenario(
        "g9-02",
        "Plan a disaster-relief supply route.",
        "A short road floods often; a longer route has a weight-limited bridge. Supplies must arrive safely.",
        [
          "Combine rainfall, route time and bridge limits in a model.",
          "Allocate fuel, food and vehicle capacity within budget.",
          "Interview local volunteers and explain a fair delivery plan.",
        ],
      ),
      scenario(
        "g9-03",
        "A useful app asks for too much data.",
        "A study app wants location and your contact list to offer reminders. What would you prototype?",
        [
          "Test a local reminder that works without those permissions.",
          "Compare the costs of a privacy-preserving business model.",
          "Write a consent screen that explains a genuine choice.",
        ],
      ),
      scenario(
        "g9-04",
        "Cool the classroom without wasting water.",
        "You can add roof shade, fans or a water-based cooler, but electricity and water are limited.",
        [
          "Measure temperature and resource use for two prototypes.",
          "Build a cost model including maintenance.",
          "Gather comfort feedback and explain the design trade-offs.",
        ],
      ),
      scenario(
        "g9-05",
        "Choose a fair water-sharing plan.",
        "Two neighbourhoods share a tank, but demand and leak rates differ. Which first step appeals to you?",
        [
          "Model daily flow and detect losses using measurements.",
          "Compare repair cost against water saved.",
          "Hold a discussion and design understandable sharing rules.",
        ],
      ),
    ],
  },
  10: {
    level: 5,
    focus: "Pre-Stream Roleplay Simulation",
    scenarios: [
      scenario(
        "g10-01",
        "Lead a mobile health-camp decision.",
        "Your team must bring safe screening to a village with limited funds and language barriers.",
        [
          "Investigate test accuracy and safe screening procedures.",
          "Model transport, staffing and per-person costs.",
          "Design clear consent and trustworthy health communication.",
        ],
      ),
      scenario(
        "g10-02",
        "Decide whether a student venture should grow.",
        "A solar-lamp startup has promising sales, but battery failures and refund requests are rising.",
        [
          "Test battery reliability and redesign the failure point.",
          "Audit cash flow, warranty cost and the growth plan.",
          "Interview users and design a fair refund policy.",
        ],
      ),
      scenario(
        "g10-03",
        "Respond to a misleading public claim.",
        "An online campaign uses a dramatic graph to sell an untested “clean water” device.",
        [
          "Examine the measurement method and run controlled tests.",
          "Check pricing claims and the incentives behind the sales.",
          "Investigate sources and communicate consumer rights.",
        ],
      ),
      scenario(
        "g10-04",
        "Approve a safer town footbridge.",
        "A footbridge proposal must balance load safety, public money and access for all residents.",
        [
          "Model loads, materials and a testable safety margin.",
          "Compare lifecycle costs and the funding plan.",
          "Consult residents and defend an accessible route.",
        ],
      ),
      scenario(
        "g10-05",
        "Set the rules for an AI study helper.",
        "A school AI tool could save time but may give wrong explanations or expose student data.",
        [
          "Evaluate its errors, data handling and technical safeguards.",
          "Plan a sustainable service with transparent costs.",
          "Create a fair-use policy and a process to challenge bad advice.",
        ],
      ),
    ],
  },
};
export type BrainPuzzle = {
  title: string;
  question: string;
  options: string[];
  correct: number;
  hint: string;
};
export const gradePuzzles: Record<DiscoveryGrade, BrainPuzzle[]> = {
  6: [
    {
      title: "Robot arrow trail",
      question:
        "The robot repeats ↑ ↑ →. Its moves are ↑ ↑ → ↑ ↑ … What comes next?",
      options: ["→", "↓", "↑"],
      correct: 0,
      hint: "Repeat the same three-arrow block.",
    },
    {
      title: "Picnic shares",
      question:
        "Five friends split a ₹500 picnic budget equally. How much is each share?",
      options: ["₹50", "₹100", "₹250"],
      correct: 1,
      hint: "Divide 500 by five friends.",
    },
    {
      title: "A fair plant check",
      question:
        "To see if shade helps one kind of plant, what should you change in a fair test?",
      options: [
        "Only the shade",
        "Shade, soil and water together",
        "Only its name",
      ],
      correct: 0,
      hint: "Change just one thing; keep the other conditions similar.",
    },
  ],
  7: [
    {
      title: "Shopkeeper’s two steps",
      question:
        "A shop buys a notebook for ₹40 and sells it for ₹50, spending ₹3 on wrapping. Profit?",
      options: ["₹10", "₹7", "₹13"],
      correct: 1,
      hint: "Subtract both buying and wrapping costs from the selling price.",
    },
    {
      title: "Headline detective",
      question:
        "A dramatic school-closure post has no date. What is the best two-step check?",
      options: [
        "Count likes and forward it",
        "Check the official notice and its date",
        "Ask if the picture is colourful",
      ],
      correct: 1,
      hint: "Popularity is not a source; an old notice can also mislead.",
    },
    {
      title: "Tank balance",
      question:
        "A tank gains 10 litres each minute but leaks 3 litres each minute. Net gain after 2 minutes?",
      options: ["7 L", "14 L", "20 L"],
      correct: 1,
      hint: "First find 10 − 3, then multiply by two.",
    },
  ],
  8: [
    {
      title: "Chart detective",
      question:
        "Dust readings are 80, 50, 30 while rain rises 0, 5, 10 mm. What can you safely say?",
      options: [
        "Rain always removes all dust",
        "In this small chart, more rain goes with lower dust",
        "Dust creates rain",
      ],
      correct: 1,
      hint: "Describe the observed association; three points do not prove a universal cause.",
    },
    {
      title: "Button-layout test",
      question:
        "A Save button is mistaken for Delete. Which test gives useful design evidence?",
      options: [
        "Watch 10 users complete the same task in each layout",
        "Ask only the designer which looks nicer",
        "Change five unrelated screens at once",
      ],
      correct: 0,
      hint: "Compare the same task and observe actual mistakes.",
    },
    {
      title: "Queue bottleneck",
      question:
        "A stall takes 20 orders/minute but collects payment for only 12/minute. What limits the whole system?",
      options: [
        "Ordering at 20/minute",
        "Payment at 12/minute",
        "The colour of the menu",
      ],
      correct: 1,
      hint: "The slowest step constrains the flow.",
    },
  ],
  9: [
    {
      title: "Savings versus inflation",
      question:
        "₹1,000 savings grow 10% each year for 2 years. A ₹1,000 item rises 5% each year for 2 years. Money left after buying it?",
      options: ["₹107.50", "₹100", "₹210"],
      correct: 0,
      hint: "Savings: 1,000 × 1.10² = ₹1,210. Item: 1,000 × 1.05² = ₹1,102.50. Compare the two.",
    },
    {
      title: "Relief-route capacity",
      question:
        "Route A takes 20 min but its 500 kg bridge cannot carry your 700 kg loaded vehicle. Route B takes 35 min with a 1,000 kg limit. Safe choice?",
      options: [
        "A, because it is faster",
        "B, because both time and load limits matter",
        "Either route",
      ],
      correct: 1,
      hint: "A time saving does not cancel a hard safety constraint.",
    },
    {
      title: "Minimum data design",
      question:
        "An offline reminder only needs a local time. Which data request is easiest to justify?",
      options: [
        "All contacts and live location",
        "A local reminder time only",
        "A friend’s phone number",
      ],
      correct: 1,
      hint: "Collect only what the feature actually needs.",
    },
  ],
  10: [
    {
      title: "Screening evidence",
      question:
        "A test detects 90 of 100 known positive samples. What does this alone establish?",
      options: [
        "90% sensitivity in that sample",
        "90% accuracy in every population",
        "That there are no false positives",
      ],
      correct: 0,
      hint: "Sensitivity describes detection among actual positive samples; you need negatives to assess false positives.",
    },
    {
      title: "Venture break-even",
      question:
        "Fixed costs ₹2,000, variable cost ₹30 per item, selling price ₹50. Break-even units?",
      options: ["40", "100", "200"],
      correct: 1,
      hint: "Each unit contributes ₹20 toward the fixed ₹2,000.",
    },
    {
      title: "Policy and evidence",
      question:
        "A school AI pilot helps some students but exposes private notes. Best next step?",
      options: [
        "Launch for everyone immediately",
        "Pause unsafe sharing, fix consent/data handling, then reassess evidence",
        "Ignore privacy if marks rise",
      ],
      correct: 1,
      hint: "Evaluate benefits and safeguards together; an average gain does not erase rights.",
    },
  ],
};
export function discoveryGrade(grade: number): DiscoveryGrade {
  return grade >= 6 && grade <= 10 ? (grade as DiscoveryGrade) : 10;
}
