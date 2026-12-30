// The parts shelf. Each spec is [value, source]. The source says how far to trust the number:
// the less certain it is, the more the simulator varies it between robots.
export const SPREAD = { measured: 0.03, datasheet: 0.08, listing: 0.1, estimate: 0.25 };

export const PARTS = {
  // Motors that turn a wheel or a joint
  "nema17-42x34": { kind: "motor", type: "stepper", name: "NEMA 17 stepper, 1.5 A", mass: [230, "estimate"], torque: [0.28, "estimate"], rotor: [35, "estimate"], top: [45, "estimate"] },
  "nema17-small": { kind: "motor", type: "stepper", name: "NEMA 17 pancake stepper, 0.7 A", mass: [140, "estimate"], torque: [0.13, "estimate"], rotor: [18, "estimate"], top: [45, "estimate"] },
  "17hs19-1504h": { kind: "motor", type: "stepper", name: "STEPPERONLINE NEMA 17 17HS19-1504H, 1.5 A", mass: [350, "datasheet"], torque: [0.27, "estimate"], rotor: [68, "datasheet"], top: [45, "estimate"] },
  "jgb37-520": { kind: "motor", type: "dc", name: "JGB37-520 gear motor, 12 V", mass: [150, "estimate"], kv: [832, "estimate"], ohms: [5, "estimate"], idle: [0.1, "estimate"], gear: [30, "listing"], efficiency: [0.7, "estimate"], rotor: [8, "estimate"] },
  // Batteries
  // 3.6 V and at most 45 g per cell, https://lygte-info.dk/review/batteries2012/Samsung%20INR18650-25R%202500mAh%20(Green)%20UK.html
  "3x-18650": { kind: "battery", name: "3 x Samsung 25R cells, 10.8 V", mass: [135, "listing"], volts: [10.8, "listing"] },
  "lipo-3s-1300": { kind: "battery", name: "3S LiPo, 1300 mAh", mass: [115, "estimate"], volts: [11.1, "estimate"] },
  "lipo-4s-1500": { kind: "battery", name: "4S LiPo, 1500 mAh", mass: [175, "estimate"], volts: [14.8, "estimate"] },
  // Motors with a propeller. `thrust` is what they give at `volts`; `drop` is the share of that voltage lost in the winding.
  "2207-5in": { kind: "rotor", name: "2207 motor, 5 inch propeller", mass: [38, "estimate"], thrust: [11, "estimate"], volts: [14.8, "estimate"], drop: [0.1, "estimate"], lag: [0.04, "estimate"] },
  "1404-3in": { kind: "rotor", name: "1404 motor, 3 inch propeller", mass: [15, "estimate"], thrust: [3.6, "estimate"], volts: [14.8, "estimate"], drop: [0.15, "estimate"], lag: [0.03, "estimate"] },
  // Blowers for the levitation tube
  "blower-fast": { kind: "blower", name: "Fast blower", lag: [0.12, "estimate"], reserve: [1.6, "estimate"] },
  "blower-slow": { kind: "blower", name: "Slow blower", lag: [0.35, "estimate"], reserve: [1.35, "estimate"] },
};

/** Parts of one kind. A motor slot may also ask for one type of motor. */
export const ofKind = (kind, type) => Object.keys(PARTS).filter((id) => PARTS[id].kind === kind && (!type || PARTS[id].type === type));
