// The projects and the CV on the website are in this file.
// The other words (the top, AI research, AI agents) are in index.html.
//
// TO ADD A PROJECT: copy one block from { to }, paste it where you want it in
// the list, change the words, and put a picture (960 x 600) in the images folder.
// "links" are the words people press, and where each one goes. The picture
// opens the first one.

const PROJECTS = [
  {
    name: "BIT Typing Game",
    text: "Teaches the keyboard from finding F and J to typing full pages, in 50 lessons. Flowers grow on the keys as you practise.",
    picture: "images/typing-game.jpg",
    alt: "Flowers growing from the keys of a keyboard",
    links: {
      "Play": "https://gregkawere.github.io/bit-typing-game/play/",
      "Code": "https://github.com/gregkawere/bit-typing-game",
    },
  },
  {
    name: "Switch On",
    text: "Teaches people to use a computer, starting with the power button, on a pretend one where nothing can break.",
    picture: "images/switch-on.jpg",
    alt: "A desk with a tower, a monitor, a keyboard and a wall socket",
    links: {
      "Play": "https://gregkawere.github.io/switch-on/",
      "Code": "https://github.com/gregkawere/switch-on",
    },
  },
  {
    name: "CPU for Kids",
    text: "Jojo’s CPU Adventure: start with one switch and, twelve chapters later, write programs for a working 8\u2011bit CPU. From about age 8.",
    picture: "images/cpu-for-kids.jpg",
    alt: "The first page of the course: build a computer, starting with one switch",
    links: {
      "Start": "https://gregkawere.github.io/cpu-for-kids/",
      "Code": "https://github.com/gregkawere/cpu-for-kids",
    },
  },
  {
    name: "Bit Beetle",
    text: "An arcade game. Steer a beetle around a circuit board, collect every spark and dodge the glitches that hunt you.",
    picture: "images/bit-beetle.jpg",
    alt: "A green beetle in a circuit board maze",
    links: {
      "Play": "https://gregkawere.github.io/bit-beetle/",
      "Code": "https://github.com/gregkawere/bit-beetle",
    },
  },
  {
    name: "Vhota",
    text: "Free and open source vote tabulation software, to independently collect, validate, tally and distribute election results. In early development.",
    picture: "images/vhota.jpg",
    alt: "Checking a polling station’s typed figures against the photo of its form",
    links: {
      "Code": "https://github.com/Vhota/tally-web",
    },
  },
  {
    name: "AgentControl",
    text: "Tools for keeping AI agents under human control. The first, AgentRevoke, takes a permission away mid-task and checks whether the agent stops.",
    picture: "images/agentcontrol.jpg",
    alt: "A terminal showing an AI agent’s permission to send email being revoked, and its next attempt blocked",
    links: {
      "About": "https://bit.ac.zw/zasel/agentcontrol",
      "Code": "https://github.com/bikitainstitute/zasel-agentcontrol",
    },
  },
];

// YOUR CV. A part with nothing in it does not show on the website.
// "link" can be left out of any entry.

const CV = {
  work: [
    {
      what: "Lecturer",
      where: "Bikita Institute of Technology",
      link: "https://bit.ac.zw",
      when: "Nov 2026 to present",
      place: "Zimbabwe",
      did: [
        "Developing curricula, learning materials and assessments for BIT courses.",
        "Teaching the Global Digital Literacy Certification (GDLC) course.",
        "Developing partnerships with international awarding bodies and coordinating institutional and programme accreditation.",
      ],
    },
    {
      what: "Executive Director",
      where: "BIT Africa",
      link: "https://bitafrica.net",
      when: "Nov 2022 to Oct 2026",
      place: "Mozambique",
      did: ["Oversaw organisational strategy, operations, fundraising and institutional partnerships."],
    },
    {
      what: "Product Manager",
      where: "travSIM",
      link: "https://travsim.com",
      when: "Oct 2019 to Oct 2022",
      place: "Germany, remote",
      did: ["Led product strategy, roadmap planning and cross-functional product development."],
    },
    {
      what: "Web Developer",
      where: "WebID",
      when: "Apr 2013 to Sep 2019",
      place: "Pretoria, South Africa",
      did: ["Designed, developed and maintained web and mobile applications."],
    },
  ],

  founded: [
    { name: "Pima AI", text: "AI-powered online primary school", link: "https://pimaai.tech" },
    { name: "Dipitse Labs", text: "Health supplement manufacturer", link: "https://dipitse.com" },
    { name: "Vafey", text: "AI-powered coding education platform", link: "https://vafey.com" },
    { name: "Dipitse AI", text: "AI-powered medicinal plant discovery", link: "http://dipitseai.com" },
    { name: "Yiiza", text: "Business compliance platform", link: "http://yiiza.com" },
    { name: "Jusa Pay", text: "Digital payments platform (archived site)", link: "https://web.archive.org/web/20211221211737/https://www.jusapay.com/" },
    { name: "Zivo Translate", text: "African-language translation API" },
    { name: "Povo News", text: "Digital news and media platform", link: "https://povonews.com" },
  ],

  education: [
    "BSc (Hons) IT",
    "OTHM Level 7 Diploma in Immersive Software Engineering",
    "Professional Scrum Master I (PSM I)",
    "Diploma in Training Management (Institute of People Management of Zimbabwe)",
    "AGI Strategy and Future AI courses (BlueDot)",
  ],

  skills: [
    { name: "Technical", text: "JavaScript, C, Bootstrap, SQLite, Arduino and Raspberry Pi" },
    { name: "Business", text: "Product strategy, Scrum, team leadership and business development" },
    { name: "Marketing", text: "SEO, PPC, Amazon Seller Central, copywriting and sales" },
  ],
};
