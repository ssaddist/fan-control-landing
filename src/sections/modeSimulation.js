export const SIM = {
  duration: 240,
  step: 2,
  loadStart: 30,
  loadEnd: 150,
  threshold: 80,
  hysteresis: 5,
  minOnSeconds: 60,
  smoothingSamples: 5,
  autoRpm: 5100,
  maxRpm: 6800,
  tempMin: 30,
  tempMax: 100,
  rpmScaleMax: 10000,
};

const ambient = 45;
const loadHeat = 55;
const idleHeat = 11;
const coolingPerRpm = 35 / 7000;
const inertia = 0.07;

function systemRpm(temp) {
  return Math.min(4000, 2300 + Math.max(0, temp - 70) * 55);
}

export function simulate(mode) {
  const samples = [];
  let temp = 56;
  let autoOn = false;
  let onSince = 0;
  const history = [];

  for (let t = 0; t <= SIM.duration; t += SIM.step) {
    history.push(temp);
    const recent = history.slice(-SIM.smoothingSamples);
    const smoothed = recent.reduce((a, b) => a + b, 0) / recent.length;

    let rpm;
    if (mode === 'max') {
      rpm = SIM.maxRpm;
    } else if (mode === 'auto') {
      if (!autoOn && smoothed >= SIM.threshold) {
        autoOn = true;
        onSince = t;
      } else if (autoOn && smoothed <= SIM.threshold - SIM.hysteresis && t - onSince >= SIM.minOnSeconds) {
        autoOn = false;
      }
      rpm = autoOn ? SIM.autoRpm : systemRpm(temp);
    } else {
      rpm = systemRpm(temp);
    }

    samples.push({ t, temp, rpm });

    const loaded = t >= SIM.loadStart && t < SIM.loadEnd;
    const target = Math.max(40, ambient + (loaded ? loadHeat : idleHeat) - rpm * coolingPerRpm);
    temp += (target - temp) * inertia;
  }
  return samples;
}
