// Everything that changes on the website is in this file.
//
// TO ADD A PROJECT: copy one block from { to }, paste it at the top of the
// list, change the words, and put a picture (1200 x 750) in the images folder.
// Leave out "open" if there is nothing to open yet.
// Leave out "picture" and it shows as an empty socket: "coming next".

const PROJECTS = [
  {
    name: "Jojo’s CPU Adventure",
    short: "CPU for kids",
    kind: "Course",
    text: "Build a computer from first principles, starting with one switch. Twelve chapters later, learners from about age 8 are writing programs for a working 8‑bit CPU.",
    picture: "images/cpu-for-kids.jpg",
    alt: "The course map, drawn as a circuit board",
    open: "https://gregkawere.github.io/cpu-for-kids/",
    openLabel: "Start the course",
    code: "https://github.com/gregkawere/cpu-for-kids",
  },
  {
    name: "Switch On",
    kind: "Learning game",
    text: "Teaches people to use a computer, starting with the power button. Learners practise on a pretend Ubuntu computer where nothing can break: 46 short lessons, practical exams and a typing game.",
    picture: "images/switch-on.jpg",
    alt: "A desk with a tower, a monitor, a keyboard and a wall socket",
    open: "https://gregkawere.github.io/switch-on/",
    openLabel: "Start learning",
    code: "https://github.com/gregkawere/switch-on",
  },
  {
    name: "Bit Beetle",
    kind: "Arcade game",
    text: "Steer a beetle around a circuit board, collect every spark and dodge the glitches that hunt you. Works offline and installs like an app. Made for Bikita Institute of Technology.",
    picture: "images/bit-beetle.jpg",
    alt: "A green beetle in a circuit board maze",
    open: "https://gregkawere.github.io/bit-beetle/",
    openLabel: "Play",
    code: "https://github.com/gregkawere/bit-beetle",
  },
  {
    name: "Vhota",
    kind: "Election software",
    text: "Lets a team collect, check, tally and publish election results independently, from phones at each polling station. In early development, so not ready for a real election yet.",
    picture: "images/vhota.jpg",
    alt: "Checking a polling station’s typed figures against the photo of its form",
    code: "https://github.com/Vhota/tally-web",
  },
  {
    name: "Typing project",
    kind: "Coming next",
  },
];

// YOUR CV. A part with nothing in it does not show on the website.
// "link" can be left out of any entry.

const CV = {
  about: "Lecturer, researcher and entrepreneur with over a decade of experience building and scaling ventures across pharmaceutical manufacturing, education, business compliance, travel and digital media.",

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
        "Leading the establishment of the Zimbabwe AI Safety Evaluation Lab (ZASEL), an independent AI safety research lab hosted at BIT.",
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

  research: [
    "AI and the future of work in Africa",
    "Catastrophic risks of AI",
    "AI’s impact on income inequality in Africa",
    "Rogue AI agent behaviour",
    "Careers resistant to AI automation",
    "UBI and AI job displacement",
    "Technology entrepreneurship",
    "AI-powered drug discovery",
  ],

  contact: [
    { name: "LinkedIn", link: "https://www.linkedin.com/in/gregkawere/" },
    { name: "GitHub", link: "https://github.com/gregkawere" },
    { name: "X", link: "https://x.com/gregkawere" },
  ],
};
