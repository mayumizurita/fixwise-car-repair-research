// FixWise sample quotes. All quotes are written for this demo, not real shops' quotes.
// Price ranges: RepairPal estimator pages (updated Sept 3, 2026), checked by our team in December 2026.
// group: "major" = can leave you stranded or costs over $500; "minor" = routine or under $500.

const RP = (slug) => `https://repairpal.com/estimator/${slug}-cost`;

export const SYMPTOMS = [
  { id: "wont-start", label: "Won't start or starts slowly", icon: "🔑",
    safety: { q: "Did the car shut off while you were driving?", stop: "Don't keep driving it. A car that shuts off while moving can lose power steering and brake assist. Get it towed to a shop." },
    tell: ["What happens when you turn the key: a click, slow cranking, or nothing?", "Do the dashboard lights and headlights come on?", "Did a jump-start work, and how old is the battery?"] },
  { id: "brakes", label: "Grinding or squealing brakes", icon: "🛑",
    safety: { q: "Does the brake pedal sink toward the floor, or does the car pull hard to one side when braking?", stop: "Stop driving. Soft or uneven brakes are a safety problem. Get the car towed to a shop." },
    tell: ["Is it a high squeal or a metal-on-metal grind?", "Does it happen every time you brake, or only sometimes?", "Has the brake warning light come on?"] },
  { id: "overheating", label: "Overheating or leaking coolant", icon: "🌡️",
    safety: { q: "Is the temperature gauge in the red, or is steam coming from under the hood?", stop: "Pull over and turn the engine off. Driving while overheating can ruin the engine. Don't open the hot radiator cap. Get it towed." },
    tell: ["When does the gauge climb: in traffic, on the highway, or all the time?", "Have you seen a puddle under the front? What color is it?", "Have you been adding coolant? How often?"] },
  { id: "check-engine", label: "Check-engine light is on", icon: "⚠️",
    safety: { q: "Is the check-engine light flashing?", stop: "A flashing light means a serious problem that can damage the engine. Slow down, avoid the highway, and get it checked today." },
    tell: ["Is the light steady or flashing?", "Did anything change: rough idle, less power, worse gas mileage?", "Did it come on after you got gas? A loose gas cap can turn it on."] },
  { id: "shaking", label: "Shakes, pulls or feels bouncy", icon: "〰️",
    safety: { q: "Is a tire visibly damaged, or does the steering wheel shake hard at highway speed?", stop: "Don't drive at highway speed. A damaged tire or loose part can fail suddenly. Get it checked before your next long drive." },
    tell: ["When does it happen: at a stop, while braking, or at certain speeds?", "Does the car pull to one side on a straight road?", "Does it bounce more than usual over bumps?"] },
  { id: "routine", label: "Routine service", icon: "🧰",
    safety: { q: "Is any warning light on right now?", stop: "Tell the shop about the warning light, and pick the matching problem too. A warning light is more urgent than routine service." },
    tell: ["Your car's mileage and when it was last serviced.", "What your owner's manual says is due at this mileage.", "Anything new you've noticed, even if small."] },
];

export const SIGNS = {
  "front-brakes": "Squeals when braking. Grinding usually means the pads are worn through.",
  alternator: "Battery light on while driving, dim lights, battery keeps dying.",
  starter: "One click when you turn the key, but the dash lights still work.",
  radiator: "Coolant leak under the front, temperature gauge climbing.",
  "water-pump": "Leak near the front of the engine, sometimes a whining noise.",
  struts: "Bouncy ride, nose dips when braking, uneven tire wear.",
  "oxygen-sensor": "Steady check-engine light and worse gas mileage, car drives normally.",
  "oil-change": "Due by mileage, or the oil-change light is on.",
  battery: "Slow cranking, especially on cold mornings. Batteries often last 3 to 5 years.",
  wipers: "Streaks, squeaks or skipping on the glass.",
  "engine-air-filter": "Due by mileage. Very dirty filters can lower gas mileage a little.",
  "cabin-air-filter": "Weak air from the vents or a musty smell.",
  "spark-plugs": "Rough idle, shaking at stops, or a misfire code.",
  alignment: "Car pulls to one side, steering wheel off-center.",
  "check-engine-test": "The usual first step. The shop reads the code to find the cause.",
};

