import {
  topicKey,
  type LocalText,
  type VisualKind,
  type VisualLesson,
} from "./visualLessonModel";
const t = (en: string, hi: string): LocalText => ({ en, hi });
type Pair = [string, string];
function lesson(
  kind: VisualKind,
  title: Pair,
  labels: [Pair, Pair, Pair],
  steps: [Pair, Pair, Pair],
  analogies: [Pair, Pair, Pair],
  question: Pair,
  options: [Pair, Pair, Pair],
  correct: number,
  explain: Pair,
): VisualLesson {
  return {
    kind,
    title: t(...title),
    labels: labels.map((x) => t(...x)) as VisualLesson["labels"],
    steps: steps.map((x, i) => ({
      title: t(...labels[i]),
      explanation: t(...x),
      analogy: t(...analogies[i]),
    })) as VisualLesson["steps"],
    quiz: {
      question: t(...question),
      options: options.map((x) => t(...x)) as VisualLesson["quiz"]["options"],
      correct,
      explanation: t(...explain),
    },
  };
}
export const cachedLessons: Record<VisualKind, VisualLesson> = {
  plant: lesson(
    "plant",
    ["How a plant makes food", "Paudha apna food kaise banata hai"],
    [
      ["Light", "Roshni"],
      ["Leaf factory", "Patte ki factory"],
      ["Food & oxygen", "Food aur oxygen"],
    ],
    [
      [
        "Leaves absorb light using chlorophyll. Roots take up water, and carbon dioxide enters leaves through tiny pores.",
        "Patte chlorophyll se light lete hain. Roots water leti hain aur chhote pores se carbon dioxide andar aati hai.",
      ],
      [
        "Light energy helps convert water and carbon dioxide into sugars. This process is photosynthesis.",
        "Light energy water aur carbon dioxide se sugar banane mein madad karti hai. Isse photosynthesis kehte hain.",
      ],
      [
        "Sugars help the plant grow; oxygen is released. Sunlight supplies energy, not material food.",
        "Sugar se paudha badhta hai; oxygen release hoti hai. Sunlight energy deti hai, ready-made food nahi.",
      ],
    ],
    [
      [
        "Think of sunlight as power for a kitchen.",
        "Sunlight ko kitchen ki power samjho.",
      ],
      [
        "The leaf is a tiny kitchen using water and carbon dioxide as ingredients.",
        "Patta chhota kitchen hai; water aur carbon dioxide ingredients hain.",
      ],
      [
        "Sugar is the food made in that kitchen.",
        "Us kitchen mein bani sugar hi food hai.",
      ],
    ],
    [
      "Which supplies energy for photosynthesis?",
      "Photosynthesis ki energy kahan se aati hai?",
    ],
    [
      ["Sunlight", "Sunlight"],
      ["Soil grains", "Mitti ke daane"],
      ["Plastic", "Plastic"],
    ],
    0,
    [
      "Light supplies energy; water and carbon dioxide supply the ingredients.",
      "Light energy deti hai; water aur carbon dioxide ingredients dete hain.",
    ],
  ),
  circuit: lesson(
    "circuit",
    [
      "Why a bulb needs a complete circuit",
      "Bulb ko complete circuit kyun chahiye",
    ],
    [
      ["Cell", "Cell"],
      ["Closed path", "Poora raasta"],
      ["Bulb", "Bulb"],
    ],
    [
      [
        "A cell provides a potential difference between its terminals. Use only low-voltage classroom cells with adult supervision.",
        "Cell ke terminals mein potential difference hota hai. Sirf low-voltage classroom cell adult supervision mein use karo.",
      ],
      [
        "Connecting both terminals through wires and the bulb creates a closed conducting path. A gap stops steady current.",
        "Dono terminals ko wire aur bulb se jodne par closed conducting path banta hai. Gap se steady current rukta hai.",
      ],
      [
        "Current through the bulb transfers electrical energy into light and heat. Never experiment with wall sockets.",
        "Bulb mein current electrical energy ko light aur heat mein badalta hai. Wall socket par experiment kabhi mat karo.",
      ],
    ],
    [
      [
        "The cell is like a pump providing a push.",
        "Cell ko push dene wale pump jaisa samjho.",
      ],
      [
        "A complete loop is like a circular track with no missing bridge.",
        "Complete loop aise track jaisa hai jiska koi bridge missing nahi.",
      ],
      [
        "The bulb is an energy user on the loop, not a container that stores current.",
        "Bulb loop mein energy use karta hai, current store karne ka dabba nahi.",
      ],
    ],
    [
      "What happens when a switch opens the only path?",
      "Switch eklauta raasta khol de toh kya hoga?",
    ],
    [
      ["Bulb gets brighter", "Bulb aur bright hoga"],
      ["Current stops", "Current rukega"],
      ["Cell grows", "Cell bada hoga"],
    ],
    1,
    [
      "An open switch breaks the conducting loop.",
      "Open switch conducting loop ko tod deta hai.",
    ],
  ),
  gravity: lesson(
    "gravity",
    ["How a black hole bends light", "Black hole light ko kaise modta hai"],
    [
      ["Mass", "Mass"],
      ["Curved spacetime", "Muda hua spacetime"],
      ["Light path", "Light ka raasta"],
    ],
    [
      [
        "A black hole concentrates a large amount of mass into a very small region. Outside it, gravity affects nearby paths.",
        "Black hole bahut mass ko chhoti jagah mein concentrate karta hai. Uske bahar gravity paas ke raaston ko affect karti hai.",
      ],
      [
        "In general relativity, mass and energy curve spacetime. This diagram is a simplified picture, not a literal rubber sheet in space.",
        "General relativity mein mass aur energy spacetime ko curve karte hain. Diagram simple picture hai, space mein asli rubber sheet nahi.",
      ],
      [
        "Light follows paths through curved spacetime, so distant light can appear bent or distorted. Light inside the event horizon cannot escape.",
        "Light curved spacetime ke raaste follow karti hai, isliye door ki light bent dikh sakti hai. Event horizon ke andar ki light escape nahi kar sakti.",
      ],
    ],
    [
      [
        "Imagine a very compact, heavy object—not a cosmic vacuum cleaner.",
        "Bahut compact heavy object socho, cosmic vacuum cleaner nahi.",
      ],
      [
        "A curved road changes the route a traveller follows; the comparison is only a guide.",
        "Mudi hui road traveller ka route badalti hai; yeh sirf samjhane ka comparison hai.",
      ],
      [
        "From far away, the changed route looks like a bent light ray.",
        "Door se badla hua route mudi hui light jaisa dikhta hai.",
      ],
    ],
    [
      "Why can light appear bent near a black hole?",
      "Black hole ke paas light bent kyun dikh sakti hai?",
    ],
    [
      ["Light becomes solid", "Light solid ho jaati hai"],
      ["Spacetime is curved", "Spacetime curved hota hai"],
      ["There is a glass mirror", "Wahan glass mirror hai"],
    ],
    1,
    [
      "Gravity changes the geometry of spacetime; light follows that geometry.",
      "Gravity spacetime ki geometry badalti hai; light us geometry ko follow karti hai.",
    ],
  ),
  water: lesson(
    "water",
    [
      "Why droplets form on a cool lid",
      "Thande lid par boondein kyun banti hain",
    ],
    [
      ["Evaporation", "Evaporation"],
      ["Cooling", "Thanda hona"],
      ["Condensation", "Condensation"],
    ],
    [
      [
        "Liquid water can evaporate into water vapour. Heating usually makes evaporation faster.",
        "Liquid water vapour mein badal sakta hai. Heating se evaporation aam taur par tez hota hai.",
      ],
      [
        "When moist air touches a cooler surface, it can cool enough for water vapour to condense.",
        "Moist air jab thandi surface chhooti hai toh vapour condense hone layak thanda ho sakta hai.",
      ],
      [
        "Tiny liquid droplets collect on the cool surface. Water changed state; the lid did not manufacture new water.",
        "Chhoti liquid boondein thandi surface par jama hoti hain. Water ka state badla; lid ne naya water nahi banaya.",
      ],
    ],
    [
      [
        "Water vapour is invisible; the visible mist is tiny droplets.",
        "Water vapour invisible hai; dikhne wali mist chhoti droplets hain.",
      ],
      [
        "Think of a cool bathroom mirror after a warm shower.",
        "Warm shower ke baad thanda bathroom mirror socho.",
      ],
      [
        "The droplets are water returning to liquid form.",
        "Boondein water ka liquid form mein wapas aana hain.",
      ],
    ],
    [
      "Droplets on a cold bottle mainly come from…",
      "Cold bottle ki bahar wali boondein mainly kahan se aati hain?",
    ],
    [
      ["Water vapour in surrounding air", "Aas-paas ki air ke water vapour se"],
      ["New water made by plastic", "Plastic ke banaye naye water se"],
      ["Light turning liquid", "Light ke liquid banne se"],
    ],
    0,
    [
      "Water vapour in nearby air condenses on the cold surface.",
      "Paas ki air ka water vapour cold surface par condense hota hai.",
    ],
  ),
  balance: lesson(
    "balance",
    [
      "Does a discount guarantee profit?",
      "Kya discount se profit pakka hota hai",
    ],
    [
      ["Cost ₹80", "Cost ₹80"],
      ["Sale ₹90", "Sale ₹90"],
      ["Profit ₹10", "Profit ₹10"],
    ],
    [
      [
        "Suppose an item costs ₹80 to make. That is the cost price in this simplified example.",
        "Maano item banane ki cost ₹80 hai. Is simple example mein yeh cost price hai.",
      ],
      [
        "A 10% discount on a marked price of ₹100 removes ₹10, leaving a selling price of ₹90.",
        "₹100 marked price par 10% discount se ₹10 kam hote hain, selling price ₹90 bachta hai.",
      ],
      [
        "Profit is selling price minus cost: ₹90 − ₹80 = ₹10. Profit percentage on cost is 10 ÷ 80 × 100 = 12.5%.",
        "Profit selling price minus cost hai: ₹90 − ₹80 = ₹10. Cost par profit percent 10 ÷ 80 × 100 = 12.5% hai.",
      ],
    ],
    [
      [
        "Cost is the money that went out of your pocket.",
        "Cost woh paisa hai jo tumhari pocket se gaya.",
      ],
      [
        "A 10% discount means ₹10 off every ₹100 of marked price.",
        "10% discount matlab har ₹100 marked price par ₹10 kam.",
      ],
      [
        "Compare what came in with what went out—not with the sticker price.",
        "Jo paisa aaya usse jo gaya compare karo, sticker price se nahi.",
      ],
    ],
    [
      "If cost is ₹80 and selling price is ₹70, what happens?",
      "Cost ₹80 aur selling price ₹70 ho toh kya hoga?",
    ],
    [
      ["₹10 profit", "₹10 profit"],
      ["No change", "Koi change nahi"],
      ["₹10 loss", "₹10 loss"],
    ],
    2,
    [
      "₹70 − ₹80 = −₹10, so this is a ₹10 loss.",
      "₹70 − ₹80 = −₹10, isliye ₹10 loss hai.",
    ],
  ),
  timeline: lesson(
    "timeline",
    [
      "How do we check a story about the past?",
      "Purane waqt ki story kaise check karein",
    ],
    [
      ["Source", "Source"],
      ["Compare", "Compare"],
      ["Explain", "Samjhao"],
    ],
    [
      [
        "Start with evidence: an inscription, object, building or written account. Ask who made it and when.",
        "Evidence se shuru karo: inscription, object, building ya written account. Poocho kisne aur kab banaya.",
      ],
      [
        "Compare different sources. One account may have gaps, a particular viewpoint or uncertain dates.",
        "Alag sources compare karo. Ek account mein gaps, apna viewpoint ya uncertain dates ho sakti hain.",
      ],
      [
        "Build an explanation supported by the evidence and say what is still uncertain. A source is not automatically a complete truth.",
        "Evidence se explanation banao aur jo uncertain hai woh bolo. Source automatically poora sach nahi hota.",
      ],
    ],
    [
      [
        "A source is like a clue left in a detective story.",
        "Source detective story ke clue jaisa hai.",
      ],
      [
        "Two clues can support or challenge each other.",
        "Do clues ek doosre ko support ya challenge kar sakte hain.",
      ],
      [
        "A good detective explains both the clues and the missing pieces.",
        "Achha detective clues aur missing pieces dono samjhata hai.",
      ],
    ],
    [
      "What is the strongest way to check an old account?",
      "Purane account ko check karne ka strong tareeka kya hai?",
    ],
    [
      ["Believe it because it is old", "Purana hai isliye maan lo"],
      ["Compare it with other evidence", "Doosre evidence se compare karo"],
      ["Ignore all objects", "Saare objects ignore karo"],
    ],
    1,
    [
      "Comparing sources helps identify agreement, gaps and different perspectives.",
      "Sources compare karne se agreement, gaps aur alag perspectives samajh aate hain.",
    ],
  ),
  network: lesson(
    "network",
    [
      "How does a computer follow an algorithm?",
      "Computer algorithm kaise follow karta hai",
    ],
    [
      ["Input", "Input"],
      ["Clear steps", "Saaf steps"],
      ["Output", "Output"],
    ],
    [
      [
        "Choose a task and give the computer suitable input, such as two numbers to add. Do not enter personal information.",
        "Task chuno aur suitable input do, jaise add karne ke do numbers. Personal information mat do.",
      ],
      [
        "An algorithm is a finite sequence of clear steps. For addition, read the numbers, add them, then show the result.",
        "Algorithm saaf steps ka finite sequence hai. Addition mein numbers lo, add karo, phir result dikhao.",
      ],
      [
        "Check the output with examples and edge cases. Wrong steps or unsuitable input can produce a wrong result.",
        "Output ko examples aur edge cases se check karo. Galat steps ya unsuitable input se wrong result aa sakta hai.",
      ],
    ],
    [
      [
        "Input is like ingredients for a recipe.",
        "Input recipe ke ingredients jaisa hai.",
      ],
      [
        "The algorithm is the recipe—not the cook’s intelligence.",
        "Algorithm recipe hai, cook ki intelligence nahi.",
      ],
      [
        "Testing is tasting the dish and checking whether the recipe worked.",
        "Testing dish taste karke check karna hai ki recipe chali ya nahi.",
      ],
    ],
    ["Which best describes an algorithm?", "Algorithm ka best matlab kya hai?"],
    [
      ["A clear finite set of steps", "Saaf finite steps ka set"],
      ["A random guess", "Random guess"],
      ["A personal password", "Personal password"],
    ],
    0,
    [
      "An algorithm gives precise steps for a task; testing checks the result.",
      "Algorithm task ke precise steps deta hai; testing result check karti hai.",
    ],
  ),
};
export const subjects = [
  "Science",
  "Maths",
  "Social Science",
  "AI & Computing",
] as const;
export type LessonSubject = (typeof subjects)[number];
export type ChapterConnection = {
  chapter: string;
  focus: string;
  lesson: VisualKind | null;
};
const scienceChapters: Record<number, string[]> = {
  6: [
    "Food: Where Does It Come From?",
    "Components of Food",
    "Fibre to Fabric",
    "Sorting Materials into Groups",
    "Separation of Substances",
    "Changes Around Us",
    "Getting to Know Plants",
    "Body Movements",
    "The Living Organisms and Their Surroundings",
    "Motion and Measurement of Distances",
    "Light, Shadows and Reflections",
    "Electricity and Circuits",
    "Fun with Magnets",
    "Water",
    "Air Around Us",
    "Garbage In, Garbage Out",
  ],
  7: [
    "Nutrition in Plants",
    "Nutrition in Animals",
    "Fibre to Fabric",
    "Heat",
    "Acids, Bases and Salts",
    "Physical and Chemical Changes",
    "Weather, Climate and Adaptations of Animals to Climate",
    "Winds, Storms and Cyclones",
    "Soil",
    "Respiration in Organisms",
    "Transportation in Animals and Plants",
    "Reproduction in Plants",
    "Motion and Time",
    "Electric Current and its Effects",
    "Light",
    "Water: A Precious Resource",
    "Forests: Our Lifeline",
    "Wastewater Story",
  ],
  8: [
    "Crop Production and Management",
    "Microorganisms: Friend and Foe",
    "Synthetic Fibres and Plastics",
    "Materials: Metals and Non-Metals",
    "Coal and Petroleum",
    "Combustion and Flame",
    "Conservation of Plants and Animals",
    "Cell — Structure and Functions",
    "Reproduction in Animals",
    "Reaching the Age of Adolescence",
    "Force and Pressure",
    "Friction",
    "Sound",
    "Chemical Effects of Electric Current",
    "Some Natural Phenomena",
    "Light",
    "Stars and the Solar System",
    "Pollution of Air and Water",
  ],
};
const mathsChapters: Record<number, string[]> = {
  6: [
    "Knowing Our Numbers",
    "Whole Numbers",
    "Playing with Numbers",
    "Basic Geometrical Ideas",
    "Understanding Elementary Shapes",
    "Integers",
    "Fractions",
    "Decimals",
    "Data Handling",
    "Mensuration",
    "Algebra",
    "Ratio and Proportion",
    "Symmetry",
    "Practical Geometry",
  ],
  7: [
    "Integers",
    "Fractions and Decimals",
    "Data Handling",
    "Simple Equations",
    "Lines and Angles",
    "The Triangle and its Properties",
    "Congruence of Triangles",
    "Comparing Quantities",
    "Rational Numbers",
    "Practical Geometry",
    "Perimeter and Area",
    "Algebraic Expressions",
    "Exponents and Powers",
    "Symmetry",
    "Visualising Solid Shapes",
  ],
  8: [
    "Rational Numbers",
    "Linear Equations in One Variable",
    "Understanding Quadrilaterals",
    "Practical Geometry",
    "Data Handling",
    "Squares and Square Roots",
    "Cubes and Cube Roots",
    "Comparing Quantities",
    "Algebraic Expressions and Identities",
    "Visualising Solid Shapes",
    "Mensuration",
    "Exponents and Powers",
    "Direct and Inverse Proportions",
    "Factorisation",
    "Introduction to Graphs",
    "Playing with Numbers",
  ],
};
const socialChapters: Record<number, string[]> = {
  6: [
    "What, Where, How and When?",
    "From Hunting–Gathering to Growing Food",
    "In the Earliest Cities",
    "What Books and Burials Tell Us",
    "Kingdoms, Kings and an Early Republic",
    "New Questions and Ideas",
    "Ashoka, the Emperor Who Gave Up War",
    "Vital Villages, Thriving Towns",
    "Traders, Kings and Pilgrims",
    "New Empires and Kingdoms",
    "Buildings, Paintings and Books",
    "The Earth in the Solar System",
    "Globe: Latitudes and Longitudes",
    "Motions of the Earth",
    "Maps",
    "Major Domains of the Earth",
    "Major Landforms of the Earth",
    "Our Country — India",
    "India: Climate, Vegetation and Wildlife",
    "Understanding Diversity",
    "Diversity and Discrimination",
    "What is Government?",
    "Key Elements of a Democratic Government",
    "Panchayati Raj",
    "Rural Administration",
    "Urban Administration",
    "Rural Livelihoods",
    "Urban Livelihoods",
  ],
  7: [
    "Tracing Changes Through a Thousand Years",
    "New Kings and Kingdoms",
    "The Delhi Sultans",
    "The Mughal Empire",
    "Rulers and Buildings",
    "Towns, Traders and Craftspersons",
    "Tribes, Nomads and Settled Communities",
    "Devotional Paths to the Divine",
    "The Making of Regional Cultures",
    "Eighteenth-Century Political Formations",
    "Environment",
    "Inside Our Earth",
    "Our Changing Earth",
    "Air",
    "Water",
    "Natural Vegetation and Wildlife",
    "Human Environment — Settlement, Transport and Communication",
    "Human Environment Interactions — The Tropical and the Subtropical Region",
    "Life in the Deserts",
    "On Equality",
    "Role of the Government in Health",
    "How the State Government Works",
    "Growing Up as Boys and Girls",
    "Women Change the World",
    "Understanding Media",
    "Markets Around Us",
    "A Shirt in the Market",
    "Struggles for Equality",
  ],
  8: [
    "How, When and Where",
    "From Trade to Territory",
    "Ruling the Countryside",
    "Tribals, Dikus and the Vision of a Golden Age",
    "When People Rebel",
    "Weavers, Iron Smelters and Factory Owners",
    "Civilising the Native, Educating the Nation",
    "Women, Caste and Reform",
    "The Making of the National Movement",
    "India After Independence",
    "Resources",
    "Land, Soil, Water, Natural Vegetation and Wildlife Resources",
    "Mineral and Power Resources",
    "Agriculture",
    "Industries",
    "Human Resources",
    "The Indian Constitution",
    "Understanding Secularism",
    "Why Do We Need a Parliament?",
    "Understanding Laws",
    "Judiciary",
    "Understanding Our Criminal Justice System",
    "Understanding Marginalisation",
    "Confronting Marginalisation",
    "Public Facilities",
    "Law and Social Justice",
  ],
};
export function chapterConnections(
  grade: number,
  subject: LessonSubject,
): ChapterConnection[] {
  if (subject === "AI & Computing")
    return [
      "Algorithms & Problem Solving",
      "Data & Patterns",
      "Networks and the Internet",
      "What Is Artificial Intelligence?",
      "Digital Safety and Privacy",
    ].map((chapter) => ({
      chapter,
      focus: `Enrichment: ${chapter}`,
      lesson: chapter === "Algorithms & Problem Solving" ? "network" : null,
    }));
  const catalog =
    subject === "Science"
      ? scienceChapters
      : subject === "Maths"
        ? mathsChapters
        : socialChapters;
  return (catalog[grade] || []).map((chapter) => {
    const key =
      chapter === "Nutrition in Plants"
        ? "plant"
        : /Electricity and Circuits|Electric Current and its Effects|Chemical Effects of Electric Current/.test(
              chapter,
            )
          ? "circuit"
          : chapter === "Water" && subject === "Science"
            ? "water"
            : chapter === "Comparing Quantities"
              ? "balance"
              : /What, Where, How and When|Tracing Changes|How, When and Where/.test(
                    chapter,
                  )
                ? "timeline"
                : null;
    return {
      chapter,
      focus: key
        ? cachedLessons[key].title.en
        : `Explore ${chapter} with a real-life question`,
      lesson: key,
    } as ChapterConnection;
  });
}
export function offlineVisualLesson(topic: string) {
  const key = topicKey(topic);
  return key ? cachedLessons[key] : null;
}
