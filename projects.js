// Everything on the website below the introduction is in this file.
// The introduction is in index.html.
//
// TO ADD A PROJECT: copy one block from { to }, in PROJECTS, paste it where you
// want it, change the words, and put a square logo in the icons folder.
// "icon", "link" and "code" can be left out. Without an icon, the first
// letters of the name are shown.

const EXPERIENCE = [
  {
    name: "Research Scientist",
    at: "Zimbabwe AI Safety Evaluation Lab (ZASEL)",
    link: "https://bit.ac.zw/zasel",
    mark: "ZASEL",
    when: "Present",
    place: "Zimbabwe",
    text: "Leading the establishment of an independent AI safety lab hosted at Bikita Institute of Technology. Researching how AI agents go wrong, and building open source tools that keep them under human control.",
  },
  {
    name: "Lecturer, part-time",
    at: "Bikita Institute of Technology (BIT)",
    link: "https://bit.ac.zw",
    icon: "icons/bit.png",
    when: "Nov 2026 to present",
    place: "Zimbabwe",
    text: "Teaching digital literacy, developing courses and assessments, and building partnerships with international awarding bodies.",
  },
  {
    name: "Executive Director",
    at: "BIT Africa",
    link: "https://bitafrica.net",
    mark: "BIT",
    when: "Nov 2022 to Oct 2026",
    place: "Mozambique",
    text: "Oversaw strategy, operations, fundraising and institutional partnerships.",
  },
  {
    name: "Product Manager",
    at: "travSIM",
    link: "https://travsim.com",
    mark: "TS",
    when: "Oct 2019 to Oct 2022",
    place: "Germany, remote",
    text: "Led product strategy, roadmap planning and cross-functional product development.",
  },
  {
    name: "Web Developer",
    at: "WebID",
    when: "Apr 2013 to Sep 2019",
    place: "South Africa",
    text: "Designed, developed and maintained web and mobile applications.",
  },
];

const STARTUPS = [
  { name: "Pima AI", text: "AI-powered online primary school", link: "https://pimaai.tech", icon: "icons/pima.png" },
  { name: "Vafey", text: "AI-powered coding education", link: "https://vafey.com", icon: "icons/vafey.png" },
  { name: "Dipitse Labs", text: "Health supplement manufacturer", link: "https://dipitse.com", icon: "icons/dipitse.png" },
  { name: "Dipitse AI", text: "AI-powered medicinal plant discovery", link: "https://dipitseai.com", icon: "icons/dipitse.png" },
  { name: "Yiiza", text: "Business compliance platform", link: "http://yiiza.com", icon: "icons/yiiza.png" },
  { name: "Povo News", text: "Digital news and media", link: "https://povonews.com", icon: "icons/povo-news.png" },
  { name: "Jusa Pay", text: "Digital payments", link: "https://web.archive.org/web/20211221211737/https://www.jusapay.com/" },
  { name: "Zivo Translate", text: "African-language translation API" },
];

const PROJECTS = [
  { name: "AgentControl", text: "Tools that keep AI agents under human control", link: "https://bit.ac.zw/zasel/agentcontrol", code: "https://github.com/bikitainstitute/zasel-agentcontrol", icon: "icons/agentcontrol.svg" },
  { name: "Vhota", text: "Free and open source vote tabulation software", link: "https://github.com/Vhota/tally-web", icon: "icons/vhota.png" },
  { name: "Zim Highway Code", text: "Practice for Zimbabwe’s provisional licence test", link: "https://gregkawere.github.io/zim-highway-code/", code: "https://github.com/gregkawere/zim-highway-code", icon: "icons/zim-highway-code.png" },
  { name: "Switch On", text: "Learn to use a computer, from the power button", link: "https://gregkawere.github.io/switch-on/", code: "https://github.com/gregkawere/switch-on", icon: "icons/switch-on.png" },
  { name: "CPU for Kids", text: "Build a working CPU, starting with one switch", link: "https://gregkawere.github.io/cpu-for-kids/", code: "https://github.com/gregkawere/cpu-for-kids", icon: "icons/cpu-for-kids.svg" },
  { name: "BIT Typing Game", text: "Learn the keyboard in 50 lessons", link: "https://gregkawere.github.io/bit-typing-game/play/", code: "https://github.com/gregkawere/bit-typing-game", icon: "icons/typing-game.png" },
  { name: "Bit Beetle", text: "Maze-chase arcade game", link: "https://gregkawere.github.io/bit-beetle/", code: "https://github.com/gregkawere/bit-beetle", icon: "icons/bit-beetle.png" },
];

const SKILLS = [
  { name: "Programming", list: ["JavaScript", "C", "Python", "Postgres"] },
  { name: "Business", list: ["Product strategy", "Scrum", "Team leadership", "Business development"] },
  { name: "Marketing", list: ["SEO", "PPC", "Amazon Seller Central", "Copywriting", "Sales"] },
];

const EDUCATION = [
  { name: "BSc (Hons) IT" },
  { name: "AGI Strategy and Future AI", text: "BlueDot" },
  { name: "Professional Scrum Master I (PSM I)" },
  { name: "Diploma in Training Management", text: "Institute of People Management of Zimbabwe" },
];
