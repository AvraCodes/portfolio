// The site's sound, made from oscillators and noise. It only needs an audio context, so it can also be rendered offline.

const shots = {
  hover: { type: "sine", from: 1900, to: 1500, time: 0.05, gain: 0.05, wet: 0.1, every: 0.06 },
  press: { type: "triangle", from: 420, to: 150, time: 0.11, gain: 0.22, wet: 0.15, every: 0.05 },
  tick: { type: "square", from: 2600, to: 2300, time: 0.018, gain: 0.03, wet: 0.05, every: 0.045 },
  chapter: { type: "sine", from: 587, to: 584, time: 1.1, gain: 0.07, wet: 0.8, every: 0.8 },
  on: { type: "sine", from: 440, to: 880, time: 0.28, gain: 0.1, wet: 0.5, every: 0.1 },
} satisfies Record<string, { type: OscillatorType; from: number; to: number; time: number; gain: number; wet: number; every: number }>;
export type Shot = keyof typeof shots;

/** One four-note chord per chapter, in semitones from A2. */
const chords: Record<string, number[]> = {
  "02": [0, 7, 12, 16], "03": [-4, 3, 8, 15], "04": [-2, 5, 10, 14], "05": [-7, 0, 9, 12],
  "06": [-5, 2, 7, 11], "07": [-4, 3, 12, 15], "08": [0, 7, 14, 16],
};
const quiet = [-7, 0, 7, 9]; // the case pages and everything else
const hertz = (semitones: number) => 110 * 2 ** (semitones / 12);

export function createSynth(ctx: BaseAudioContext) {
  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  const gain = (value: number, to: AudioNode) => {
    const node = ctx.createGain();
    node.gain.value = value;
    node.connect(to);
    return node;
  };
  const filter = (type: BiquadFilterType, frequency: number, to: AudioNode) => {
    const node = ctx.createBiquadFilter();
    node.type = type;
    node.frequency.value = frequency;
    node.connect(to);
    return node;
  };

  // Everything runs through a soft low-pass and a limiter. The room is a second and a half of fading noise.
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -8;
  limiter.ratio.value = 16;
  limiter.connect(ctx.destination);
  const master = gain(0, filter("lowpass", 7000, limiter));
  const room = ctx.createConvolver();
  const echo = ctx.createBuffer(2, ctx.sampleRate * 1.6, ctx.sampleRate);
  for (const side of [0, 1]) echo.getChannelData(side).forEach((_, i, all) => { all[i] = (Math.random() * 2 - 1) * (1 - i / all.length) ** 3; });
  room.buffer = echo;
  room.connect(gain(0.5, master));

  const warm = filter("lowpass", 620, master);
  const drift = ctx.createOscillator();
  drift.frequency.value = 0.06;
  const swing = ctx.createGain();
  swing.gain.value = 140;
  drift.connect(swing).connect(warm.frequency);
  drift.start();

  const air = gain(0, master), band = filter("bandpass", 400, air), wind = ctx.createBufferSource();
  band.Q.value = 0.6;
  wind.buffer = noise;
  wind.loop = true;
  wind.connect(band);
  wind.start();

  let pad: { level: GainNode; notes: OscillatorNode[] } | undefined, chord: number[] | undefined;
  const heard: Partial<Record<Shot, number>> = {};

  return {
    /** Fades everything in or out. */
    level(value: number, seconds = 0.4) { master.gain.setTargetAtTime(value * 0.9, ctx.currentTime, seconds / 3); },

    /** Crossfades to the chord of a chapter, such as "05". */
    chapter(number?: string) {
      const next = chords[number ?? ""] ?? quiet, now = ctx.currentTime;
      if (next === chord) return;
      chord = next;
      if (pad) {
        pad.level.gain.cancelScheduledValues(now);
        pad.level.gain.setTargetAtTime(0, now, 1.1);
        pad.notes.forEach((note) => note.stop(now + 6));
      }
      const level = gain(0, warm);
      level.gain.setTargetAtTime(0.035, now, 1.2);
      const notes = next.flatMap((semitones) => (["sine", "triangle"] as const).map((type) => {
        const note = ctx.createOscillator();
        note.type = type;
        note.frequency.value = hertz(semitones);
        note.detune.value = type === "sine" ? 0 : 7;
        note.connect(level);
        note.start();
        return note;
      }));
      notes[0].onended = () => level.disconnect();
      pad = { level, notes };
    },

    /** The air of a fast scroll, in pixels a second. */
    wind(speed: number) {
      const push = Math.min(1, Math.max(0, (speed - 200) / 3000)), now = ctx.currentTime;
      air.gain.setTargetAtTime(push * 0.16, now, push ? 0.14 : 0.4);
      band.frequency.setTargetAtTime(350 + push * 900, now, 0.2);
    },

    /** `side` runs from -1, left, to 1, right. */
    play(name: Shot, side = 0) {
      const { type, from, to, time, gain: loud, wet, every } = shots[name], now = ctx.currentTime;
      if (now - (heard[name] ?? -1) < every) return;
      heard[name] = now;
      const pan = ctx.createStereoPanner();
      pan.pan.value = side * 0.6;
      pan.connect(master);
      pan.connect(gain(wet, room));
      const envelope = gain(0, pan), note = ctx.createOscillator();
      envelope.gain.setValueAtTime(0, now);
      envelope.gain.linearRampToValueAtTime(loud, now + 0.004);
      envelope.gain.exponentialRampToValueAtTime(0.0001, now + time);
      note.type = type;
      note.frequency.setValueAtTime(from, now);
      note.frequency.exponentialRampToValueAtTime(to, now + time);
      note.connect(envelope);
      note.start(now);
      note.stop(now + time + 0.02);
      note.onended = () => pan.disconnect();
    },
  };
}
