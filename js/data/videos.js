// To add a video, add an entry to `videos`. The order here is the order on the page.
//   id        the part after "watch?v=" in the YouTube link
//   chapters  the bullet points; `at` is where each one starts, in seconds

export const profile = {
  name: 'Kurian C Kurian',
  youtube: 'https://www.youtube.com/channel/UCHafoAYDIwwWg4vBaUbI__w/',
  linkedin: 'https://www.linkedin.com/in/kurian-c-kurian-b61515292',
};

export const videos = [
  {
    id: 'zE9_wJsP2-I',
    title: 'PN junction: states of conduction',
    summary:
      'A 3D look inside a diode. Electrons, holes and fixed ions move as the voltage changes, while a marker tracks the operating point on the I-V curve.',
    chapters: [
      { at: 0, title: 'Inside the junction', text: 'Electrons and holes recombine where the P and N sides meet. The fixed ions left behind set up the field that forms the barrier.' },
      { at: 12, title: 'Forward bias', text: 'The battery thins the ion wall. Above about 0.7 V carriers pour across and a large, steady current flows.' },
      { at: 24, title: 'Reverse bias', text: 'Carriers are pulled away from the junction, the depletion region widens, and only a tiny leakage current remains.' },
      { at: 36, title: 'Avalanche breakdown', text: 'In a lightly doped junction, fast carriers knock new electron-hole pairs loose, and each new carrier can do the same.' },
      { at: 49, title: 'Zener breakdown', text: 'Heavy doping makes the wall so thin that electrons tunnel straight through it. An energy band diagram shows why.' },
      { at: 62, title: 'Thermal breakdown', text: 'Heat frees more carriers, which carry more current and make more heat, until the junction is permanently destroyed.' },
      { at: 73, title: 'Punch-through', text: 'In an N-P-N stack, the collector-side depletion region grows across the thin base until it reaches the emitter junction.' },
      { at: 85, title: 'Bonus: photodiode', text: 'Light creates electron-hole pairs in a reverse-biased junction, and its field pulls them apart to give a current.' },
    ],
  },
  {
    id: '8TG4EWHvewo',
    title: 'BJT fabrication',
    summary:
      'How a planar bipolar transistor is made, in 13 steps. An NPN and a PNP device are built side by side from bare silicon wafers.',
    chapters: [
      { at: 0, title: 'Silicon wafer', text: 'The starting point: n-type silicon for the NPN device, p-type for the PNP.' },
      { at: 3, title: 'Thermal oxidation', text: 'A layer of silicon dioxide is grown on the surface at about 1000 °C.' },
      { at: 5, title: 'Base photolithography', text: 'Resist is spun on, exposed to UV through the base mask, and developed.' },
      { at: 9, title: 'Oxide etch', text: 'Hydrofluoric acid opens the base window, then the resist is stripped.' },
      { at: 12, title: 'Base diffusion', text: 'Boron forms the p-type base of the NPN; phosphorus forms the n-type base of the PNP.' },
      { at: 16, title: 'Re-oxidation', text: 'New oxide seals the surface.' },
      { at: 18, title: 'Emitter window', text: 'A second round of photolithography and etching opens a smaller window over the base.' },
      { at: 25, title: 'Emitter diffusion', text: 'The dopants swap: phosphorus for the n+ emitter of the NPN, boron for the p+ emitter of the PNP.' },
      { at: 29, title: 'Second re-oxidation', text: 'The surface is sealed again before the contacts are made.' },
      { at: 31, title: 'Contact windows', text: 'A third round of photolithography opens the oxide above the emitter and the base.' },
      { at: 38, title: 'Aluminium deposition', text: 'Sputtering or evaporation covers the whole surface in metal.' },
      { at: 41, title: 'Emitter and base electrodes', text: 'A fourth round of photolithography and a metal etch leave separate E and B contacts.' },
      { at: 48, title: 'Collector contact', text: 'Metal on the back of the wafer forms the collector, which completes both transistors.' },
    ],
  },
];
