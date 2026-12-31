// Everything the site says lives in this file.
//
// To add a photo: put the image in public/photos/ and set `src` on the matching
// entry, for example  { src: 'photos/school.jpg', caption: 'Farewell day' }.
// Entries without a `src` show a labelled empty frame.

export const person = {
  name: 'Romil Raj',
  email: 'romilraj1104@gmail.com',
  photo: 'romil.webp',
  links: [
    { label: 'GitHub', href: 'https://github.com/rajromil' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/romil-raj-80983728a/' },
  ],
};

// `local` is the station name in the scripts used on its board.
export const stops = [
  {
    id: 'carmel', nav: 'Class 10', year: '2020', landmark: 'school',
    local: ['कार्मेल कॉन्वेंट'], name: 'Carmel Convent', foot: 'Class X, ICSE',
    title: 'It starts at school',
    text: ['I finished Class 10 at Carmel Convent School with 93.4%.'],
    missing: 'A memory from school goes here.',
    photos: [{ caption: 'School days' }, { caption: 'Class 10 friends' }],
  },
  {
    id: 'subhash', nav: 'Class 12', year: '2022', landmark: 'tank',
    local: ['सुभाष पब्लिक स्कूल'], name: 'Subhash Public School', foot: 'Class XII Science, CBSE',
    title: 'Two years of science',
    text: ['I took science for Class 12 at Subhash Public School and finished with 90.4%. Engineering was the next stop.'],
    missing: 'The entrance exam story goes here.',
    photos: [{ caption: 'Class 12' }, { caption: 'The day I got into college' }],
  },
  {
    id: 'mesra', nav: 'College', year: '2023', landmark: 'institute',
    local: ['मेसरा'], name: 'BIT Mesra', foot: 'B.Tech, Electronics and Communication',
    title: 'I came for electronics and stayed up for code',
    text: [
      'I joined Birla Institute of Technology, Mesra in 2023 to study electronics and communication. My CGPA is 8.9.',
      'Somewhere along the way I got hooked on programming. More than 900 solved problems later, I still am.',
    ],
    photos: [{ caption: 'First day at BIT Mesra' }, { caption: 'Hostel life' }],
  },
  {
    id: 'clubs', nav: 'Clubs', year: '2025', landmark: 'stage',
    local: ['मंच'], name: 'The clubs', foot: 'Everything outside class',
    title: 'Four clubs, four different jobs',
    text: ['College taught me the most outside the classroom: running events, handling money, building for real users and standing on a stage.'],
    photos: [{ caption: 'On stage with Ehsaas' }],
    clubs: [
      { logo: 'ece-society-logo.webp', name: 'ECE Society', role: 'Software Coordinator', text: 'Organised coding events and quizzes for Tech-A-Thon, which drew over 3,000 participants, and taught programming workshops for juniors.' },
      { logo: '180degrees-logo.jpg', name: '180 Degrees Consulting', role: 'Technical Consultant', text: 'Built the resources module of the website, giving more than 500 students access to study material at any hour.' },
      { logo: 'nss-logo.webp', name: 'NSS', role: 'Joint Treasurer', text: 'Managed the money for social events and volunteered at the Jubilee Celebration, where the President of India was chief guest.' },
      { logo: 'ehsaas-dramatics-logo.jpg', name: 'Ehsaas Dramatics Society', role: 'Stage Play Coordinator and Actor', text: 'Led productions, ran rehearsals and backstage, and acted in key roles.' },
    ],
  },
  {
    id: 'arcesium', nav: 'Internship', year: '2026', landmark: 'office',
    local: ['हैदराबाद', 'హైదరాబాద్'], name: 'Hyderabad', foot: 'Arcesium, May to July 2026',
    title: 'My first summer as an engineer',
    text: ['I spent the summer at Arcesium as a software engineering intern, building Python tools that took over slow manual work. By the end I had 9 merge requests merged across 3 repositories.'],
    photos: [{ caption: 'First day at Arcesium' }, { caption: 'The intern team' }],
    work: [
      { before: 'Hours', after: 'Minutes', text: 'to set up test data. One configurable engine replaced 3 hardcoded scripts.' },
      { before: '20–30', after: '140+', text: 'fields covered by the data-masking pipeline, across 6 entity types.' },
      { before: '30 minutes', after: 'Seconds', text: 'to move parser settings between environments, with one command.' },
      { before: 'By hand', after: 'Automatic', text: 'sorting of API calls into reads and writes, straight from server logs.' },
    ],
  },
  {
    id: 'now', nav: 'Now', year: '2027', landmark: 'signal',
    local: ['अगला स्टेशन'], name: 'Next station', foot: 'Graduating in 2027',
    title: 'The last stretch of college',
    text: ['I am in my final year now, building backend systems and AI tools, and looking for the next place to get off.'],
    photos: [{ caption: 'Final year' }],
  },
];

// `track` draws the project as a small railway diagram. A nested list means the
// steps inside it run side by side.
export const projects = [
  {
    name: 'Skill Forge', kind: 'AI career preparation',
    text: 'Compares your resume with the job you want, shows what is missing, and gives you a learning plan and interview questions to match.',
    detail: 'Two analyses run in parallel in Go. A Postgres queue handles the slow jobs, and search by meaning and by keyword picks the questions.',
    track: ['Resume', ['Role fit', 'Skill gap'], 'Roadmap', 'Interview prep'],
    tech: 'Go, Next.js, TypeScript, PostgreSQL, Redis, Gemini',
    links: [{ label: 'Code', href: 'https://github.com/rajromil/SkillForge' }],
  },
  {
    name: 'Learn-Ton', kind: 'Learning platform',
    text: 'A place to buy and take courses, with progress saved for every lecture and a dashboard where teachers see students and earnings.',
    detail: 'Paid lecture links never reach the public API. A signed Stripe webhook confirms each payment, then enrols the student.',
    track: ['Checkout', 'Payment confirmed', 'Enrolled', 'First lecture'],
    tech: 'React, Node.js, Express, MongoDB, Stripe, Clerk',
    links: [
      { label: 'Open the site', href: 'https://lms-full-stack-psi-eight.vercel.app/' },
      { label: 'Code', href: 'https://github.com/rajromil/Learn-Ton' },
    ],
  },
  {
    name: 'Crypto Coin Watch', kind: 'An earlier build',
    text: 'Live cryptocurrency prices, trending coins and charts, using data from CoinGecko.',
    tech: 'React, Material UI, CoinGecko API',
    links: [
      { label: 'Open the site', href: 'https://crypto-coinwatch.netlify.app/' },
      { label: 'Code', href: 'https://github.com/rajromil/Crypto_Coin_Watch' },
    ],
  },
];

export const skills = [
  ['Languages', 'Python, Java, C, C++, JavaScript, TypeScript, Go, SQL'],
  ['Backend', 'Spring Boot, Node.js, Express, REST APIs, webhooks, JWT'],
  ['Frontend', 'React, Next.js, HTML, CSS, Tailwind CSS'],
  ['Data', 'PostgreSQL, MySQL, MongoDB, Redis'],
  ['Infrastructure', 'Docker, Kubernetes, CI/CD, Amazon S3, Nginx'],
  ['AI', 'RAG, multi-agent systems, embeddings, Gemini API'],
];

// Set `certificate` to an image path and the ticket opens it.
// `missing` shows a "Certificate to add" label until then.
export const achievements = [
  { figure: '194', unit: 'global rank', name: 'CodeChef Starters 205', text: 'Rated 4 stars, with a best of 1833.' },
  { figure: 'Semi-finalist', unit: 'national', name: 'Flipkart GRID 8.0', text: 'From a field of more than 165,730 participants.', missing: true },
  { figure: '3,000', unit: 'selected', name: 'Amazon ML Summer School 2025', text: 'Chosen from over 60,000 applicants across India.', missing: true },
  { figure: '1620', unit: 'best rating', name: 'Codeforces Expert', text: 'And 1678 at best on LeetCode.' },
  { figure: '900+', unit: 'problems', name: 'Solved across four sites', text: 'LeetCode, Codeforces, CodeChef and GeeksforGeeks.' },
  { figure: '2025', unit: 'contributor', name: 'GirlScript Summer of Code', text: 'Pull requests, issues and documentation for open source.', missing: true },
];

export const profiles = [
  { label: 'CodeChef', href: 'https://www.codechef.com/users/cry_array_15' },
  { label: 'Codeforces', href: 'https://codeforces.com/profile/KAMADO_MUZAN' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/SRajX_3308/' },
  { label: 'GeeksforGeeks', href: 'https://www.geeksforgeeks.org/user/romilraj/' },
];

// Each hobby is one window of the coach. Add `src` for a photo.
export const hobbies = [
  { name: 'Theatre', text: 'Acting, and running things backstage.', scene: 'stage' },
  { name: 'Contests', text: 'Competitive programming, for the fun of it.', scene: 'graph' },
  { name: 'Hobby to add', missing: true },
  { name: 'Hobby to add', missing: true },
];
