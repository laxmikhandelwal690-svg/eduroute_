export type LocalTask = { question: string; options: string[]; hint: string };
export type CuriosityTask = { en: LocalTask; hi: LocalTask; correct: number };
function task(
  question: string,
  options: string[],
  hint: string,
  hiQuestion: string,
  hiOptions: string[],
  hiHint: string,
  correct: number,
): CuriosityTask {
  return {
    en: { question, options, hint },
    hi: { question: hiQuestion, options: hiOptions, hint: hiHint },
    correct,
  };
}
export const curiosityZones = [
  {
    name: "Money & Markets",
    hiName: "Paisa aur Bazaar",
    icon: "₹",
    color: "#fbbf24",
    en: {
      about: [
        "Explore how people share, save and exchange things.",
        "Use numbers to make choices that are fair and useful.",
      ],
      projects: [
        "Set up a pretend snack shop and make change.",
        "Build a savings jar with a goal tracker.",
        "Design a fair swap market for old books.",
      ],
      fact: "A vending machine uses number rules to add your coins and work out change. Your subtraction skills power the same idea!",
    },
    hi: {
      about: [
        "Log cheezein kaise baant-te, bachaate aur exchange karte hain, dekho.",
        "Numbers se fair aur useful choices banao.",
      ],
      projects: [
        "Pretend snack shop mein sahi change do.",
        "Goal tracker wala savings jar banao.",
        "Purani kitabon ka fair swap bazaar banao.",
      ],
      fact: "Vending machine coins jod kar change nikaalti hai. Tumhari subtraction wali soch bhi yahi kaam karti hai!",
    },
    gains: [3, 0, 6, 0, 0, 0],
  },
  {
    name: "Creators & Storytellers",
    hiName: "Naye Ideas aur Kahaaniyan",
    icon: "✦",
    color: "#f9a8d4",
    en: {
      about: [
        "Turn an idea into a picture, story or sound.",
        "Try different designs and see what makes people smile or understand.",
      ],
      projects: [
        "Make a flipbook that brings a drawing to life.",
        "Record a tiny sound-effects story.",
        "Design a comic that explains saving water.",
      ],
      fact: "Many animated films show 24 pictures every second. A flipbook uses the same trick of changing pictures quickly!",
    },
    hi: {
      about: [
        "Idea ko picture, kahaani ya sound mein badlo.",
        "Alag designs try karo aur dekho kya samajhna aasaan banata hai.",
      ],
      projects: [
        "Drawing ko zinda karta flipbook banao.",
        "Sound effects wali chhoti kahaani record karo.",
        "Paani bachane wali comic design karo.",
      ],
      fact: "Kai animated films har second 24 pictures dikhaati hain. Flipbook bhi tezi se pictures badalne ka trick use karta hai!",
    },
    gains: [0, 6, 0, 0, 3, 0],
  },
  {
    name: "Life, Health & Earth",
    hiName: "Jeevan, Sehat aur Dharti",
    icon: "◉",
    color: "#6ee7b7",
    en: {
      about: [
        "Notice what living things need to grow and stay healthy.",
        "Ask questions about plants, your surroundings and our shared planet.",
      ],
      projects: [
        "Grow seeds in two light conditions and keep a diary.",
        "Build a model rainwater collector.",
        "Map the tiny living things in a patch of soil.",
      ],
      fact: "Some farms grow plants without soil, using water with carefully measured nutrients. Measuring and observing help keep those plants healthy.",
    },
    hi: {
      about: [
        "Dekho jeevit cheezon ko badhne aur sehatmand rehne ke liye kya chahiye.",
        "Paudhon, aas-paas aur dharti ke baare mein sawaal poochho.",
      ],
      projects: [
        "Do light conditions mein seeds uga kar diary rakho.",
        "Rainwater collector ka model banao.",
        "Mitti mein chhote jeevon ka map banao.",
      ],
      fact: "Kuch farms bina mitti ke, sahi nutrients wale paani mein paudhe ugaate hain. Measurement aur observation se woh healthy rehte hain.",
    },
    gains: [3, 0, 0, 6, 0, 0],
  },
  {
    name: "Society, Law & Policy",
    hiName: "Log, Niyam aur Milkar Rehna",
    icon: "§",
    color: "#c4b5fd",
    en: {
      about: [
        "Explore how people live together and make fair rules.",
        "Listen to different views and make shared spaces work for everyone.",
      ],
      projects: [
        "Create a playground turn-taking game.",
        "Make a step-free route map for school visitors.",
        "Hold a friendly class vote and explain the result.",
      ],
      fact: "Designers can count walkers and time a crossing to help people cross safely. Everyday counting can help improve a whole street.",
    },
    hi: {
      about: [
        "Log saath kaise rehte aur fair rules kaise banaate hain, samjho.",
        "Alag views suno aur sabke liye jagah useful banao.",
      ],
      projects: [
        "Playground mein baari lene ka game banao.",
        "School visitors ke liye bina seedhiyon ka route map banao.",
        "Friendly class vote kara kar result samjhao.",
      ],
      fact: "Logon ko gin kar aur crossing ka time naap kar raasta safer ban sakta hai. Roz ki counting poori street ko help kar sakti hai.",
    },
    gains: [0, 0, 0, 0, 6, 3],
  },
  {
    name: "Makers, Machines & Space",
    hiName: "Machines, Models aur Antariksh",
    icon: "↗",
    color: "#7dd3fc",
    en: {
      about: [
        "Find out how things move, hold weight and use energy.",
        "Build small models, test them safely and improve what breaks.",
      ],
      projects: [
        "Build a bridge model that survives a gentle shake.",
        "Design a small solar-powered car model.",
        "Program a pretend Mars rover with arrow cards.",
      ],
      fact: "A radio message to Mars can take several minutes one-way. Rovers need some onboard rules because a driver on Earth cannot react instantly.",
    },
    hi: {
      about: [
        "Cheezein kaise chalti, weight uthati aur energy leti hain, jaano.",
        "Chhote models safely test karo aur jo toot-ta hai use sudhaaro.",
      ],
      projects: [
        "Halka shake sehne wala bridge model banao.",
        "Chhoti solar car ka model design karo.",
        "Arrow cards se pretend Mars rover chalao.",
      ],
      fact: "Mars tak radio message ko ek taraf jaane mein kai minute lag sakte hain. Isliye rover ko kuch rules khud follow karne padte hain.",
    },
    gains: [6, 0, 0, 3, 0, 0],
  },
  {
    name: "Code, Data & AI",
    hiName: "Code, Patterns aur Smart Tools",
    icon: "</>",
    color: "#a5b4fc",
    en: {
      about: [
        "Give a computer clear steps and look for patterns in information.",
        "Build tiny tools, then check where their guesses go wrong.",
      ],
      projects: [
        "Make a paper maze and write robot instructions.",
        "Build a class weather chart.",
        "Create a picture-sorting game and test confusing examples.",
      ],
      fact: "A barcode turns a pattern of lines into numbers a scanner can read. Patterns on a snack packet help a shop computer identify it.",
    },
    hi: {
      about: [
        "Computer ko clear steps do aur information mein patterns dhoondho.",
        "Chhote tools banao aur unki galat guesses bhi check karo.",
      ],
      projects: [
        "Paper maze aur robot instructions banao.",
        "Class weather chart banao.",
        "Picture-sorting game bana kar confusing examples test karo.",
      ],
      fact: "Barcode ki lines numbers ka pattern hoti hain. Scanner unhe padh kar shop computer ko item pehchaanne mein help karta hai.",
    },
    gains: [6, 3, 0, 0, 0, 0],
  },
];
export const curiosityTasks: Record<6 | 7 | 8, CuriosityTask[]> = {
  6: [
    task(
      "A snack costs ₹12. You give ₹20. Change?",
      ["₹8", "₹12", "₹32"],
      "Change is what remains after paying.",
      "Snack ₹12 ka hai, tumne ₹20 diye. Change?",
      ["₹8", "₹12", "₹32"],
      "Pay karne ke baad bacha paisa change hai.",
      0,
    ),
    task(
      "For a moving flipbook, what should change between drawings?",
      [
        "Everything at once",
        "A small part of the movement",
        "Only the page number",
      ],
      "Tiny changes make a smoother movement.",
      "Moving flipbook ki drawings mein kya badle?",
      ["Sab kuch ek saath", "Movement ka chhota sa hissa", "Sirf page number"],
      "Chhote changes se movement smooth lagta hai.",
      1,
    ),
    task(
      "Which helps a seed grow in a simple classroom test?",
      ["Suitable water and light", "Paint on its leaves", "A louder name"],
      "Living plants need suitable growing conditions.",
      "Class test mein seed ko badhne mein kya help karega?",
      ["Sahi paani aur light", "Patton par paint", "Zor se naam bolna"],
      "Paudhon ko sahi growing conditions chahiye.",
      0,
    ),
    task(
      "Two friends want one swing. A fair first rule?",
      [
        "One person keeps it forever",
        "Take equal timed turns",
        "Choose the loudest person",
      ],
      "A shared rule should give both a chance.",
      "Do dost ek swing chahte hain. Fair rule?",
      ["Ek hamesha rakhe", "Barabar timed turns lo", "Jo zor se bole use do"],
      "Shared rule dono ko chance de.",
      1,
    ),
    task(
      "A paper bridge bends. Which test is safer?",
      ["Jump on it", "Add small coins one by one", "Stand under a real bridge"],
      "Test small models with small loads.",
      "Paper bridge mud raha hai. Safer test?",
      [
        "Us par koodo",
        "Chhote coins ek-ek karke rakho",
        "Real bridge ke neeche khade ho",
      ],
      "Small model par small load test karo.",
      1,
    ),
    task(
      "Robot code repeats LEFT, RIGHT. After LEFT, RIGHT, LEFT comes…",
      ["LEFT", "RIGHT", "STOP"],
      "Repeat the two-step pattern.",
      "Robot LEFT, RIGHT repeat karta hai. LEFT, RIGHT, LEFT ke baad?",
      ["LEFT", "RIGHT", "STOP"],
      "Do-step pattern repeat karo.",
      1,
    ),
  ],
  7: [
    task(
      "Buy a card for ₹10, sell for ₹15, packing ₹2. Profit?",
      ["₹5", "₹3", "₹7"],
      "Subtract both costs.",
      "Card ₹10, sale ₹15, packing ₹2. Profit?",
      ["₹5", "₹3", "₹7"],
      "Dono costs ghatao.",
      1,
    ),
    task(
      "A poster is hard to read. Best two-step fix?",
      [
        "Add more tiny text",
        "Use clearer letters, then ask a friend to read it",
        "Hide the title",
      ],
      "Improve one thing, then test it with someone.",
      "Poster padhna mushkil hai. Best fix?",
      [
        "Aur chhota text jodo",
        "Clear letters karo, phir dost se padhwao",
        "Title chhupa do",
      ],
      "Ek cheez sudhaaro, phir kisi se test karwao.",
      1,
    ),
    task(
      "Two similar seedlings get different light. What should stay the same?",
      ["Water amount and soil", "Their light too", "Nothing"],
      "Keep other growing conditions similar.",
      "Do same seedlings ko alag light mili. Kya same rakho?",
      ["Paani aur mitti", "Light bhi", "Kuch nahi"],
      "Baaki growing conditions same rakho.",
      0,
    ),
    task(
      "A new playground rule helps fast runners but excludes others. What next?",
      [
        "Ignore the others",
        "Ask everyone affected, then revise the rule",
        "Make it secret",
      ],
      "Listen before deciding a shared rule.",
      "Naya game rule kuch bachchon ko bahar rakhta hai. Ab?",
      [
        "Unhe ignore karo",
        "Sabki suno, phir rule sudhaaro",
        "Rule secret kar do",
      ],
      "Shared rule se pehle sabki suno.",
      1,
    ),
    task(
      "A rover turns too early every time. Best first check?",
      [
        "Change all its parts",
        "Compare the turn instruction with the map",
        "Stop measuring",
      ],
      "Check the instruction linked to the repeated mistake.",
      "Rover hamesha jaldi mudta hai. Pehla check?",
      [
        "Saare parts badlo",
        "Turn instruction ko map se compare karo",
        "Measurement band karo",
      ],
      "Repeat galti se judi instruction check karo.",
      1,
    ),
    task(
      "A message says “official”, but gives no source. What should a smart checker do?",
      ["Believe the word", "Find the original source and date", "Count emojis"],
      "A label is not verification.",
      "Message official bolta hai par source nahi. Smart check?",
      ["Word maan lo", "Original source aur date dhoondho", "Emojis gino"],
      "Label proof nahi hota.",
      1,
    ),
  ],
  8: [
    task(
      "Two stalls earn ₹800. Costs are ₹300 and ₹500. Which has higher profit?",
      ["The ₹300-cost stall", "The ₹500-cost stall", "Both equal"],
      "Same revenue, different costs: compare the difference.",
      "Do stalls ki income ₹800; cost ₹300 aur ₹500. Zyada profit?",
      ["₹300-cost stall", "₹500-cost stall", "Dono same"],
      "Same income mein costs ka farq dekho.",
      0,
    ),
    task(
      "Which shows a design test, not just an opinion?",
      [
        "The designer likes blue",
        "8 of 10 users found Save without help",
        "The font is trendy",
      ],
      "Observe how people complete a task.",
      "Design test ka evidence kaunsa?",
      [
        "Designer ko blue pasand",
        "10 mein 8 users ne Save khud dhoondha",
        "Font trendy hai",
      ],
      "Dekho log task kaise complete karte hain.",
      1,
    ),
    task(
      "A chart shows warmer days and more ice-cream sales. What can it establish alone?",
      [
        "Ice cream causes heat",
        "They rose together in this data",
        "All warm days are identical",
      ],
      "A pattern alone does not prove a cause.",
      "Chart mein garmi aur ice-cream sales saath badhe. Bas isse kya keh sakte ho?",
      [
        "Ice cream se garmi hoti hai",
        "Is data mein dono saath badhe",
        "Har garm din same hai",
      ],
      "Pattern akela cause prove nahi karta.",
      1,
    ),
    task(
      "A new ramp is too steep for some visitors. Best response?",
      [
        "Keep it because it looks nice",
        "Test with users and revise the slope safely",
        "Hide the feedback",
      ],
      "Useful public design includes the people using it.",
      "Naya ramp kuch visitors ke liye bahut steep hai. Ab?",
      [
        "Dikhne mein acha hai, rakho",
        "Users ke saath test karke slope safely sudhaaro",
        "Feedback chhupa do",
      ],
      "Public design mein users ki baat zaroori hai.",
      1,
    ),
    task(
      "Empty corridor says lights OFF; fire alarm says lights ON. Priority?",
      ["Energy rule always first", "Emergency rule first", "Random choice"],
      "Safety overrides saving electricity during an emergency.",
      "Khaali corridor OFF; fire alarm ON kehta hai. Priority?",
      ["Energy rule pehle", "Emergency rule pehle", "Random choose karo"],
      "Emergency mein safety, energy saving se pehle.",
      1,
    ),
    task(
      "A picture sorter fails on shadows. Most useful next test?",
      [
        "Only perfect pictures",
        "A labelled set with bright and shadowed examples",
        "Remove every mistake from the test",
      ],
      "Test the difficult cases, not only easy ones.",
      "Picture sorter shadows mein fail hota hai. Next test?",
      [
        "Sirf perfect pictures",
        "Bright aur shadow examples ka labelled set",
        "Galat cases hata do",
      ],
      "Mushkil cases bhi test karo.",
      1,
    ),
  ],
};
