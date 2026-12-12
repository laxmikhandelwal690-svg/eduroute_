export type LogicBlockType = "IF" | "ELSE" | "LOOP";

export type LogicBlock = {
  id: string;
  type: LogicBlockType;
  condition?: string;
  action: string;
  repeat?: number;
};

export type LogicScenarioId = "smart-irrigation" | "smart-traffic" | "solar-battery";

export type LogicScenario = {
  id: LogicScenarioId;
  title: { en: string; hi: string };
  objective: { en: string; hi: string };
  variables: Record<string, number | boolean>;
  variableLabels: Record<string, { en: string; hi: string }>;
  conditions: { id: string; label: { en: string; hi: string }; test: (vars: Record<string, number | boolean>) => boolean }[];
  actions: { id: string; label: { en: string; hi: string }; apply: (vars: Record<string, number | boolean>) => Record<string, number | boolean> }[];
  defaultBlocks: LogicBlock[];
  success: (vars: Record<string, number | boolean>) => boolean;
};

export type TraceStep = {
  blockId: string;
  line: number;
  type: LogicBlockType;
  condition?: string;
  conditionResult?: boolean;
  action: string;
  message: { en: string; hi: string };
  vars: Record<string, number | boolean>;
  activeBranch: "then" | "else" | "loop" | "skip";
};

function cloneVars(vars: Record<string, number | boolean>) {
  return { ...vars };
}

