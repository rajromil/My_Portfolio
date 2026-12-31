// Everything the site says lives in this file.
//
// To use a photo in a chapter, put it in public/photos/ as name.webp, with a 96px copy in public/photos/small/,
// and add  { name, alt, note, look, at }  to that chapter's `photos`. See components/Photo.jsx for the looks.
// `artFirst: true` shows the drawing before the photos.
// Set  artFirst: true  to keep the drawn cover in front.
// To add a certificate, set  certificate: 'photos/your-file.jpg'  on the achievement.

export const person = {
  name: 'Romil Raj',
  email: 'romilraj1104@gmail.com',
  photo: 'romil.webp',
  links: [
    { label: 'GitHub', href: 'https://github.com/rajromil' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/romil-raj-80983728a/' },
  ],
};

// `cover` picks the drawing in src/components/Covers.jsx.
export const chapters = [
  {
    cover: 'chalk', artFirst: true, year: '2020', short: 'Class 10',
    title: 'It switched on here', sub: 'Class 10, Carmel Convent School',
    photos: [
      { name: 'carmel-band', look: 'print', page: '#2f4a41', alt: 'Romil’s school squad in red berets and sashes', note: 'berets and sashes' },
      { name: 'carmel-school', alt: 'Carmel Convent School', note: 'where it started' },
    ],
    read: ['I finished Class 10 at Carmel Convent School with 93.4% in the ICSE boards.', 'This is as far back as the wire goes.'],
  },
  {
    cover: 'exam', artFirst: true, year: '2022', short: 'Class 12',
    title: 'Darken one circle only', sub: 'Class 12, Subhash Public School',
    photos: [
      { name: 'subhash', alt: 'Subhash Public School', note: 'my Class 12 address', at: '0 50%' },
    ],
    read: ['Science at Subhash Public School, 90.4% in the CBSE boards.', 'One more exam stood between me and college.'],
  },
  {
    cover: 'gate', artFirst: true, year: 'JEE', short: 'Qualified',
    title: 'One more gate to pass', sub: 'Qualified JEE, got into BIT Mesra',
    photos: [
      { name: 'jee-prep', alt: 'A page of JEE physics problems with earphones lying on it', note: 'my whole JEE, in one photo', at: '50% 18%' },
    ],
    read: ['After Class 12 I took the JEE, and I qualified.', 'That is how I got into BIT Mesra.'],
  },
  {
    cover: 'postcard', year: '2023', short: 'BIT Mesra',
    title: 'The day I joined Mesra', sub: 'Electronics and Communication, BIT Mesra',
    photos: [
      { name: 'mesra-wide', look: 'card', alt: 'The main building of BIT Mesra' },
      { name: 'mesra-me', alt: 'Romil in front of the main building of BIT Mesra', note: 'that is me, very happy', at: '50% 12%' },
      { name: 'mesra-front', alt: 'BIT Mesra seen from the front', at: '50% 40%' },
    ],
    read: ['I joined Birla Institute of Technology, Mesra in 2023 for a B.Tech in electronics and communication.', 'My CGPA is 8.9, and I graduate in 2027.'],
  },
  {
    cover: 'ticks', year: '900+', short: 'problems',
    title: 'I stayed for the green ticks', sub: 'LeetCode, Codeforces, CodeChef, GeeksforGeeks',
    read: ['I have solved more than 900 programming problems so far, across four sites.', 'My best contest so far put me 194th in the world, in CodeChef Starters 205.'],
  },
  {
    cover: 'stage', year: 'Ehsaas', short: 'Dramatics',
    title: 'Then I got a stage', sub: 'Ehsaas Dramatics Society, coordinator and actor',
    photos: [
      { name: 'stage-duo', look: 'curtain', alt: 'Romil and another actor in a scene on stage', at: '50% 22%' },
      { name: 'stage-abhinay', look: 'curtain', alt: 'Romil on stage under the word abhinay, Hindi for acting', at: '50% 6%' },
      { name: 'stage-floor', look: 'curtain', alt: 'Romil acting on the floor of the stage', at: '50% 70%' },
    ],
    read: ['I act in key roles and coordinate our stage plays.', 'That means leading productions, running rehearsals and managing everything backstage.'],
  },
  {
    cover: 'nss', year: 'NSS', short: 'Treasurer',
    title: 'Someone had to keep the accounts', sub: 'National Service Scheme, Joint Treasurer',
    photos: [
      { name: 'nss-jubilee', look: 'print', page: '#17365f', alt: 'NSS volunteers at the Platinum Jubilee of BIT Mesra', note: 'Platinum Jubilee crew' },
      { name: 'nss-steps', look: 'print', page: '#a8322b', alt: 'The NSS team on the steps of BIT Mesra', note: 'everybody, say NSS' },
    ],
    read: ['I managed the money for our social events.', 'I also volunteered at the Jubilee Celebration, where the President of India was chief guest.'],
  },
  {
    cover: 'dc180', year: '180DC', short: 'Consulting',
    title: 'A different angle', sub: '180 Degrees Consulting, Technical Consultant',
    read: ['I built the study resources module of the website with React, Node.js and Express.', 'It gives more than 500 students their material at any hour.'],
  },
  {
    cover: 'scope', year: 'ECE', short: 'Tech-A-Thon',
    title: 'Back to the signals', sub: 'ECE Society, Software Coordinator',
    photos: [
      { name: 'ece-talk', look: 'scope', alt: 'Romil giving a talk on satellites' },
      { name: 'ece-code', alt: 'Romil helping a student with code', note: 'have you tried a semicolon?', at: '50% 30%' },
      { name: 'ece-help', alt: 'Romil helping a student at a laptop', note: 'okay, run it now', at: '50% 30%' },
    ],
    read: ['We ran coding events and quizzes for Tech-A-Thon, with more than 3,000 participants.', 'I also helped run contests and programming workshops for juniors.'],
  },
  {
    // The plane that flies in before this card.
    flight: { from: { code: 'IXR', city: 'Ranchi' }, to: { code: 'HYD', city: 'Hyderabad' }, note: 'off to my internship!' },
    cover: 'hyderabad', year: '2026', short: 'Arcesium',
    title: 'My first real engineering job', sub: 'Arcesium, Hyderabad, May to July',
    photos: [
      { name: 'arcesium-me', alt: 'Romil at the Arcesium office in Hyderabad', at: '50% 7%' },
      { name: 'arcesium-gang', look: 'print', page: '#f2a51f', alt: 'Romil and the other interns in Arcesium T-shirts', note: 'same T-shirt, same table' },
    ],
    read: ['I spent the summer as a software engineering intern, writing Python tools that took over slow manual work.', '81 commits and 9 merged requests, across 3 repositories. The details are just below.'],
  },
  {
    cover: 'socket', year: '2027', short: 'Next',
    title: 'This socket is free', sub: 'I graduate in 2027',
    read: ['I am in my final year and looking for a team to plug into.', 'I like backend systems, data pipelines and AI tools that do something useful.'],
  },
];

// The photo line. It shows once it has three photos.
export const shots = [
  { caption: 'me and the trophy', src: 'photos/trophy.webp' },
  { caption: 'boat, hill, no laptop', src: 'photos/boat-look.webp' },
  { caption: 'posing under palms', src: 'photos/campus-palms.webp' },
  { caption: 'still on that boat', src: 'photos/boat-hill.webp' },
  { caption: 'one good evening', src: 'photos/evening.webp' },
];

export const internship = [
  ['hours', 'minutes', 'Setting up test data', 'One engine, driven by config files, replaced 3 hardcoded scripts. New asset classes need no code at all.'],
  ['20–30 fields', '140+ fields', 'Masking private data', 'It pulls what it needs through APIs, covers 6 entity types, and gives the same record the same masked ID everywhere.'],
  ['30 minutes', 'seconds', 'Moving parser settings', 'A manual job in the browser became one command that also runs in CI/CD.'],
  ['by hand', 'automatic', 'Reading server logs', 'It reads Nginx logs straight from S3 and sorts every API call into a read or a write.'],
];

export const projects = [
  {
    name: 'Skill Forge', art: 'forge',
    text: 'Give it your resume and the job you want. It tells you what is missing, and how to learn it.',
    detail: 'Two analyses run side by side in Go. A Postgres queue handles the slow work, and the interview questions are found by meaning as well as by keyword.',
    tech: 'Go, Next.js, TypeScript, PostgreSQL, Redis, Gemini',
    links: [{ label: 'Code', href: 'https://github.com/rajromil/SkillForge' }],
  },
  {
    name: 'Learn-Ton', art: 'learn',
    text: 'A place to buy courses, watch them, and pick up where you left off. Teachers get their own dashboard.',
    detail: 'Paid lecture links never reach the public API. Stripe confirms the payment with a signed webhook, and only then is the student enrolled.',
    tech: 'React, Node.js, Express, MongoDB, Stripe, Clerk',
    links: [
      { label: 'Open it', href: 'https://lms-full-stack-psi-eight.vercel.app/' },
      { label: 'Code', href: 'https://github.com/rajromil/Learn-Ton' },
    ],
  },
  {
    name: 'Crypto Coin Watch', art: 'coins',
    text: 'Live coin prices, what is trending, and a chart for each one. One of my earlier builds.',
    tech: 'React, Material UI, CoinGecko API',
    links: [
      { label: 'Open it', href: 'https://crypto-coinwatch.netlify.app/' },
      { label: 'Code', href: 'https://github.com/rajromil/Crypto_Coin_Watch' },
    ],
  },
];

export const achievements = [
  { figure: '194th', name: 'in the world, CodeChef Starters 205', text: '4 stars, best rating 1833' },
  { figure: 'Semi-finals', name: 'Flipkart GRID 8.0, national', text: 'more than 165,730 took part' },
  { figure: '3,000', name: 'picked for Amazon ML Summer School 2025', text: 'over 60,000 applied, and I got in' },
  { figure: 'Expert', name: 'on Codeforces', text: 'best rating 1620, and 1678 on LeetCode' },
  { figure: 'GSSoC', name: 'GirlScript Summer of Code 2025', text: 'pull requests, issues and docs for open source' },
];

export const profiles = [
  { label: 'CodeChef', href: 'https://www.codechef.com/users/cry_array_15' },
  { label: 'Codeforces', href: 'https://codeforces.com/profile/KAMADO_MUZAN' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/SRajX_3308/' },
  { label: 'GeeksforGeeks', href: 'https://www.geeksforgeeks.org/user/romilraj/' },
];

export const about = [
  'I study electronics and communication, but most of what I build is software. My favourite kind of work is taking something slow and manual and making it quick.',
  'Off the screen, I act. With Ehsaas, our dramatics society, I have played key roles, coordinated stage plays and run things backstage.',
];

export const skills = [
  ['Languages', 'Python, Java, C, C++, JavaScript, TypeScript, Go, SQL'],
  ['Backend', 'Spring Boot, Node.js, Express, REST APIs, webhooks'],
  ['Frontend', 'React, Next.js, Tailwind CSS'],
  ['Data', 'PostgreSQL, MySQL, MongoDB, Redis'],
  ['Infrastructure', 'Docker, Kubernetes, CI/CD, Amazon S3, Nginx'],
  ['AI', 'RAG, multi-agent systems, embeddings, Gemini API'],
];
