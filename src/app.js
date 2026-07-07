import { MODULE_CONTENT } from "./content.js";

// GitHub Pages serves project sites from /becominghumanagain. Keep localhost
// behavior at root while preserving working public URLs under the repo path.
const PUBLIC_BASE_PATH = "/becominghumanagain";
const BASE_PATH =
  window.location.pathname === PUBLIC_BASE_PATH ||
  window.location.pathname.startsWith(`${PUBLIC_BASE_PATH}/`)
    ? PUBLIC_BASE_PATH
    : "";

function withBasePath(path) {
  return `${BASE_PATH}${path}`;
}

// Replace or add visual assets in /assets and update these paths.
const ASSETS = {
  lobby: withBasePath("/assets/lobby-background.jpg"),
  gate: withBasePath("/assets/gate-door.jpg"),
};

// Demo-only password logic. For real private or paid material, replace this
// with server-side authentication, rate limiting, and hashed password checks.
const LAB_PASSWORD = "MODERNHUMAN";
const ACCESS_KEY = "bha_lab_access";
const VAULT_KEY = "bha_vault_access";
const NAME_KEY = "bha_visitor_name";

const wrongGateMessages = [
  "ACCESS DENIED. SUBJECT NOT YET CLEARED.",
  "The lab rats have rejected your credentials.",
  "Clearance failed. Please stop upsetting the machinery.",
];