export const NOQUOTE_QUESTIONS = [
  { id: "dx-fee", text: "Is there a fee to find the problem, and does it go toward the repair?", why: "FTC Auto Repair Basics" },
  { id: "written", text: "Will you give me a written estimate with parts and labor before doing any work?", why: "FTC Auto Repair Basics" },
  { id: "approval", text: "Will you call me for approval before doing any work that goes over the estimate?", why: "FTC Auto Repair Basics" },
];

export const SERVICES = [
  // ---------- major ----------
  {
    id: "front-brakes", name: "Front brakes", group: "major", icon: "🛑", symptoms: ["brakes"],
    blurb: "Pads, rotors and a fluid flush",
    lines: [
      { name: "Front brake pads", parts: 150, labor: 110, urgency: "now", why: "Pads are what stop the car. Fix now if you hear grinding or the shop measured them below the minimum. Ask to see the measurement." },
      { name: "Front rotors (2)", parts: 240, labor: 160, urgency: "soon", why: "Rotors are the discs the pads squeeze. Worn rotors can often be resurfaced instead of replaced. Ask which one they need." },
      { name: "Brake fluid flush", parts: 30, labor: 90, urgency: "wait", why: "Fresh fluid keeps brakes working well, but it is usually done on a schedule. Check your owner's manual for the interval." },
    ],
    ranges: [
      { label: "Brake pad replacement", low: 335, high: 394, source: RP("brake-pad-replacement") },
      { label: "Brake rotor replacement", low: 574, high: 698, source: RP("brake-rotor-replacement") },
    ],
    questions: [
      { id: "pad-measure", text: "Can you show me the pad measurement or the worn pads?" },
      { id: "resurface", text: "Can the rotors be resurfaced instead of replaced?" },
    ],
  },
  {
    id: "alternator", name: "Alternator", group: "major", icon: "⚡", symptoms: ["wont-start"],
    blurb: "Charges the battery while you drive",
    lines: [
      { name: "Alternator replacement", parts: 620, labor: 260, urgency: "now", why: "If the alternator fails, the car can die while you drive. Fix soon if the battery light is on, and avoid long trips until then." },
      { name: "Serpentine belt", parts: 45, labor: 55, urgency: "wait", why: "This belt turns the alternator. Ask whether yours is actually cracked or worn, or just being replaced because it is easy to do now." },
    ],
    ranges: [{ label: "Alternator replacement", low: 809, high: 1088, source: RP("alternator-replacement") }],
    questions: [
      { id: "charging-test", text: "Can you show me the charging system test result?" },
      { id: "belt-worn", text: "Is the belt actually worn, or optional?" },
    ],
  },
  {
    id: "starter", name: "Starter", group: "major", icon: "🔑", symptoms: ["wont-start"],
    blurb: "Clicking but not starting",
    lines: [
      { name: "Starter motor replacement", parts: 420, labor: 230, urgency: "soon", why: "A bad starter won't fail while you drive, but the car may not start next time. Ask how they ruled out the battery first." },
      { name: "Battery cable cleaning", parts: 5, labor: 45, urgency: "wait", why: "Loose or dirty cables can look like a bad starter. Cleaning them is cheap, so ask if they tried this first." },
    ],
    ranges: [{ label: "Starter motor replacement", low: 565, high: 796, source: RP("starter-replacement") }],
    questions: [
      { id: "ruled-out-battery", text: "How did you rule out the battery and cables?" },
      { id: "starter-warranty", text: "Is the starter new or remanufactured, and what is the warranty?" },
    ],
  },
  {
    id: "radiator", name: "Radiator", group: "major", icon: "🌡️", symptoms: ["overheating"],
    blurb: "Keeps the engine from overheating",
    lines: [
      { name: "Radiator replacement", parts: 780, labor: 620, urgency: "now", why: "Driving while the engine overheats can ruin it. If the temperature gauge is high, stop driving and get it towed." },
      { name: "Coolant refill", parts: 45, labor: 35, urgency: "soon", why: "New coolant is needed after a radiator swap. Ask if it is already included in the radiator price." },
    ],
    ranges: [{ label: "Radiator replacement", low: 1368, high: 1550, source: RP("radiator-replacement") }],
    questions: [
      { id: "leak-proof", text: "Can you show me where it is leaking?" },
      { id: "coolant-included", text: "Is the coolant already included in the radiator price?" },
    ],
  },
  {
    id: "water-pump", name: "Water pump", group: "major", icon: "💧", symptoms: ["overheating"],
    blurb: "Moves coolant through the engine",
    lines: [
      { name: "Water pump replacement", parts: 420, labor: 560, urgency: "now", why: "A failing pump can make the engine overheat quickly. Fix now if it is leaking or the engine runs hot." },
      { name: "Thermostat", parts: 60, labor: 90, urgency: "wait", why: "Some shops replace this at the same time because the parts are nearby. Ask whether yours is actually faulty." },
    ],
    ranges: [{ label: "Water pump replacement", low: 891, high: 1135, source: RP("water-pump-replacement") }],
    questions: [
      { id: "pump-evidence", text: "What shows the water pump is failing?" },
      { id: "thermostat-needed", text: "Is the thermostat faulty, or optional while you are in there?" },
    ],
  },
  {
    id: "struts", name: "Shocks or struts", group: "major", icon: "〰️", symptoms: ["shaking"],
    blurb: "Bouncy ride or nose dives when braking",
    lines: [
      { name: "Front struts (2)", parts: 640, labor: 520, urgency: "soon", why: "Worn struts make the car harder to control and stop. Ask the shop to show you the leak or bounce test." },
      { name: "Wheel alignment", parts: 0, labor: 200, urgency: "soon", why: "An alignment is usually needed after new struts so your tires don't wear out unevenly." },
    ],
    ranges: [
      { label: "Shock or strut replacement", low: 1144, high: 1348, source: RP("suspension-shock-or-strut-replacement") },
      { label: "Wheel alignment", low: 186, high: 273, source: RP("wheel-alignment") },
    ],
    questions: [
      { id: "strut-test", text: "Can you show me the leak or the bounce test?" },
      { id: "how-many-corners", text: "Is this for two corners or all four?" },
    ],
  },
  {
    id: "oxygen-sensor", name: "Oxygen sensor", group: "major", icon: "⚠️", symptoms: ["check-engine"],
    blurb: "A common check-engine light cause",
    lines: [
      { name: "Oxygen sensor replacement", parts: 310, labor: 160, urgency: "soon", why: "A bad sensor hurts gas mileage and emissions, but it is rarely a safety issue. Ask for the code they read." },
      { name: "Exhaust leak check", parts: 0, labor: 80, urgency: "wait", why: "A leak can make a good sensor read wrong. Ask if they checked for one before replacing the sensor." },
    ],
    ranges: [{ label: "Oxygen sensor replacement", low: 440, high: 523, source: RP("oxygen-sensor-replacement") }],
    questions: [
      { id: "which-code", text: "Which trouble code did you read, and can I have a printout?" },
      { id: "which-sensor", text: "Which sensor is it: upstream or downstream?" },
    ],
  },
  // ---------- minor ----------
  {
    id: "oil-change", name: "Oil change", group: "minor", icon: "🛢️", symptoms: ["routine"],
    blurb: "Oil and filter, plus a cabin air filter",
    lines: [
      { name: "Engine oil and filter change", parts: 105, labor: 65, urgency: "soon", why: "Old oil wears the engine faster. Do it soon if you are at or past the mileage in your owner's manual." },
      { name: "Cabin air filter", parts: 45, labor: 40, urgency: "wait", why: "This filter cleans the air you breathe inside the car. It does not affect safety, so it can wait." },
    ],
    ranges: [
      { label: "Engine oil and filter change", low: 160, high: 188, source: RP("oil-change") },
      { label: "Cabin air filter replacement", low: 91, high: 114, source: RP("cabin-air-filter-replacement") },
    ],
    questions: [
      { id: "oil-type", text: "Which oil type does my car need, and is that what you are using?" },
      { id: "cabin-today", text: "Does the cabin air filter need to be done today?" },
    ],
  },
  {
    id: "battery", name: "Battery", group: "minor", icon: "🔋", symptoms: ["wont-start"],
    blurb: "New 12-volt battery and terminal cleaning",
    lines: [
      { name: "12-volt battery replacement", parts: 375, labor: 80, urgency: "soon", why: "A weak battery can leave you stuck, but it rarely fails without warning. Ask for the battery test result before you pay." },
      { name: "Battery terminal cleaning", parts: 5, labor: 35, urgency: "wait", why: "Cleaning off corrosion helps the car start. It is quick and cheap to do yourself with a wire brush." },
    ],
    ranges: [{ label: "12-volt battery replacement", low: 456, high: 493, source: RP("battery-replacement") }],
    questions: [
      { id: "battery-test", text: "Can you show me the battery test result?" },
      { id: "battery-warranty", text: "How long is the warranty on the new battery?" },
    ],
  },
  {
    id: "wipers", name: "Wiper blades", group: "minor", icon: "🌧️", symptoms: ["routine"],
    blurb: "Streaky or squeaky wipers",
    lines: [
      { name: "Front wiper blades (2)", parts: 45, labor: 20, urgency: "soon", why: "Bad wipers make it hard to see in rain. Many auto parts stores will put new blades on for free." },
    ],
    ranges: [],
    questions: [
      { id: "wiper-size", text: "Which blade size does my car use?" },
      { id: "wiper-labor", text: "Is there a labor charge just to put the blades on?" },
    ],
  },
  {
    id: "engine-air-filter", name: "Engine air filter", group: "minor", icon: "🌬️", symptoms: ["routine"],
    blurb: "Lets clean air into the engine",
    lines: [
      { name: "Engine air filter", parts: 45, labor: 40, urgency: "wait", why: "A dirty filter can lower gas mileage a little. It is usually replaced on a schedule and is easy to do yourself." },
    ],
    ranges: [{ label: "Engine air filter replacement", low: 79, high: 99, source: RP("air-filter-replacement") }],
    questions: [
      { id: "show-filter", text: "Can you show me the old filter?" },
      { id: "filter-schedule", text: "When does my owner's manual say this is due?" },
    ],
  },
  {
    id: "cabin-air-filter", name: "Cabin air filter", group: "minor", icon: "🍃", symptoms: ["routine"],
    blurb: "Cleans the air inside the car",
    lines: [
      { name: "Cabin air filter", parts: 50, labor: 50, urgency: "wait", why: "This filter only affects the air you breathe inside. It does not affect safety, so it can wait." },
    ],
    ranges: [{ label: "Cabin air filter replacement", low: 91, high: 114, source: RP("cabin-air-filter-replacement") }],
    questions: [
      { id: "show-cabin", text: "Can you show me how dirty the old filter is?" },
      { id: "cabin-diy", text: "Is this something I could replace myself?" },
    ],
  },
  {
    id: "spark-plugs", name: "Spark plugs", group: "minor", icon: "✨", symptoms: ["check-engine", "shaking", "routine"],
    blurb: "Rough idle or misfires",
    lines: [
      { name: "Spark plug replacement", parts: 120, labor: 230, urgency: "soon", why: "Worn plugs can cause misfires and lower gas mileage. They are usually replaced on a mileage schedule." },
      { name: "Ignition coil inspection", parts: 0, labor: 60, urgency: "wait", why: "Ask if this is needed or if they already found a problem with a coil." },
    ],
    ranges: [{ label: "Spark plug replacement", low: 288, high: 399, source: RP("spark-plug-replacement") }],
    questions: [
      { id: "plug-mileage", text: "What mileage does my manual list for spark plugs?" },
      { id: "misfire-code", text: "Did you read a misfire code? Which cylinder?" },
    ],
  },
  {
    id: "alignment", name: "Wheel alignment", group: "minor", icon: "🛞", symptoms: ["shaking"],
    blurb: "Car pulls to one side",
    lines: [
      { name: "Wheel alignment", parts: 0, labor: 220, urgency: "soon", why: "A car that pulls wears out tires faster. Ask for the before-and-after printout." },
      { name: "Tire rotation", parts: 0, labor: 40, urgency: "wait", why: "Rotating tires helps them wear evenly. Some tire shops do this for free." },
    ],
    ranges: [{ label: "Wheel alignment", low: 186, high: 273, source: RP("wheel-alignment") }],
    questions: [
      { id: "align-printout", text: "Can I get the before-and-after alignment printout?" },
      { id: "rotation-free", text: "Is the tire rotation free with the alignment?" },
    ],
  },
  {
    id: "check-engine-test", name: "Check-engine light test", group: "minor", icon: "🔍", symptoms: ["check-engine"],
    blurb: "Find out why the light is on",
    lines: [
      { name: "Check-engine light diagnosis", parts: 0, labor: 150, urgency: "soon", why: "A steady light is usually not an emergency. A flashing light means stop driving soon and get it checked." },
    ],
    ranges: [{ label: "Check-engine-light diagnosis", low: 125, high: 183, source: RP("check-engine-light-diagnosis-testing") }],
    questions: [
      { id: "test-credit", text: "Will the test fee go toward the repair if I fix it here?" },
      { id: "code-printout", text: "Can I have the trouble codes in writing?" },
    ],
  },
];