export const LOGIC_SCENARIOS: LogicScenario[] = [
  {
    id: "smart-irrigation",
    title: { en: "Smart Irrigation Controller", hi: "Smart Irrigation Controller" },
    objective: { en: "Water the crop only when soil is dry, and stop when it is wet.", hi: "Soil dry ho tab paani do, wet ho to pump band karo." },
    variables: { soilMoisture: 28, tankLevel: 70, pumpOn: false, watered: false },
    variableLabels: {
      soilMoisture: { en: "Soil moisture %", hi: "Soil moisture %" },
      tankLevel: { en: "Tank level %", hi: "Tank level %" },
      pumpOn: { en: "Pump ON", hi: "Pump ON" },
      watered: { en: "Crop watered", hi: "Crop watered" },
    },
    conditions: [
      { id: "soil_dry", label: { en: "soil moisture < 35", hi: "soil moisture < 35" }, test: (v) => Number(v.soilMoisture) < 35 },
      { id: "tank_ok", label: { en: "tank level > 20", hi: "tank level > 20" }, test: (v) => Number(v.tankLevel) > 20 },
      { id: "soil_wet", label: { en: "soil moisture >= 60", hi: "soil moisture >= 60" }, test: (v) => Number(v.soilMoisture) >= 60 },
    ],
    actions: [
      { id: "pump_on", label: { en: "Turn pump ON", hi: "Pump ON karo" }, apply: (v) => ({ ...v, pumpOn: true }) },
      { id: "water_crop", label: { en: "Water crop for 1 cycle", hi: "1 cycle paani do" }, apply: (v) => ({ ...v, soilMoisture: Math.min(100, Number(v.soilMoisture) + 18), tankLevel: Math.max(0, Number(v.tankLevel) - 10), watered: true, pumpOn: true }) },
      { id: "pump_off", label: { en: "Turn pump OFF", hi: "Pump OFF karo" }, apply: (v) => ({ ...v, pumpOn: false }) },
      { id: "alert", label: { en: "Send low-water alert", hi: "Low-water alert bhejo" }, apply: (v) => ({ ...v, alert: true, pumpOn: false }) },
    ],
    defaultBlocks: [
      { id: "b1", type: "IF", condition: "soil_dry", action: "water_crop" },
      { id: "b2", type: "ELSE", action: "pump_off" },
      { id: "b3", type: "LOOP", action: "water_crop", repeat: 2 },
      { id: "b4", type: "IF", condition: "soil_wet", action: "pump_off" },
    ],
    success: (v) => Number(v.soilMoisture) >= 55 && v.pumpOn === false && Number(v.tankLevel) >= 20,
  },
  {
    id: "smart-traffic",
    title: { en: "Smart Traffic Signal", hi: "Smart Traffic Signal" },
    objective: { en: "Let traffic move safely when cars are waiting, then switch to pedestrian walk.", hi: "Cars wait kar rahi hon to safe green do, phir pedestrian walk karo." },
    variables: { carsWaiting: 6, pedestrianWaiting: true, signalGreen: false, pedestrianWalk: false, cycles: 0 },
    variableLabels: {
      carsWaiting: { en: "Cars waiting", hi: "Cars waiting" },
      pedestrianWaiting: { en: "Pedestrian waiting", hi: "Pedestrian waiting" },
      signalGreen: { en: "Green signal", hi: "Green signal" },
      pedestrianWalk: { en: "Pedestrian walk", hi: "Pedestrian walk" },
      cycles: { en: "Cycles run", hi: "Cycles run" },
    },
    conditions: [
      { id: "cars", label: { en: "cars waiting > 3", hi: "cars waiting > 3" }, test: (v) => Number(v.carsWaiting) > 3 },
      { id: "ped", label: { en: "pedestrian is waiting", hi: "pedestrian waiting hai" }, test: (v) => Boolean(v.pedestrianWaiting) },
      { id: "clear", label: { en: "cars waiting <= 2", hi: "cars waiting <= 2" }, test: (v) => Number(v.carsWaiting) <= 2 },
    ],
    actions: [
      { id: "green", label: { en: "Set signal GREEN", hi: "Signal GREEN karo" }, apply: (v) => ({ ...v, signalGreen: true, pedestrianWalk: false }) },
      { id: "release", label: { en: "Release 2 cars", hi: "2 cars nikalo" }, apply: (v) => ({ ...v, carsWaiting: Math.max(0, Number(v.carsWaiting) - 2), cycles: Number(v.cycles) + 1, signalGreen: true }) },
      { id: "walk", label: { en: "Set PEDESTRIAN WALK", hi: "Pedestrian WALK karo" }, apply: (v) => ({ ...v, signalGreen: false, pedestrianWalk: true, pedestrianWaiting: false }) },
      { id: "stop", label: { en: "Set signal RED", hi: "Signal RED karo" }, apply: (v) => ({ ...v, signalGreen: false }) },
    ],
    defaultBlocks: [
      { id: "b1", type: "IF", condition: "cars", action: "green" },
      { id: "b2", type: "LOOP", action: "release", repeat: 2 },
      { id: "b3", type: "IF", condition: "ped", action: "walk" },
      { id: "b4", type: "ELSE", action: "stop" },
    ],
    success: (v) => Number(v.carsWaiting) <= 2 && v.pedestrianWalk === true && v.signalGreen === false,
  },
  {
    id: "solar-battery",
    title: { en: "Solar Battery Controller", hi: "Solar Battery Controller" },
    objective: { en: "Charge battery from solar when sun is available, and power the home safely at night.", hi: "Sun ho to battery charge karo, raat ko ghar ko safe power do." },
    variables: { sunlight: 80, battery: 25, homePowered: false, charging: false, night: false },
    variableLabels: {
      sunlight: { en: "Sunlight %", hi: "Sunlight %" },
      battery: { en: "Battery %", hi: "Battery %" },
      homePowered: { en: "Home powered", hi: "Home powered" },
      charging: { en: "Charging", hi: "Charging" },
      night: { en: "Night mode", hi: "Night mode" },
    },
    conditions: [
      { id: "sun", label: { en: "sunlight > 50", hi: "sunlight > 50" }, test: (v) => Number(v.sunlight) > 50 },
      { id: "lowbat", label: { en: "battery < 70", hi: "battery < 70" }, test: (v) => Number(v.battery) < 70 },
      { id: "night", label: { en: "night mode is ON", hi: "night mode ON hai" }, test: (v) => Boolean(v.night) },
    ],
    actions: [
      { id: "charge", label: { en: "Charge battery", hi: "Battery charge karo" }, apply: (v) => ({ ...v, battery: Math.min(100, Number(v.battery) + 20), charging: true }) },
      { id: "power_home", label: { en: "Power home from battery", hi: "Battery se home power do" }, apply: (v) => ({ ...v, homePowered: true, battery: Math.max(0, Number(v.battery) - 10), charging: false }) },
      { id: "sleep", label: { en: "Stop charging", hi: "Charging roko" }, apply: (v) => ({ ...v, charging: false }) },
      { id: "set_night", label: { en: "Switch to night mode", hi: "Night mode ON karo" }, apply: (v) => ({ ...v, night: true, sunlight: 0 }) },
    ],
    defaultBlocks: [
      { id: "b1", type: "IF", condition: "sun", action: "charge" },
      { id: "b2", type: "LOOP", action: "charge", repeat: 2 },
      { id: "b3", type: "IF", condition: "sun", action: "set_night" },
      { id: "b4", type: "IF", condition: "night", action: "power_home" },
    ],
    success: (v) => Number(v.battery) >= 60 && v.homePowered === true,
  },
];