// Placeholder content lives here so future essays, media, resources, and
// cross-room links can be swapped in without touching the rendering code.
const WINGS = [
  {
    id: "i",
    roman: "I",
    route: "/wing-i-cognitive-behavioral-sciences",
    title: "Cognitive and Behavioral Sciences",
    subtitle: "The mind observes itself under unreliable lighting.",
    description:
      "Welcome to the cognitive wing, where thoughts are dissected gently, instincts are cataloged, and every conclusion is labeled 'temporary.'",
    mood: "Curious, analytical, slightly uncanny.",
    note: "Warning: certainty may contaminate the sample.",
    hotspot: { x: 15, y: 30, kind: "brain-jar" },
    micro: "Brain jar humming behind glass",
    theme: "cognitive",
    rooms: [
      topic("Thinking", "thought chamber", "A glowing thought chamber where attention, bias, inference, and private language are pinned under chalk arrows.", "Notice the thought before you believe it. Then notice who benefits when you believe it quickly.", "Run a five-minute thought autopsy: write one belief, one emotion, one prediction, and one missing piece of evidence.", ["Decision Making", "Philosophy"]),
      topic("Human Nature", "mask wall", "A wall of masks, fingerprints, motives, and social instincts used to study what people repeat when they think nobody is observing.", "The human animal keeps old software in new rooms. Kindness and vanity may share a coat hook.", "Track one recurring behavior for a week and list the need it might be protecting.", ["Relationships", "Leadership & Influence"]),
      topic("Decision Making", "forked hallway", "A forked corridor of blinking doors where uncertainty, incentives, tradeoffs, and regret leave measurable fingerprints.", "Every choice has a hidden price tag: attention, identity, time, risk, or future optionality.", "Before a decision, name the default, the reversible option, and the cost of waiting.", ["Money", "Digital Age Defense"]),
      topic("Wisdom", "wooden cabinet", "An old cabinet of practical maxims, bitter lessons, and patterns that survived more than one generation of weather.", "Wisdom is not the loudest answer. It is the answer that still works when appetite changes.", "Ask: what would still be true if I were tired, praised, rejected, or in a hurry?", ["Meaning & Purpose", "Anti-Fragility"]),
      topic("Learning", "memory classroom", "A classroom-lab hybrid filled with flashcards, jars of memory, failed recall attempts, and stubborn little breakthroughs.", "Learning is a behavior system, not a mood. Curiosity opens the door, repetition pays the rent.", "Teach one concept from memory, then mark every gap as a treasure map.", ["Productivity", "Creativity"]),
      topic("Philosophy", "candle diagram room", "A candlelit chamber of impossible diagrams, first principles, ethical riddles, and questions too large for ordinary shelving.", "Good philosophy does not float away from life. It returns with sharper tools.", "Choose one assumption you live by and write the best objection to it.", ["AI & Ethics", "Meaning & Purpose"]),
    ],
  },
  {
    id: "ii",
    roman: "II",
    route: "/wing-ii-emotional-relational-medicine",
    title: "Emotional and Relational Medicine",
    subtitle: "Where feelings are not symptoms; they are signals.",
    description:
      "This wing studies the invisible weather between people. Handle all emotions with gloves, but not distance.",
    mood: "Warm, intimate, healing, emotionally intelligent.",
    note: "All unspoken things have mass.",
    hotspot: { x: 85, y: 30, kind: "amber-vials" },
    micro: "Mood vials warming in amber light",
    theme: "emotional",
    rooms: [
      topic("Emotional Intelligence", "mood vial shelf", "A shelf of glowing mood vials where anger, grief, joy, envy, and tenderness are treated as data with a pulse.", "A feeling is not an order. It is a messenger with weather on its boots.", "Name an emotion, the need beneath it, and one action that honors both without causing damage.", ["Communication", "Human Flourishing"]),
      topic("Communication", "telephone station", "Two old telephones connected by tangled cords, transcripts, crossed-out apologies, and repaired sentences.", "Communication fails when people trade in conclusions instead of observations.", "Try the three-line repair: what I meant, what I imagine you heard, what I want to understand.", ["Relationships", "Leadership & Influence"]),
      topic("Relationships", "repair room", "A room with two chairs, maps, letters, tiny repair tools, and a table reserved for hard truths spoken gently.", "Trust is a living system. It grows from repeated evidence, not declared intensity.", "Choose one relationship and write its maintenance schedule: attention, honesty, play, repair.", ["Communication", "Human Nature"]),
      topic("Leadership & Influence", "signal table", "A command table of lamps, maps, signals, and influence routes for studying responsibility without domination.", "Influence becomes cleanest when it increases another person's agency.", "Before asking someone to follow, state the outcome, the cost, the alternative, and the dignity you will protect.", ["Career & Value Creation", "The Leverage Codex"]),
    ],
  },
  {
    id: "iii",
    roman: "III",
    route: "/wing-iii-functional-human-systems",
    title: "Functional Human Systems",
    subtitle: "Maintenance, money, motion, and other survival machinery.",
    description:
      "This wing keeps the organism operational. Systems are not glamorous, but neither is drowning in preventable chaos.",
    mood: "Practical, grounded, strategic, resilient.",
    note: "Maintenance is a form of self-respect.",
    hotspot: { x: 22, y: 78, kind: "gear-ledger" },
    micro: "Workshop gears counting tiny debts",
    theme: "functional",
    rooms: [
      topic("Money", "ledger desk", "A ledger desk with coins, receipts, scales, graphs, and quiet warnings about desire wearing a price tag.", "Money is stored optionality, emotional pressure, social signal, and survival buffer at once.", "Map one month of spending into three drawers: life support, leverage, and leakage.", ["Decision Making", "Life Administration"]),
      topic("Career & Value Creation", "workshop bench", "A bench of blueprints, tools, offers, proof of work, and unfinished prototypes looking for a useful problem.", "Value is created where ability meets a painful enough need with enough trust to transact.", "Write one sentence that names who you help, what painful job you solve, and why you can be trusted.", ["Leadership & Influence", "The Leverage Codex"]),
      topic("Health", "bio monitor", "A bio-monitor station tracking food, sleep, movement, recovery, stress, sunlight, and the body's quiet bookkeeping.", "The body keeps receipts. The mind negotiates, but the organism audits.", "Pick one keystone signal to improve for seven days: sleep time, morning light, walking, or protein.", ["Productivity", "Human Flourishing"]),
      topic("Productivity", "clockwork machine", "A clockwork machine of calendars, conveyor belts, focus lamps, and task trays that punishes vague intentions.", "Productivity is not doing more. It is reducing friction between attention and what matters.", "Convert one vague goal into a next visible action that can be completed in fifteen minutes.", ["Learning", "Life Administration"]),
      topic("Survival Skills", "emergency locker", "An emergency locker packed with maps, rope, water, signals, checklists, and calm procedures for unstable days.", "Panic expands when preparation is imaginary. Practical competence narrows the room.", "Make one tiny readiness kit: contacts, medicine, cash, documents, light, water, and a written plan.", ["Anti-Fragility", "Digital Age Defense"]),
      topic("Life Administration", "filing cabinet", "A filing cabinet of forms, renewals, appointments, insurance, passwords, warranties, and the bureaucracy of being alive.", "Admin is invisible until neglected. Then it becomes weather.", "Create a life inbox and process it weekly into calendar, reference, action, or discard.", ["Money", "Productivity"]),
      topic("Anti-Fragility", "stress chamber", "A stress-testing chamber where cracked glass, backup plans, and adaptation protocols become stronger under honest load.", "The goal is not to avoid pressure. The goal is to metabolize pressure without becoming smaller.", "Choose one fragile system and add a buffer, backup, rehearsal, or recovery ritual.", ["Wisdom", "Survival Skills"]),
    ],
  },
  {
    id: "iv",
    roman: "IV",
    route: "/wing-iv-technology-emerging-conditions",
    title: "Technology and Emerging Conditions",
    subtitle: "The future arrived early and touched all the buttons.",
    description:
      "In this wing, machines dream, humans scroll, and every convenience asks for a trade.",
    mood: "Futuristic, glitchy, alert, creative, ethically tense.",
    note: "Do not outsource your conscience to the machine.",
    hotspot: { x: 50, y: 18, kind: "server-hall" },
    micro: "A terminal blinking suspiciously",
    theme: "technology",
    rooms: [
      topic("Digital Age Defense", "firewall bunker", "A firewall bunker of passwords, threat maps, shields, attention traps, and small doors labeled 'do not click that.'", "Defense begins with attention. The interface wants your reflex before your judgment arrives.", "Audit one digital surface: passwords, notifications, permissions, feeds, backups, and recovery paths.", ["Decision Making", "Survival Skills"]),
      topic("AI & Ethics", "machine chamber", "A glass chamber containing a thinking machine, warning labels, alignment notes, and a mirror pointed back at the operator.", "Ethics is what remains when capability outruns habit.", "Before using an automated tool, name the decision it should never make for you.", ["Philosophy", "The Leverage Codex"]),
      topic("Creativity", "strange generator", "A generator mixing paint, code, music, language, friction, mistakes, and private obsession into new signals.", "Creativity is recombination with taste. The machine can remix, but you must decide what deserves a soul.", "Collect five unrelated inputs and make one artifact that joins them without explaining itself.", ["Learning", "Human Flourishing"]),
    ],
  },
  {
    id: "v",
    roman: "V",
    route: "/wing-v-existential-medicine",
    title: "Existential Medicine",
    subtitle: "For the treatment of meaninglessness, despair, awe, and becoming.",
    description:
      "This wing treats the deepest ache: not pain, but purposelessness. The instruments are quiet here.",
    mood: "Reflective, sacred, expansive, calm.",
    note: "Some answers must be lived before they can be written.",
    hotspot: { x: 78, y: 78, kind: "observatory" },
    micro: "A star map breathing in the rafters",
    theme: "existential",
    rooms: [
      topic("Meaning & Purpose", "star map room", "A star map room with a personal compass, lanterns, question scrolls, and a horizon that refuses to stay still.", "Purpose is not always discovered as a lightning bolt. Sometimes it is assembled from devotion.", "Write three lists: what breaks your heart, what gives you energy, and what responsibility keeps returning.", ["Wisdom", "Human Flourishing"]),
      topic("Human Flourishing", "greenhouse ward", "A greenhouse laboratory where virtues grow like plants, tended by rest, friendship, courage, beauty, and useful work.", "Flourishing is aliveness with direction. It needs nourishment, challenge, belonging, and room to become.", "Choose one virtue to practice publicly and one restoration ritual to protect privately.", ["Health", "Emotional Intelligence"]),
    ],
  },
  {
    id: "vi",
    roman: "VI",
    route: "/wing-vi-restricted-findings",
    title: "Restricted Findings",
    subtitle: "Authorized personnel, dangerous insights, and unstable leverage.",
    description:
      "Some findings are not hidden because they are false. They are hidden because they work.",
    mood: "Secretive, high-stakes, valuable, dangerous.",
    note: "Power without judgment is a lab accident.",
    hotspot: { x: 50, y: 84, kind: "sealed-vault" },
    micro: "A red scanner sweeping the archive",
    theme: "restricted",
    rooms: [
      topic("The $1,000 Insights", "locked briefcase", "A locked briefcase on a steel table, containing compact observations with suspiciously high practical yield.", "A valuable insight often looks obvious after it has already paid for itself.", "Write the one sentence you keep avoiding because applying it would cost comfort.", ["Money", "Wisdom"]),
      topic("The Leverage Codex", "chained black book", "A redacted black book chained to a desk, filled with force multipliers, asymmetric moves, and warnings about appetite.", "Leverage magnifies both judgment and delusion. It is not morally neutral in careless hands.", "List one asset that compounds when used well: trust, skill, audience, code, capital, or reputation.", ["Leadership & Influence", "AI & Ethics"]),
      topic("Life Playbooks", "sealed binders", "A wall of sealed tactical binders for recurring human situations: negotiation, crisis, repair, reinvention, focus, and escape.", "A playbook is humility in advance: future-you admitting that stress will reduce imagination.", "Draft one playbook for a recurring hard moment with triggers, scripts, actions, and recovery.", ["Life Administration", "Anti-Fragility"]),
    ],
  },
];

const state = {
  access: sessionStorage.getItem(ACCESS_KEY) === "true",
  vaultAccess: sessionStorage.getItem(VAULT_KEY) === "true",
  visitorName: sessionStorage.getItem(NAME_KEY) || "",
  nameRequired: sessionStorage.getItem(ACCESS_KEY) === "true" && !sessionStorage.getItem(NAME_KEY),
  route: normalizePath(window.location.pathname),
  gateStatus: "idle",
  gateMessage: "",
  vaultStatus: "idle",
  vaultMessage: "",
  selectedWing: null,
  mapOpen: false,
  activeTopic: null,
  terminalLines: [
    "BHA TERMINAL // EMERGING CONDITIONS",
    "Type HELP, SCAN, ETHICS, or CREATE.",
  ],
  wingToyMessage: {},
  soundOn: false,
};

