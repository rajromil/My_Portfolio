// Everything the site says lives in this file.
//
// To use a photo in a chapter, put it in public/photos/ as name.webp, with a 96px copy in public/photos/small/,
// and add  { name, alt, note, look, at }  to that chapter's `photos`. See components/Photo.jsx for the looks.
// `artFirst: true` shows the drawing before the photos.
// Set  artFirst: true  to keep the drawn cover in front.
// To add a certificate, set  certificate: 'https://...' (a link anyone can open)  on the achievement.

export const person = {
  name: 'Romil Raj',
  email: 'romilraj1104@gmail.com',
  photo: 'romil.webp',
  links: [
    { label: 'GitHub', href: 'https://github.com/rajromil' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/romil-raj-80983728a/' },
  ],
};

export const letter = { label: 'My internship letter', href: 'https://drive.google.com/file/d/1C_Y4SvzcJKABIvzHfL5zqHNwHnk8mH8R/view?usp=sharing' };

// `cover` picks the drawing in src/components/Covers.jsx.
export const chapters = [
  {
    cover: 'chalk', artFirst: true, year: '2020', short: 'Class 10',
    title: 'It switched on here', sub: 'Class 10, Carmel Convent School',
    photos: [
      { name: 'carmel-band', look: 'print', page: '#2f4a41', alt: 'Romil’s school squad in red berets and sashes', note: 'berets and sashes' },
      { name: 'carmel-school', alt: 'Carmel Convent School', note: 'where it started' },
    ],
    read: ['Carmel Convent School. A blazer, a sash and a red beret, all of them expected to be straight.', 'I finished Class 10 in 2020 with 93.4% in the ICSE boards. No circuits yet. Just the first switch.'],
  },
  {
    cover: 'exam', artFirst: true, year: '2022', short: 'Class 12',
    title: 'Darken one circle only', sub: 'Class 12, Subhash Public School',
    photos: [
      { name: 'subhash', alt: 'Subhash Public School', note: 'my Class 12 address', at: '0 50%' },
    ],
    read: ['Science at Subhash Public School, where the answer was often one of four circles.', 'I scored 90.4% in the CBSE boards. Then came a question with no options printed under it: what next?'],
  },
  {
    cover: 'gate', year: 'JEE', short: 'Qualified',
    title: 'One more gate to pass', sub: 'Qualified JEE, got into BIT Mesra',
    read: ['An AND gate is strict. One input is never enough. Both have to be on.', 'Class 12 was my first input and JEE was the second. I qualified, and the light that came on said BIT Mesra.'],
  },
  {
    cover: 'postcard', year: '2023', short: 'BIT Mesra',
    title: 'The day I joined Mesra', sub: 'Electronics and Communication, BIT Mesra',
    photos: [
      { name: 'mesra-wide', look: 'card', alt: 'The main building of BIT Mesra' },
      { name: 'mesra-me', alt: 'Romil in front of the main building of BIT Mesra', note: 'that is me, very happy', at: '50% 12%' },
      { name: 'mesra-front', alt: 'BIT Mesra seen from the front', at: '50% 40%' },
    ],
    read: ['In 2023 I joined BIT Mesra for a B.Tech in electronics and communication. The postcard is the short version.', 'The longer one has a CGPA of 8.9, four clubs, one flight to Hyderabad, and a last page in 2027.'],
  },
  {
    cover: 'ticks', year: '900+', short: 'problems',
    title: 'I stayed for the green ticks', sub: 'LeetCode, Codeforces, CodeChef, GeeksforGeeks',
    read: ['Every square is a problem I solved: more than 900, across four sites. A green square only shows the attempt that worked.', 'My best contest so far put me 194th in the world, in CodeChef Starters 205.'],
  },
  {
    cover: 'stage', artFirst: true, year: 'Ehsaas', short: 'Drama',
    title: 'Then I got a stage', sub: 'Ehsaas Dramatics Society, coordinator and actor',
    photos: [
      { name: 'stage-duo', look: 'curtain', alt: 'Romil and another actor in a scene on stage', at: '50% 22%' },
      { name: 'stage-abhinay', look: 'curtain', alt: 'Romil on stage under the word abhinay, Hindi for acting', at: '50% 6%' },
      { name: 'stage-floor', look: 'curtain', alt: 'Romil acting on the floor of the stage', at: '50% 70%' },
      { name: 'trophy', look: 'print', page: '#5d0f1c', alt: 'Romil kissing a tall golden trophy', note: 'hello, trophy' },
    ],
    read: ['On a stage, nothing compiles. Either the audience believes you, or it does not.', 'With Ehsaas I act in key roles. I also coordinate: the productions, the rehearsals, and everything backstage that the audience never sees.'],
  },
  {
    cover: 'nss', artFirst: true, year: 'NSS', short: 'Treasurer',
    title: 'Someone had to keep the accounts', sub: 'National Service Scheme, Joint Treasurer',
    photos: [
      { name: 'nss-jubilee', look: 'print', page: '#17365f', alt: 'NSS volunteers at the Platinum Jubilee of BIT Mesra', note: 'Platinum Jubilee crew' },
      { name: 'nss-steps', look: 'print', page: '#a8322b', alt: 'The NSS team on the steps of BIT Mesra', note: 'everybody, say NSS' },
    ],
    read: ['Behind every good event there is a budget. As Joint Treasurer, I was the one looking after it.', 'I also volunteered at the institute’s Platinum Jubilee, where the President of India was chief guest.'],
  },
  {
    cover: 'dc180', year: '180DC', short: 'Tech',
    title: 'A different angle', sub: '180 Degrees Consulting, Technical Consultant',
    read: ['People hear consulting and think of slides. My part was code.', 'I built the study resources module of the website with React, Node.js and Express. More than 500 students can open their material at any hour, even the night before an exam.'],
  },
  {
    cover: 'scope', artFirst: true, year: 'ECE', short: 'Tech-A-Thon',
    title: 'Back to the signals', sub: 'ECE Society, Software Coordinator',
    photos: [
      { name: 'ece-talk', look: 'scope', alt: 'Romil giving a talk on satellites' },
      { name: 'ece-code', alt: 'Romil helping a student with code', note: 'have you tried a semicolon?', at: '50% 30%' },
      { name: 'ece-help', alt: 'Romil helping a student at a laptop', note: 'okay, run it now', at: '50% 30%' },
    ],
    read: ['I study electronics, so I joined the electronics society. They put me in charge of software.', 'For Tech-A-Thon we ran coding events and quizzes with more than 3,000 participants. I also helped run contests and programming workshops for juniors.'],
  },
  {
    // The plane that flies in before this card.
    flight: { from: { code: 'IXR', city: 'Ranchi' }, to: { code: 'HYD', city: 'Hyderabad' }, note: 'off to my internship!' },
    cover: 'arcesium', artFirst: true, year: '2026', short: 'Arcesium',
    title: 'My first real engineering job', sub: 'Arcesium, Hyderabad, May to July',
    photos: [
      { name: 'arcesium-me', alt: 'Romil at the Arcesium office in Hyderabad', at: '50% 7%' },
      { name: 'arcesium-gang', look: 'print', page: '#f2a51f', alt: 'Romil and the other interns in Arcesium T-shirts', note: 'same T-shirt, same table' },
    ],
    read: ['My first real engineering job: find the slow work people did by hand, and teach Python to do it.', '81 commits, 9 merged requests, 3 repositories, and one 30 minute job that now takes seconds. The details are just below.'],
    link: letter,
  },
  {
    cover: 'socket', year: '2027', short: 'Next',
    title: 'This socket is free', sub: 'Looking for software and AI roles, from 2027',
    read: ['The wire has been through a school, a stage and an office. This socket is empty on purpose.', 'I graduate in 2027 and want to be a software developer. What I most want to explore is AI: the tools, the research, and what they can do for real people.'],
  },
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
    detail: 'This is where I get hands-on with AI. Two agents, written in Go, study your fit and your gaps side by side. A RAG pipeline then finds interview questions by meaning as well as by keyword.',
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
  { figure: 'Semi-finals', name: 'Flipkart GRID 8.0, national', text: 'more than 165,730 took part', certificate: 'https://drive.google.com/file/d/1FP4bSRQi9SYkFUbzh9JKrZJG248s8vlG/view' },
  { figure: '1 of 3,000', name: 'picked for Amazon ML Summer School 2025', text: 'over 60,000 applied. Eight days of deep learning, generative AI, LLMs, reinforcement learning and more', certificate: 'https://drive.google.com/file/d/1gzDTm3F_dOLQ0HvR6g0qXbWNl3so-J7G/view' },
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
  'I study electronics, but software is what I want to do. Show me something slow that people still do by hand, and I will want to fix it.',
  'Lately, AI is what I am most curious about. I was picked for Amazon ML Summer School, I built Skill Forge with agents and RAG, and I want to go deeper, into the research as well as the tools.',
  'Off the screen, I act. With Ehsaas, our dramatics society, I have played key roles, coordinated stage plays and run things backstage. It turns out a rehearsal and a code review have a lot in common.',
];

export const skills = [
  ['Languages', 'Python, Java, C, C++, JavaScript, TypeScript, Go, SQL'],
  ['AI', 'RAG, multi-agent systems, embeddings, Gemini API'],
  ['Backend', 'Spring Boot, Node.js, Express, REST APIs, webhooks'],
  ['Frontend', 'React, Next.js, Tailwind CSS'],
  ['Data', 'PostgreSQL, MySQL, MongoDB, Redis'],
  ['Infrastructure', 'Docker, Kubernetes, CI/CD, Amazon S3, Nginx'],
];
