// The text at the top of the page, and the interest and project cards.
//   tone  the card's colour: blue, orange, green, purple or pink (defined in css/style.css)

export const profile = {
  name: 'Kurian C Kurian',
  headline: 'Semiconductor devices and fabrication',
  about:
    'I am interested in how semiconductor devices work and how they are made, from the movement of carriers across a junction to the process steps that turn a bare wafer into a transistor. I use 3D animation to study these ideas and explain them.',
  interests: [
    {
      title: 'Device physics',
      tone: 'blue',
      text: 'How carriers, ions and electric fields decide when a junction conducts, blocks or breaks down.',
      tags: ['PN junctions', 'Bipolar transistors', 'Breakdown mechanisms', 'Photodiodes'],
    },
    {
      title: 'Fabrication processes',
      tone: 'orange',
      text: 'The sequence of steps that builds a planar transistor on a silicon wafer.',
      tags: ['Oxidation', 'Photolithography', 'Etching', 'Diffusion', 'Metallisation'],
    },
    {
      title: 'Technical visualisation',
      tone: 'green',
      text: 'Short animations that show what happens inside a device, step by step.',
      tags: ['3D animation', 'Visual explanation'],
    },
  ],
  projects: [
    {
      title: 'Stock Recommender',
      tone: 'pink',
      text: 'Read-only MCP servers that give an AI assistant market and portfolio data from Fyers, plus news and Reddit opinion, so it can judge which stocks look underpriced or stretched.',
      tags: ['Rust', 'Python', 'MCP servers', 'Fyers API', 'Google ADK', 'Gemini'],
      link: { label: 'View on GitHub', url: 'https://github.com/kurianchk/stck_rcmndr' },
    },
  ],
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kurian-c-kurian-b61515292' },
    { label: 'YouTube', url: 'https://www.youtube.com/channel/UCHafoAYDIwwWg4vBaUbI__w/' },
  ],
};