const WING_INSTRUMENTS = {
  i: {
    eyebrow: "Active Apparatus",
    title: "Cognition Maze",
    description: "Route one thought through assumption, evidence, objection, and revision before it escapes as certainty.",
    stage: "maze",
    defaultOutput: "The maze is idle. Place an idea on the brass track.",
    parts: ["Assumption", "Evidence", "Objection", "Update"],
    actions: [
      ["Test Assumption", "ASSUMPTION TAGGED: this belief is now being held with tweezers.", 220],
      ["Summon Objection", "COUNTERPOINT FOUND: the opposing argument has been invited inside.", 245],
      ["Update Belief", "MODEL UPDATED: confidence reduced, accuracy increased.", 280],
    ],
  },
  ii: {
    eyebrow: "Active Apparatus",
    title: "Mood Vial Mixer",
    description: "Blend emotional signals without turning them into accusations, catastrophes, or vanishing acts.",
    stage: "vials",
    defaultOutput: "Four vials are warm. Nothing is wrong with a feeling that has not been interpreted yet.",
    parts: ["Name", "Need", "Signal", "Repair"],
    actions: [
      ["Name Feeling", "VIAL LABELED: the emotion has stopped pretending to be a fact.", 300],
      ["Find Need", "NEED DETECTED: protection, connection, rest, honesty, or dignity.", 320],
      ["Draft Repair", "REPAIR NOTE PRINTED: observation first, interpretation second, request last.", 340],
    ],
  },
  iii: {
    eyebrow: "Active Apparatus",
    title: "Systems Calibration Bench",
    description: "Tune the maintenance machinery: money, health, calendar, admin, buffers, and useful work.",
    stage: "gears",
    defaultOutput: "The bench is humming. Choose a system before chaos chooses one for you.",
    parts: ["Buffer", "Schedule", "Ledger", "Checklist"],
    actions: [
      ["Build Buffer", "BUFFER INSTALLED: one future emergency has become slightly less dramatic.", 180],
      ["Sort Inbox", "ADMIN TRAY CLEARED: calendar, action, reference, or discard.", 205],
      ["Stress Test", "PRESSURE APPLIED: the fragile part has revealed itself politely.", 230],
    ],
  },
  iv: {
    eyebrow: "Active Apparatus",
    title: "Glitch Ethics Console",
    description: "Scan tools, feeds, machines, and conveniences for the tiny cost written in invisible ink.",
    stage: "crt",
    defaultOutput: "Console awake. The future is touching every button and taking notes.",
    parts: ["Signal", "Consent", "Tradeoff", "Human"],
    actions: [
      ["Scan Feed", "ATTENTION LEAK FOUND: infinite novelty is wearing a helpful little hat.", 360],
      ["Audit Tool", "TOOL AUDITED: capability is not permission; name the boundary.", 390],
      ["Generate Spark", "CREATIVE SPARK: combine one constraint, one accident, and one private obsession.", 420],
    ],
  },
  v: {
    eyebrow: "Active Apparatus",
    title: "Meaning Compass",
    description: "Turn the quiet dial between awe, responsibility, devotion, grief, beauty, and becoming.",
    stage: "stars",
    defaultOutput: "The compass points toward what keeps returning, not what shouts the loudest.",
    parts: ["Awe", "Duty", "Beauty", "Devotion"],
    actions: [
      ["Read Stars", "CONSTELLATION FOUND: a pattern appears where attention has been faithful.", 260],
      ["Rotate Compass", "NEEDLE MOVED: purpose is being assembled from repeated devotion.", 285],
      ["Plant Virtue", "GREENHOUSE ENTRY: one virtue has been given light, difficulty, and water.", 310],
    ],
  },
  vi: {
    eyebrow: "Active Apparatus",
    title: "Restricted Leverage Scanner",
    description: "Pass insights through judgment before allowing them near power, speed, status, or money.",
    stage: "vault",
    defaultOutput: "Scanner sealed. The archive likes useful people who do not rush.",
    parts: ["Insight", "Leverage", "Judgment", "Cost"],
    actions: [
      ["Price Insight", "BRIEFCASE OPENED: the valuable sentence was obvious only after it worked.", 150],
      ["Check Leverage", "CHAIN TIGHTENED: force multiplier detected; judgment required.", 165],
      ["Seal Playbook", "DOSSIER SEALED: future pressure has been given instructions.", 190],
    ],
  },
};

const WING_FIELD_BOARDS = {
  i: {
    eyebrow: "Wing I Field Board",
    title: "Thinking, But Make It Physical",
    description:
      "Cognitive rooms are pinned like case evidence: follow a loop, open the room, test the idea, then come back with better evidence.",
    marker: "chalk thread",
  },
  ii: {
    eyebrow: "Wing II Signal Board",
    title: "Invisible Weather Station",
    description:
      "Emotional and relational rooms behave like warm signals: vials glow, transcripts unfold, and every repair note points to a living conversation.",
    marker: "pulse line",
  },
  iii: {
    eyebrow: "Wing III Operations Board",
    title: "Maintenance Machinery",
    description:
      "Functional rooms are arranged like a workshop wall: ledgers, gears, readiness kits, and systems you can actually reach when life gets loud.",
    marker: "gear path",
  },
  iv: {
    eyebrow: "Wing IV Containment Board",
    title: "Glitch Control Surface",
    description:
      "Technology rooms sit behind unstable monitors: scan the tradeoff, check the boundary, and decide what stays human before the machine accelerates.",
    marker: "signal trace",
  },
  v: {
    eyebrow: "Wing V Quiet Board",
    title: "Constellation of Becoming",
    description:
      "Existential rooms are navigated by starlight: slow instruments, living questions, and a compass that only moves when you are honest.",
    marker: "star route",
  },
  vi: {
    eyebrow: "Wing VI Archive Board",
    title: "Restricted Dossier Wall",
    description:
      "Restricted rooms arrive sealed, chained, and stamped. Open only what you are ready to use with judgment.",
    marker: "redacted path",
  },
};