export function getLogicScenario(id: LogicScenarioId) {
  return LOGIC_SCENARIOS.find((s) => s.id === id) ?? LOGIC_SCENARIOS[0];
}

export function runLogicBlocks(scenario: LogicScenario, blocks: LogicBlock[]): TraceStep[] {
  let vars = cloneVars(scenario.variables);
  const trace: TraceStep[] = [];
  const maxSteps = 40;

  const push = (step: Omit<TraceStep, "vars" | "line">) => {
    trace.push({ ...step, line: trace.length + 1, vars: cloneVars(vars) });
  };

  let lastIfResult: boolean | null = null;
  for (let i = 0; i < blocks.length && trace.length < maxSteps; i++) {
    const block = blocks[i];
    if (block.type === "LOOP") {
      const repeat = clamp(Math.round(block.repeat ?? 1), 1, 5);
      for (let r = 0; r < repeat && trace.length < maxSteps; r++) {
        vars = applyAction(scenario, block.action, vars);
        push({
          blockId: block.id,
          type: "LOOP",
          action: block.action,
          activeBranch: "loop",
          message: {
            en: `Loop ${r + 1}/${repeat}: ${labelAction(scenario, block.action, "en")}.`,
            hi: `Loop ${r + 1}/${repeat}: ${labelAction(scenario, block.action, "hi")}.`,
          },
        });
      }
      continue;
    }

    const condition = block.condition ? scenario.conditions.find((c) => c.id === block.condition) : undefined;
    if (block.type === "IF") {
      const result = condition ? condition.test(vars) : true;
      lastIfResult = result;
      if (result) {
        vars = applyAction(scenario, block.action, vars);
        push({
          blockId: block.id,
          type: block.type,
          condition: block.condition,
          conditionResult: result,
          action: block.action,
          activeBranch: "then",
          message: {
            en: `IF ${labelCondition(scenario, block.condition, "en")} is true → ${labelAction(scenario, block.action, "en")}.`,
            hi: `IF ${labelCondition(scenario, block.condition, "hi")} true hai → ${labelAction(scenario, block.action, "hi")}.`,
          },
        });
      } else {
        push({
          blockId: block.id,
          type: block.type,
          condition: block.condition,
          conditionResult: result,
          action: block.action,
          activeBranch: "skip",
          message: {
            en: `IF ${labelCondition(scenario, block.condition, "en")} is false → skipped.`,
            hi: `IF ${labelCondition(scenario, block.condition, "hi")} false hai → skip.`,
          },
        });
      }
      continue;
    }

    // ELSE
    const shouldRun = lastIfResult === false;
    if (shouldRun) {
      vars = applyAction(scenario, block.action, vars);
      push({
        blockId: block.id,
        type: block.type,
        condition: block.condition,
        conditionResult: undefined,
        action: block.action,
        activeBranch: "else",
        message: {
          en: `ELSE path ran because the previous IF was false → ${labelAction(scenario, block.action, "en")}.`,
          hi: `ELSE path chala kyunki pichla IF false tha → ${labelAction(scenario, block.action, "hi")}.`,
        },
      });
    } else {
      push({
        blockId: block.id,
        type: block.type,
        condition: block.condition,
        conditionResult: undefined,
        action: block.action,
        activeBranch: "skip",
        message: {
          en: `ELSE skipped because the previous IF was true.`,
          hi: `ELSE skip hua kyunki pichla IF true tha.`,
        },
      });
    }
  }

  return trace;
}

export function evaluateLogicRun(scenario: LogicScenario, blocks: LogicBlock[]) {
  const trace = runLogicBlocks(scenario, blocks);
  const finalVars = trace.length ? trace[trace.length - 1].vars : cloneVars(scenario.variables);
  return { trace, finalVars, success: scenario.success(finalVars) };
}

function applyAction(scenario: LogicScenario, actionId: string, vars: Record<string, number | boolean>) {
  const action = scenario.actions.find((a) => a.id === actionId);
  return action ? action.apply(vars) : { ...vars };
}
function labelCondition(scenario: LogicScenario, conditionId: string | undefined, lang: "en" | "hi") {
  const condition = scenario.conditions.find((c) => c.id === conditionId);
  return condition ? condition.label[lang] : conditionId ?? "";
}
function labelAction(scenario: LogicScenario, actionId: string, lang: "en" | "hi") {
  const action = scenario.actions.find((a) => a.id === actionId);
  return action ? action.label[lang] : actionId;
}
function clamp(value: number, min: number, max: number) { return Math.min(max, Math.max(min, value)); }