const SOURCE_FLOW_CHARTS = {
  thinking: {
    title: "The Clear-Thinking Loop",
    steps: [
      "Face a problem or claim",
      "Slow down: fast intuition or slow reasoning?",
      "State the real question clearly",
      "Gather evidence & base rates",
      "Apply mental models",
      "Seek disconfirming views",
      "Is the reasoning sound?",
      "Decide & act",
      "Review the outcome to learn",
    ],
    branches: ["No", "Yes"],
  },
  "human-nature": {
    title: "Reading a Situation",
    steps: [
      "Observe a behavior",
      "Assume emotion drove it first",
      "Map the real incentives",
      "Read patterns over words",
      "Being influenced or manipulated?",
      "Name the lever, create space",
      "Predict & respond wisely",
    ],
    branches: ["Yes", "No"],
  },
  "decision-making": {
    title: "The Decision Flow",
    steps: [
      "Frame the decision",
      "Reversible?",
      "Decide fast at ~70% info",
      "Slow down: gather, run a pre-mortem",
      "Rule out anything that risks ruin",
      "Consult wise counsel & sleep on it",
      "Decide & log the reasoning",
      "Review the outcome to calibrate",
    ],
    branches: ["Two-way door", "One-way door"],
  },
  wisdom: {
    title: "The Intentional-Living Loop",
    steps: [
      "Define success on your own values",
      "Examine the life regularly",
      "Audit values vs. calendar",
      "Aligned?",
      "Close the gap; be present",
      "Invest in relationships & contribution",
      "Live toward your legacy",
    ],
    branches: ["No", "Yes"],
  },
  learning: {
    title: "The Learning Engine",
    steps: [
      "Pick a skill & define 'good'",
      "Break it into sub-skills",
      "Practice at the edge of ability",
      "Get fast, specific feedback",
      "Test yourself from memory",
      "Space & interleave reviews",
      "Performing reliably?",
      "Teach it / apply it for real",
    ],
    branches: ["No", "Yes"],
  },
  "emotional-intelligence": {
    title: "The Emotion Regulation Loop",
    steps: [
      "Trigger / strong emotion",
      "Pause & notice the feeling",
      "Name it: 'I feel ___'",
      "Find the need beneath it",
      "Reacting or choosing?",
      "Breathe, create space",
      "Respond with intention",
      "Reflect & learn",
    ],
    branches: ["Reacting", "Choosing"],
  },
  communication: {
    title: "The Communication Loop",
    steps: [
      "Know your goal & audience",
      "Listen first to understand",
      "Reflect back what you heard",
      "Speak clearly: one core message",
      "Were you understood?",
      "Clarify & adjust",
      "Align on the next step",
    ],
    branches: ["No", "Yes"],
  },
  relationships: {
    title: "The Relationship Loop",
    steps: [
      "Choose people intentionally",
      "Invest consistent small effort",
      "Build trust over time",
      "Conflict arises?",
      "Repair: listen, own it, resolve",
      "Deepen the connection",
    ],
    branches: ["Yes", "No"],
  },
  "leadership-and-influence": {
    title: "The Leadership Loop",
    steps: [
      "Earn trust: character + competence",
      "Set a clear, compelling direction",
      "Align & empower the people",
      "Remove obstacles, give feedback",
      "Let them own and execute",
      "Are people growing & results coming?",
      "Listen, adjust, coach",
      "Credit them, take the blame",
    ],
    branches: ["No", "Yes"],
  },
  money: {
    title: "The Wealth-Building Flow",
    steps: [
      "Income arrives",
      "Pay yourself first: auto-save",
      "Cover essentials",
      "Invest the surplus",
      "Let it compound",
      "Do assets cover expenses?",
      "Financial freedom",
    ],
    branches: ["Not yet", "Yes"],
  },
  "career-and-value-creation": {
    title: "The Career Flywheel",
    steps: [
      "Identify valuable, rare skills",
      "Build a skill stack via deliberate practice",
      "Create visible proof of work",
      "Build network & reputation",
      "Opportunities increase",
      "Reinvest in skill & assets",
    ],
  },
  health: {
    title: "The Daily Health Loop",
    steps: [
      "Sleep 7-9h consistently",
      "Eat whole foods + protein",
      "Move & strength train",
      "Manage energy & stress",
      "Recover",
      "Repeat before motivation is required",
    ],
  },
  productivity: {
    title: "The Productivity Flow",
    steps: [
      "Capture everything",
      "Clarify the next action",
      "Organize & schedule",
      "Protect a deep-work block",
      "Do it, single-tasking",
      "Weekly review",
    ],
  },
  "survival-skills": {
    title: "The Crisis Response Flow",
    steps: [
      "Emergency occurs",
      "Stay calm, breathe",
      "Immediate danger?",
      "Act: secure safety / call for help",
      "Stabilize basics",
      "Communicate and document",
      "Review and improve readiness",
    ],
  },
  "life-administration": {
    title: "The Life-Admin Cycle",
    steps: [
      "Gather & organize documents",
      "Read before you sign",
      "Automate bills & savings",
      "Insure against catastrophe",
      "Annual life review",
      "Gaps found?",
      "Stay covered & organized",
    ],
    branches: ["Yes", "No"],
  },
  "anti-fragility": {
    title: "The Resilience Loop",
    steps: [
      "Setback or hardship",
      "Feel the emotion fully",
      "Separate the event from your identity",
      "Extract the lesson",
      "Take one small next step",
      "Lean on your people",
      "Grow stronger: antifragile",
    ],
  },
  "digital-age-defense": {
    title: "The Attention Defense Loop",
    steps: [
      "Urge to check the device",
      "Notice the hook: variable reward",
      "Intentional use?",
      "Add friction, remove the trigger",
      "Redirect to deep work or boredom",
      "Use as a tool, then stop",
      "Attention recovers over time",
    ],
    branches: ["No", "Yes"],
  },
  "ai-and-ethics": {
    title: "The Human-in-the-Loop Cycle",
    steps: [
      "Face a task or question",
      "Should a human or AI lead?",
      "You lead, AI assists",
      "AI drafts, you direct",
      "Verify against reality & sources",
      "Is it true, fair, and yours?",
      "Correct, reframe, or reject",
      "Own the output & its consequences",
      "Extract the lesson, refine your prompts",
    ],
    branches: ["High stakes / judgment / ethics", "Volume / drafting / search", "No", "Yes"],
  },
  creativity: {
    title: "The Creative Process",
    steps: [
      "Fill the well: gather wide input",
      "Define the real problem or prompt",
      "Generate freely: quantity over quality",
      "Step away: let the mind incubate",
      "Capture the connection / insight",
      "Make a rough version",
      "Get feedback & refine",
      "Good enough to ship?",
      "Ship it, then start again",
    ],
    branches: ["No", "Yes"],
  },
  "meaning-and-purpose": {
    title: "The Meaning-Making Cycle",
    steps: [
      "Clarify your real values",
      "Choose a direction / purpose",
      "Commit: work, love, contribution",
      "Act in line with values",
      "Reflect: is this true to me?",
      "Aligned & meaningful?",
      "Adjust course honestly",
      "Deepen & contribute beyond self",
    ],
    branches: ["No", "Yes"],
  },
  "human-flourishing": {
    title: "The Flourishing Loop",
    steps: [
      "Meet basic needs: autonomy, competence, connection",
      "Cultivate positive emotion",
      "Engage your strengths in flow",
      "Invest in close relationships",
      "Pursue meaning & contribution",
      "Accomplish what matters to you",
      "Flourishing or languishing?",
      "Adjust environment, habits & inputs",
      "Savor it, sustain it, give it back",
    ],
    branches: ["Languishing", "Flourishing"],
  },
  "the-1-000-insights": {
    title: "From Insight to Outcome",
    steps: [
      "Insight (cheap, abundant)",
      "Decide to apply it",
      "Small, consistent action",
      "Compounding over time",
      "Outcome (rare, priceless)",
      "Reflect & refine",
    ],
  },
  "the-leverage-codex": {
    title: "The Leverage Flywheel",
    steps: [
      "Specific knowledge",
      "Produce work",
      "Apply leverage (code + media)",
      "Reach & reputation",
      "Opportunities & capital",
      "Reinvest in skill & assets",
    ],
  },
};

const soundLab = {
  ctx: null,
  hum: null,
  gain: null,
  enable() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    this.ctx = new AudioContext();
    this.gain = this.ctx.createGain();
    this.gain.gain.value = 0.018;
    this.gain.connect(this.ctx.destination);
    this.hum = this.ctx.createOscillator();
    this.hum.type = "sine";
    this.hum.frequency.value = 58;
    this.hum.connect(this.gain);
    this.hum.start();
  },
  disable() {
    if (!this.ctx) return;
    this.hum?.stop();
    this.ctx.close();
    this.ctx = null;
    this.hum = null;
    this.gain = null;
  },
  blip(freq = 180, duration = 0.08) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "square";
    osc.frequency.value = freq;
    gain.gain.value = 0.025;
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
    osc.stop(this.ctx.currentTime + duration);
  },
};

function topic(name, roomType, summary, field, experiment, related) {
  return { id: slugify(name), name, roomType, summary, field, experiment, related };
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\$/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function normalizePath(path) {
  let normalized = path || "/";
  if (BASE_PATH && (normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`))) {
    normalized = normalized.slice(BASE_PATH.length) || "/";
  }
  if (normalized === "/index.html") return "/";
  return normalized.endsWith("/") && normalized.length > 1 ? normalized.slice(0, -1) : normalized;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function wingByRoute(route) {
  return WINGS.find((wing) => wing.route === route);
}

function wingById(id) {
  return WINGS.find((wing) => wing.id === id);
}

function findTopicByName(name) {
  for (const wing of WINGS) {
    const found = wing.rooms.find((room) => room.name === name);
    if (found) return { wing, topic: found };
  }
  return null;
}

function setSeo(title, description) {
  document.title = title;
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "description");
    document.head.append(meta);
  }
  meta.setAttribute("content", description);
}

function renderSiteFooter(currentWingId = null) {
  const canShowWingNav = Boolean(currentWingId) && state.access && !state.nameRequired;
  return `
    <footer class="site-footer">
      ${
        canShowWingNav
          ? `<nav class="footer-shells" aria-label="Visit another wing">
              <span>Move to another wing</span>
              ${WINGS.map(
                (wing) => `
                  <button
                    class="footer-shell ${currentWingId === wing.id ? "is-current" : ""}"
                    data-nav="${wing.route}"
                    aria-label="Go to Wing ${wing.roman}: ${escapeHtml(wing.title)}"
                    ${currentWingId === wing.id ? 'aria-current="page"' : ""}
                  >
                    ${wing.roman}
                  </button>
                `
              ).join("")}
            </nav>`
          : ""
      }
      <div class="footer-credit">
        © 2026 Becoming Human Again. All Rights Reserved. Designed by
        <a href="https://www.pearlinglim.com/" target="_blank" rel="noopener">Pearling</a>
      </div>
    </footer>
  `;
}

function navigate(path) {
  const normalized = normalizePath(path);
  history.pushState({}, "", withBasePath(normalized));
  state.route = normalized;
  state.activeTopic = null;
  state.mapOpen = false;
  render();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function render() {
  const main = document.querySelector("#main");

  if (!state.access || state.nameRequired) {
    setSeo("BECOMING HUMAN AGAIN | Clearance Gate", "Enter the animated gate of the secret knowledge laboratory.");
    main.innerHTML = renderGate();
  } else if (state.route === "/") {
    setSeo("BECOMING HUMAN AGAIN | Lobby", "The central lobby of BECOMING HUMAN AGAIN, with six clickable lab wings.");
    main.innerHTML = renderLobby();
  } else {
    const wing = wingByRoute(state.route);
    if (wing) {
      setSeo(
        `Wing ${wing.roman}: ${wing.title} | BECOMING HUMAN AGAIN`,
        `${wing.subtitle} Enter the ${wing.title} wing of BECOMING HUMAN AGAIN.`
      );
      main.innerHTML = wing.id === "vi" && !state.vaultAccess ? renderVaultAccess(wing) : renderWingPage(wing);
    } else {
      main.innerHTML = renderNotFound();
    }
  }

  renderOverlays();
  bindEvents();
}

function renderGate() {
  const askingName = state.nameRequired || state.gateStatus === "naming";
  return `
    <section class="gate-page ${state.gateStatus}" style="--gate-image: url('${ASSETS.gate}')">
      <div class="gate-bg" aria-hidden="true"></div>
      <div class="dust-field" aria-hidden="true">
        ${Array.from({ length: 26 }, (_, index) => `<i style="--i:${index}"></i>`).join("")}
      </div>
      <div class="gate-machine" aria-label="Locked entrance to BECOMING HUMAN AGAIN">
        <div class="warning-lights" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <div class="pipe pipe-a" aria-hidden="true"></div>
        <div class="pipe pipe-b" aria-hidden="true"></div>
        <div class="steam steam-a" aria-hidden="true"></div>
        <div class="steam steam-b" aria-hidden="true"></div>
        <div class="hanging-wire" aria-hidden="true"></div>
        <div class="camera-eye" aria-hidden="true"><span></span></div>
        <div class="paper-sign authorized">AUTHORIZED SPECIMENS ONLY</div>
        <div class="paper-sign note">Type the password to enter the lobby.</div>
        <div class="gate-leaf gate-left" aria-hidden="true">
          <span class="chain"></span>
        </div>
        <div class="gate-leaf gate-right" aria-hidden="true">
          <span class="chain"></span>
        </div>
        ${
          askingName
            ? `<form class="gate-terminal name-terminal" data-name-form>
                <p class="terminal-kicker">Identity Intake</p>
                <h1>WHO IS ENTERING?</h1>
                <label for="visitor-name">Your name for the lab record</label>
                <div class="keypad-row">
                  <input id="visitor-name" name="visitorName" type="text" autocomplete="name" maxlength="32" placeholder="Type your name..." />
                  <button type="submit">ENTER LOBBY</button>
                </div>
                <p class="gate-message" role="status">${escapeHtml(state.gateMessage || "Clearance accepted. The lobby wants to know what to call you.")}</p>
              </form>`
            : `<form class="gate-terminal" data-gate-form>
                <p class="terminal-kicker">Clearance Gate</p>
                <h1>BECOMING HUMAN AGAIN</h1>
                <label for="password-input">Lab clearance code</label>
                <div class="keypad-row">
                  <input id="password-input" name="password" type="password" autocomplete="off" placeholder="Enter lab clearance code..." />
                  <button type="submit">UNLOCK GATE</button>
                </div>
                <p class="gate-message" role="status">${escapeHtml(state.gateMessage)}</p>
              </form>`
        }
      </div>
      <div class="gate-fog" aria-hidden="true"></div>
      ${renderSiteFooter()}
    </section>
  `;
}

function renderLobby() {
  return `
    <section class="lobby-page" style="--lobby-image: url('${ASSETS.lobby}')">
      <div class="lobby-background" aria-hidden="true"></div>
      <div class="lobby-atmosphere" aria-hidden="true">
        <div class="floor-fog"></div>
        <div class="light-flicker"></div>
        <div class="dust-field lobby-dust">
          ${Array.from({ length: 32 }, (_, index) => `<i style="--i:${index}"></i>`).join("")}
        </div>
      </div>

      <header class="lobby-header">
        <div class="crooked-sign">
          <h1>BECOMING HUMAN AGAIN</h1>
          ${state.visitorName ? `<p class="welcome-line">Welcome, ${escapeHtml(state.visitorName)}</p>` : ""}
        </div>
        ${renderGlobalTools("lobby")}
      </header>

      <div class="hand-arrow arrow-one" aria-hidden="true">enter if curious</div>
      <div class="lab-orbit" aria-hidden="true">
        <span class="orbit-ring ring-one"></span>
        <span class="orbit-ring ring-two"></span>
        <span class="orbit-string string-a"></span>
        <span class="orbit-string string-b"></span>
        <span class="orbit-string string-c"></span>
        <span class="orbit-string string-d"></span>
        <span class="orbit-pin pin-a"></span>
        <span class="orbit-pin pin-b"></span>
        <span class="orbit-pin pin-c"></span>
        <span class="orbit-pin pin-d"></span>
        <span class="doodle doodle-flask"></span>
        <span class="doodle doodle-eye"></span>
        <span class="doodle doodle-spark"></span>
        <span class="orbit-caption caption-a">curiosity under glass</span>
        <span class="orbit-caption caption-b">classified but friendly</span>
      </div>

      <nav class="lobby-hotspots" aria-label="Laboratory wings">
        ${WINGS.map(renderLobbyHotspot).join("")}
      </nav>

      <footer class="lobby-footer">All findings are provisional. All specimens are alive.</footer>
      ${renderSiteFooter()}
    </section>
  `;
}

function renderLobbyHotspot(wing) {
  const selected = state.selectedWing === wing.id ? "is-selected" : "";
  return `
    <button
      class="lobby-hotspot ${wing.theme} ${selected}"
      style="--x:${wing.hotspot.x}; --y:${wing.hotspot.y};"
      data-wing-route="${wing.route}"
      aria-label="Enter Wing ${wing.roman}: ${escapeHtml(wing.title)}"
      data-tooltip="Enter Wing ${wing.roman}"
    >
      <span class="hotspot-plate">
        <span class="roman">Wing ${wing.roman}</span>
        <strong>${escapeHtml(wing.title)}</strong>
        <em>${escapeHtml(wing.subtitle)}</em>
      </span>
      <span class="hotspot-detail ${wing.hotspot.kind}" aria-hidden="true"></span>
      <span class="hotspot-micro">${escapeHtml(wing.micro)}</span>
    </button>
  `;
}

function renderGlobalTools(context) {
  const backButton =
    context === "wing"
      ? `<button class="tool-button" data-nav="/">Back to Lobby</button>`
      : "";
  return `
    <nav class="global-tools" aria-label="Laboratory navigation">
      ${backButton}
      <button class="tool-button map-tool" data-open-map><span aria-hidden="true"></span>Lab Map</button>
      <button class="tool-button danger exit-tool" data-exit-lab><span aria-hidden="true"></span>Exit Lab</button>
    </nav>
  `;
}

function renderVaultAccess(wing) {
  return `
    <section class="vault-page ${state.vaultStatus}">
      <div class="vault-scanner" aria-hidden="true"></div>
      <div class="redacted-rain" aria-hidden="true">
        <span>REDACTED</span><span>SEALED</span><span>REDACTED</span><span>ARCHIVE</span>
      </div>
      <div class="vault-shell">
        <button class="tool-button back-alone" data-nav="/">Back to Lobby</button>
        <div class="vault-door" aria-hidden="true">
          <div class="vault-wheel"></div>
          <div class="vault-bolts"></div>
        </div>
        <form class="vault-panel" data-vault-form>
          <p class="terminal-kicker">Wing ${wing.roman}</p>
          <h1>${escapeHtml(wing.title)}</h1>
          <p>${escapeHtml(wing.subtitle)}</p>
          <strong>RESTRICTED FINDINGS REQUIRE SECONDARY CLEARANCE.</strong>
          <label for="vault-code">Secondary clearance code</label>
          <div class="keypad-row">
            <input id="vault-code" name="vaultCode" type="password" autocomplete="off" placeholder="Enter archive clearance..." />
            <button type="submit">OPEN VAULT</button>
          </div>
          <p class="gate-message" role="status">${escapeHtml(state.vaultMessage)}</p>
        </form>
      </div>
      ${renderSiteFooter()}
    </section>
  `;
}

function renderWingPage(wing) {
  return `
    <section class="wing-page theme-${wing.theme}">
      <div class="wing-ambient" aria-hidden="true">
        <span class="ambient-one"></span>
        <span class="ambient-two"></span>
        <span class="ambient-three"></span>
      </div>
      <header class="wing-header">
        ${renderGlobalTools("wing")}
        <div class="wing-sign">
          <p>Wing ${wing.roman}</p>
          <h1>${escapeHtml(wing.title)}</h1>
          <span>${escapeHtml(wing.subtitle)}</span>
        </div>
        <p class="wing-description">${escapeHtml(wing.description)}</p>
      </header>

      <div class="wing-field">
        ${renderWingInstrument(wing)}
        <aside class="wing-lab-notes">
          <h2>Lab Notes</h2>
          <p>${escapeHtml(wing.note)}</p>
          <p>Mood: ${escapeHtml(wing.mood)}</p>
        </aside>
      </div>

      ${renderWingFieldBoard(wing)}

      ${wing.id === "iv" ? renderTerminal() : ""}
      ${renderSiteFooter(wing.id)}
    </section>
  `;
}

function renderWingFieldBoard(wing) {
  const board = WING_FIELD_BOARDS[wing.id];
  if (!board) return "";
  return `
    <section class="wing-field-board board-${wing.theme}" aria-labelledby="field-board-${wing.id}-title">
      <div class="field-board-copy">
        <p class="instrument-eyebrow">${escapeHtml(board.eyebrow)}</p>
        <h2 id="field-board-${wing.id}-title">${escapeHtml(board.title)}</h2>
        <p>${escapeHtml(board.description)}</p>
        <span>${escapeHtml(board.marker)}</span>
      </div>
      <div class="field-board-dossiers">
        ${wing.rooms
          .map((room, index) => {
            const flow = SOURCE_FLOW_CHARTS[room.id] || MODULE_CONTENT[room.id]?.flowChart;
            const trail = flow?.steps?.length
              ? flow.steps.slice(0, 3).map(escapeHtml).join(" / ")
              : escapeHtml(room.summary);
            return `
              <button
                class="case-dossier dossier-${index % 7}"
                data-open-topic="${wing.id}:${room.id}"
                aria-label="Open ${escapeHtml(room.name)} room in Wing ${wing.roman}"
              >
                <span>${escapeHtml(flow?.title || room.roomType)}</span>
                <strong>${escapeHtml(room.name)}</strong>
                <em>${trail}</em>
              </button>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderWingInstrument(wing) {
  const instrument = WING_INSTRUMENTS[wing.id];
  if (!instrument) return "";
  const output = state.wingToyMessage[wing.id] || instrument.defaultOutput;

  return `
    <section class="wing-instrument instrument-${wing.id}" aria-labelledby="instrument-${wing.id}-title">
      <div class="instrument-copy">
        <p class="instrument-eyebrow">${escapeHtml(instrument.eyebrow)}</p>
        <h2 id="instrument-${wing.id}-title">${escapeHtml(instrument.title)}</h2>
        <p>${escapeHtml(instrument.description)}</p>
        <div class="instrument-actions" aria-label="${escapeHtml(instrument.title)} controls">
          ${instrument.actions
            .map(
              ([label, response, frequency]) => `
                <button
                  type="button"
                  data-wing-toy="${wing.id}"
                  data-response="${escapeHtml(response)}"
                  data-frequency="${frequency}"
                >
                  ${escapeHtml(label)}
                </button>
              `
            )
            .join("")}
        </div>
        <output class="instrument-output" aria-live="polite">${escapeHtml(output)}</output>
      </div>
      <div class="instrument-stage stage-${instrument.stage}" aria-hidden="true">
        ${instrument.parts.map((part) => `<span>${escapeHtml(part)}</span>`).join("")}
      </div>
    </section>
  `;
}

function renderTerminal() {
  return `
    <section class="wing-terminal" aria-label="Technology wing terminal">
      <div class="terminal-screen">
        ${state.terminalLines.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
      </div>
      <form data-terminal-form class="terminal-command">
        <label for="terminal-input">Terminal command</label>
        <input id="terminal-input" name="command" autocomplete="off" placeholder="HELP" />
        <button type="submit">Run</button>
      </form>
    </section>
  `;
}

function renderNotFound() {
  setSeo("Lost Corridor | BECOMING HUMAN AGAIN", "A lost corridor in BECOMING HUMAN AGAIN.");
  return `
    <section class="lost-page">
      <div class="folder-modal inline-folder">
        <h1>Lost Corridor</h1>
        <p>This hallway has been mislabeled, repainted, or eaten by a filing error.</p>
        <button class="tool-button" data-nav="/">Back to Lobby</button>
      </div>
      ${renderSiteFooter()}
    </section>
  `;
}

function renderOverlays() {
  const root = document.querySelector("#modal-root");
  if (state.activeTopic) {
    const wing = wingById(state.activeTopic.wingId);
    const room = wing?.rooms.find((item) => item.id === state.activeTopic.topicId);
    root.innerHTML = wing && room ? renderTopicModal(wing, room) : "";
  } else if (state.mapOpen) {
    root.innerHTML = renderLabMap();
  } else {
    root.innerHTML = "";
  }
  bindOverlayEvents();
}

function renderParagraphs(paragraphs) {
  return (paragraphs || [])
    .filter(Boolean)
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");
}

function renderBullets(items) {
  return `
    <ul>
      ${(items || []).filter(Boolean).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
    </ul>
  `;
}

function renderLessonFiles(lessons) {
  if (!lessons?.length) return "";
  return `
    <section>
      <h2>Lessons / Findings</h2>
      <div class="lesson-stack">
        ${lessons
          .map(
            (lesson, index) => `
              <details class="lesson-file" ${index === 0 ? "open" : ""}>
                <summary>${escapeHtml(lesson.title)}</summary>
                ${renderParagraphs(lesson.body)}
              </details>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderFlowChart(flowChart) {
  if (!flowChart?.steps?.length) return "";
  return `
    <section>
      <h2>Flow Chart</h2>
      <div class="source-flow-panel">
        <div class="source-flow-title">${escapeHtml(flowChart.title)}</div>
        <ol class="source-flow-steps">
          ${flowChart.steps
            .map((step, index) => `<li style="--step:${index + 1}"><span>${escapeHtml(step)}</span></li>`)
            .join("")}
        </ol>
        ${
          flowChart.branches?.length
            ? `<div class="source-flow-branches">${flowChart.branches.map((branch) => `<span>${escapeHtml(branch)}</span>`).join("")}</div>`
            : ""
        }
      </div>
    </section>
  `;
}

function renderExtraSections(sections) {
  if (!sections?.length) return "";
  return `
    <section>
      <h2>Field Notes / Toolkits</h2>
      <div class="lesson-stack">
        ${sections
          .map(
            (section) => `
              <details class="lesson-file">
                <summary>${escapeHtml(section.title)}</summary>
                ${renderBullets(section.items)}
              </details>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderTopicModal(wing, room) {
  const content = MODULE_CONTENT[room.id];
  const flowChart = content?.flowChart || SOURCE_FLOW_CHARTS[room.id];
  const overview = content?.overview?.length ? content.overview : [room.summary];
  const principles = content?.principles?.length ? content.principles : [room.field];
  const exercises = content?.exercises?.length ? content.exercises : [room.experiment];
  const resources = content?.resources?.length
    ? content.resources
    : ["Add books, tools, videos, and references here when this room receives its resource shelf."];

  return `
    <div class="modal-backdrop" data-close-modal>
      <article class="folder-modal topic-file" role="dialog" aria-modal="true" aria-labelledby="topic-title" tabindex="-1">
        <button class="modal-close" data-close-modal aria-label="Close topic room">x</button>
        <div class="file-stamp">CLASSIFIED: ${escapeHtml(wing.title)}</div>
        <h1 id="topic-title">${escapeHtml(room.name)}</h1>
        <p class="classification">Classification: Wing ${wing.roman}, ${escapeHtml(wing.title)}</p>
        <section>
          <h2>Specimen Summary</h2>
          ${renderParagraphs(overview)}
        </section>
        ${renderFlowChart(flowChart)}
        <section>
          <h2>Core Questions</h2>
          <ul>
            <li>What does this domain reveal about human life?</li>
            <li>What are the common failure modes?</li>
            <li>What practical experiments can improve this area?</li>
          </ul>
        </section>
        <section>
          <h2>Principles</h2>
          ${renderBullets(principles)}
        </section>
        ${renderLessonFiles(content?.lessons)}
        ${renderExtraSections(content?.extras)}
        <section>
          <h2>Experiments / Exercises</h2>
          ${renderBullets(exercises)}
        </section>
        <section>
          <h2>Recommended Readings / Resources</h2>
          ${renderBullets(resources)}
        </section>
        <section>
          <h2>Related Rooms</h2>
          <div class="related-links">
            ${room.related
              .map((name) => {
                const match = findTopicByName(name);
                return match
                  ? `<button data-open-topic="${match.wing.id}:${match.topic.id}">${escapeHtml(name)}</button>`
                  : `<span>${escapeHtml(name)}</span>`;
              })
              .join("")}
          </div>
        </section>
      </article>
    </div>
  `;
}

function renderLabMap() {
  return `
    <div class="modal-backdrop" data-close-modal>
      <article class="folder-modal map-modal" role="dialog" aria-modal="true" aria-labelledby="map-title" tabindex="-1">
        <button class="modal-close" data-close-modal aria-label="Close lab map">x</button>
        <h1 id="map-title">Hand-Drawn Lab Map</h1>
        <div class="map-paper">
          <button class="map-node gate-node" data-close-modal>Gate</button>
          <button class="map-node lobby-node" data-nav="/">Lobby</button>
          ${WINGS.map(
            (wing, index) => `
              <button
                class="map-node wing-node node-${index}"
                data-nav="${wing.route}"
                aria-label="Go to Wing ${wing.roman}: ${escapeHtml(wing.title)}"
              >
                ${wing.roman}
              </button>
            `
          ).join("")}
          <span class="map-line line-a"></span>
          <span class="map-line line-b"></span>
          <span class="map-line line-c"></span>
          <span class="map-scribble">red arrows mean somebody was excited</span>
        </div>
      </article>
    </div>
  `;
}

function bindEvents() {
  document.querySelector("[data-gate-form]")?.addEventListener("submit", handleGateSubmit);
  document.querySelector("[data-name-form]")?.addEventListener("submit", handleNameSubmit);
  document.querySelector("[data-vault-form]")?.addEventListener("submit", handleVaultSubmit);
  document.querySelector("[data-terminal-form]")?.addEventListener("submit", handleTerminalSubmit);

  document.querySelectorAll("[data-wing-toy]").forEach((button) => {
    button.addEventListener("click", () => {
      const wingId = button.getAttribute("data-wing-toy");
      state.wingToyMessage[wingId] = button.getAttribute("data-response") || "";
      soundLab.blip(Number(button.getAttribute("data-frequency") || 250), 0.05);
      render();
    });
  });

  document.querySelectorAll("[data-wing-route]").forEach((button) => {
    button.addEventListener("click", () => {
      const route = button.getAttribute("data-wing-route");
      const wing = wingByRoute(route);
      state.selectedWing = wing?.id || null;
      soundLab.blip(260, 0.09);
      render();
      window.setTimeout(() => {
        state.selectedWing = null;
        navigate(route);
      }, 430);
    });
  });

  document.querySelectorAll("[data-nav]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      navigate(button.getAttribute("data-nav"));
    });
  });

  document.querySelectorAll("[data-open-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      const [wingId, topicId] = button.getAttribute("data-open-topic").split(":");
      state.activeTopic = { wingId, topicId };
      state.mapOpen = false;
      soundLab.blip(330, 0.05);
      renderOverlays();
      focusDialog();
    });
  });

  document.querySelectorAll("[data-open-map]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mapOpen = true;
      state.activeTopic = null;
      soundLab.blip(220, 0.05);
      renderOverlays();
      focusDialog();
    });
  });

  document.querySelectorAll("[data-exit-lab]").forEach((button) => {
    button.addEventListener("click", () => {
      sessionStorage.removeItem(ACCESS_KEY);
      sessionStorage.removeItem(VAULT_KEY);
      sessionStorage.removeItem(NAME_KEY);
      state.access = false;
      state.vaultAccess = false;
      state.visitorName = "";
      state.nameRequired = false;
      state.route = "/";
      state.selectedWing = null;
      state.gateStatus = "idle";
      state.gateMessage = "";
      history.pushState({}, "", withBasePath("/"));
      soundLab.disable();
      state.soundOn = false;
      render();
    });
  });

  const lobby = document.querySelector(".lobby-page");
  lobby?.addEventListener("mousemove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5).toFixed(3);
    const y = (event.clientY / window.innerHeight - 0.5).toFixed(3);
    lobby.style.setProperty("--px", x);
    lobby.style.setProperty("--py", y);
  });
}

function bindOverlayEvents() {
  document.querySelectorAll("[data-close-modal]").forEach((item) => {
    item.addEventListener("click", (event) => {
      if (event.target !== item && item.classList.contains("modal-backdrop")) return;
      state.activeTopic = null;
      state.mapOpen = false;
      renderOverlays();
    });
  });

  document.querySelectorAll("#modal-root [data-nav]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      navigate(button.getAttribute("data-nav"));
    });
  });

  document.querySelectorAll("#modal-root [data-open-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      const [wingId, topicId] = button.getAttribute("data-open-topic").split(":");
      state.activeTopic = { wingId, topicId };
      state.mapOpen = false;
      renderOverlays();
      focusDialog();
    });
  });
}

function focusDialog() {
  window.setTimeout(() => {
    document.querySelector('[role="dialog"]')?.focus();
  }, 0);
}

function handleGateSubmit(event) {
  event.preventDefault();
  const value = new FormData(event.currentTarget).get("password")?.toString().trim().toUpperCase();
  if (value === LAB_PASSWORD) {
    state.gateStatus = "opening";
    state.gateMessage = "CLEARANCE ACCEPTED. STAND BACK FROM THE GATE.";
    soundLab.blip(420, 0.12);
    render();
    window.setTimeout(() => {
      sessionStorage.setItem(ACCESS_KEY, "true");
      state.access = true;
      state.nameRequired = true;
      state.gateStatus = "naming";
      state.gateMessage = "";
      render();
    }, 1650);
  } else {
    state.gateStatus = "wrong";
    state.gateMessage = wrongGateMessages[Math.floor(Math.random() * wrongGateMessages.length)];
    soundLab.blip(90, 0.12);
    render();
    window.setTimeout(() => {
      if (state.gateStatus === "wrong") {
        state.gateStatus = "idle";
        render();
      }
    }, 650);
  }
}

function handleNameSubmit(event) {
  event.preventDefault();
  const rawName = new FormData(event.currentTarget).get("visitorName")?.toString().trim();
  const visitorName = rawName || "Researcher";
  sessionStorage.setItem(NAME_KEY, visitorName);
  sessionStorage.setItem(ACCESS_KEY, "true");
  state.visitorName = visitorName;
  state.access = true;
  state.nameRequired = false;
  state.gateStatus = "idle";
  state.gateMessage = "";
  navigate("/");
}

function handleVaultSubmit(event) {
  event.preventDefault();
  const value = new FormData(event.currentTarget).get("vaultCode")?.toString().trim().toUpperCase();
  if (value === LAB_PASSWORD) {
    state.vaultStatus = "opening";
    state.vaultMessage = "SECONDARY CLEARANCE ACCEPTED. ARCHIVE WAKING.";
    soundLab.blip(380, 0.12);
    render();
    window.setTimeout(() => {
      sessionStorage.setItem(VAULT_KEY, "true");
      state.vaultAccess = true;
      state.vaultStatus = "idle";
      state.vaultMessage = "";
      render();
    }, 1000);
  } else {
    state.vaultStatus = "wrong";
    state.vaultMessage = "Clearance rejected. The archive remains asleep.";
    soundLab.blip(80, 0.13);
    render();
    window.setTimeout(() => {
      if (state.vaultStatus === "wrong") {
        state.vaultStatus = "idle";
        render();
      }
    }, 700);
  }
}

function handleTerminalSubmit(event) {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input");
  const command = input.value.trim().toUpperCase();
  if (!command) return;
  const responses = {
    HELP: "AVAILABLE: HELP, SCAN, ETHICS, CREATE. Unavailable: certainty.",
    SCAN: "SCAN COMPLETE: attention leaks detected near pocket rectangles and infinite feeds.",
    ETHICS: "ETHICS NOTE: capability is not permission. Ask who benefits and who absorbs the cost.",
    CREATE: "CREATIVE ENGINE: mix one obsession, one constraint, one accident, and one honest edit.",
  };
  state.terminalLines = [
    ...state.terminalLines.slice(-6),
    `> ${command}`,
    responses[command] || "UNKNOWN COMMAND. The machine pretends not to understand.",
  ];
  soundLab.blip(300, 0.04);
  input.value = "";
  render();
}

window.addEventListener("popstate", () => {
  state.route = normalizePath(window.location.pathname);
  state.activeTopic = null;
  state.mapOpen = false;
  render();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && (state.activeTopic || state.mapOpen)) {
    state.activeTopic = null;
    state.mapOpen = false;
    renderOverlays();
  }
});

render();
