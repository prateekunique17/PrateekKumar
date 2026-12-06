export const portfolioData = {
  personal: {
    name: 'Prateek Kumar',
    initials: 'PK',
    title: 'Full Stack AI Engineer',
    headline: 'I enjoy turning practical ideas into useful web apps and AI tools.',
    intro:
      "Hi, I'm Prateek — a Computer Science student specializing in AI & Machine Learning. I like building products from start to finish: clear interfaces people enjoy using, paired with backends and AI features that solve real, everyday problems.",
    location: 'Chandigarh, India',
    phone: '+91 98789 40109',
    email: 'prateekunique17@gmail.com',
    github: 'https://github.com/prateekunique17',
    githubLabel: 'github.com/prateekunique17',
    linkedin: 'https://linkedin.com/in/prateekunique17',
    linkedinLabel: 'linkedin.com/in/prateekunique17',
    resumePath: '/resume.pdf',
    resumeFilename: 'Prateek_Kumar_Resume.pdf',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    leadQuote:
      'Good software starts with a clear problem, stays simple for the person using it, and gets better each time you build it.',
    paragraphs: [
      "I'm studying Computer Science & Engineering with a focus on Artificial Intelligence & Machine Learning at Chitkara University in Rajpura, Punjab (graduating in 2029), and I'm based in Chandigarh.",
      "During my web development internships at Skillcraft and InAmigos, I learned what it takes to build for real businesses — designing reusable React components from scratch, connecting live data through REST APIs, and making sure small-business sites like cafés and watch stores work smoothly on every screen.",
      "Outside of internships and helping build the web platform for Evolve AI (our university AI society), I spend most of my free time building complete side projects on my own and testing ideas at hackathons — from career prep and healthcare queues to personal finance apps.",
    ],
    notes: [
      {
        label: 'How I like to work',
        text: 'Start with who needs the product, keep the interface calm and readable, and build both the frontend and backend myself when needed.',
      },
      {
        label: 'What I focus on',
        text: 'React.js and React Native on the screen; FastAPI, Node.js, PostgreSQL, Supabase, and practical LLM workflows behind the scenes.',
      },
      {
        label: 'Where I learn fastest',
        text: 'Shipping client sites, working alongside teammates at Evolve AI workshops, and building under tight hackathon deadlines.',
      },
    ],
  },

  experience: [
    {
      id: 'skillcraft',
      role: 'Web Developer Intern',
      organization: 'Skillcraft',
      duration: 'Jun 2026 – Jul 2026',
      type: 'Internship',
      summary:
        'Built and shipped custom websites for small local businesses from scratch.',
      responsibilities: [
        'Created responsive websites for small-business clients, including cafés and watch stores, using React.js and Tailwind CSS.',
        'Designed reusable layouts and components on my own around what each business actually needed, then deployed and delivered the finished sites.',
      ],
      stack: ['React.js', 'Tailwind CSS', 'Client Delivery'],
    },
    {
      id: 'inamigos',
      role: 'Web Developer Intern',
      organization: 'InAmigos',
      duration: 'May 2026 – Jun 2026',
      type: 'Internship',
      summary:
        'Worked on reusable frontend pages and connected them to live backend data.',
      responsibilities: [
        'Built responsive pages in React.js and Tailwind CSS with shared components so the site felt consistent from page to page.',
        'Connected REST APIs to bring dynamic data into the frontend and handled deployment so everything worked cleanly across phones, tablets, and desktops.',
      ],
      stack: ['React.js', 'Tailwind CSS', 'REST APIs'],
    },
    {
      id: 'evolve-ai',
      role: 'Technical Team Member',
      organization: 'Evolve AI, University AI Society',
      duration: 'Nov 2025',
      type: 'University Society',
      summary:
        'Collaborated with fellow students on our AI society’s website, projects, and workshops.',
      responsibilities: [
        'Helped build the society’s web platform and teamed up with peers on Data Science and AI projects and hands-on workshops.',
      ],
      stack: ['Web Platform', 'Data Science', 'AI Workshops'],
    },
  ],

  projects: [
    {
      id: 'gap2growth',
      index: '01',
      name: 'Gap2Growth',
      subtitle: 'AI Career Prep & Practice Platform',
      status: 'Built solo end-to-end',
      whatItIs:
        'A career preparation platform that reads your resume, points out which skills you are missing for a job you want, and gives you a step-by-step plan to get ready.',
      problemSolved:
        'Many students and job seekers apply without knowing what skills they are actually missing — or how to practice real interviews and workplace decisions before getting hired.',
      whoItHelps:
        'Students, fresh graduates, and anyone preparing to switch into a new technical role.',
      whatMakesItInteresting:
        'Beyond generating a personalized learning roadmap, job suggestions, and proctored skill tests in Safe Exam Browser, it includes a “Career Time Machine” where you step into realistic workplace scenarios, talk with AI colleagues, and get feedback on how you solved the problem.',
      features: [
        'Reads a resume, compares it to a target role, and builds a personalized learning roadmap.',
        'Recommends learning resources and relevant jobs alongside AI mock interviews.',
        'Runs skill assessments securely inside Safe Exam Browser.',
        'Includes “Career Time Machine” — simulated workplace scenarios where you collaborate with AI colleagues and receive feedback on your decisions.',
      ],
      technologies: [
        'React.js',
        'Node.js',
        'FastAPI',
        'Supabase',
        'PostgreSQL',
        'Gemini',
        'OpenRouter',
        'HireBase API',
        'Safe Exam Browser',
      ],
      github: 'https://github.com/prateekunique17/gap2growth',
      githubLabel: 'github.com/prateekunique17/gap2growth',
      personalNote:
        'I built the entire platform on my own — from the React interface and Node/FastAPI services to connecting multiple AI models and Safe Exam Browser.',
    },
    {
      id: 'mediqueue',
      index: '02',
      name: 'MediQueue',
      subtitle: 'Smart Clinic Queue & Symptom Pre-Check',
      status: 'In development',
      whatItIs:
        'A healthcare intake tool that asks about a patient’s symptoms, checks how urgent the case looks, helps schedule appointments, and finds nearby hospitals.',
      problemSolved:
        'Busy clinics often struggle with messy symptom notes, repeating patient histories from scratch, and spotting urgent cases quickly before a doctor sees them.',
      whoItHelps:
        'Patients looking for timely care and clinics trying to organize queues more safely.',
      whatMakesItInteresting:
        'It keeps a clean patient memory over time (removing duplicates, ranking relevant history, and building a timeline), uses rule-based checks to catch emergency symptoms early, and calculates nearby matching hospitals using the Haversine distance formula.',
      features: [
        'Collects symptoms, gives an AI-assisted pre-diagnosis summary, sorts queue urgency, and helps assign appointments.',
        'Maintains patient memory with deduplication, relevance ranking, and chronological timelines.',
        'Uses rule-based emergency detection to flag high-risk symptoms right away.',
        'Finds nearby hospitals matched by medical specialty using the Haversine formula and Supabase authentication.',
      ],
      technologies: ['React.js', 'FastAPI', 'Supabase', 'Chroma Cloud'],
      github: 'https://github.com/prateekunique17/Mediqueue',
      githubLabel: 'github.com/prateekunique17/Mediqueue',
      personalNote:
        'Built independently and currently in active development, combining FastAPI and Chroma Cloud for remembering patient context reliably.',
    },
    {
      id: 'monager',
      index: '03',
      name: 'Monager',
      subtitle: 'Friendly Money App & AI Savings Twin',
      status: 'Top 10 @ Finvasia · Top 5 @ Watch The Code',
      whatItIs:
        'A personal money app with both a mobile companion (“Pocket”) and a 3D web dashboard (“Desk”) that helps young people track savings, organize spending, and explore investing.',
      problemSolved:
        'Managing money and sticking to saving habits often feels overwhelming or boring for students and Gen Z earners.',
      whoItHelps:
        'Students and young adults who want a clearer, lower-stress way to build better saving and investing habits.',
      whatMakesItInteresting:
        'It connects real-time banking data via Setu API (as well as demo bank flows), automatically organizes leftover surplus using an AI twin, and uses Google Gemini to share insights tailored to how you think about money.',
      features: [
        'Combines a React Native mobile app (Pocket) with a 3D web dashboard (Desk).',
        'Automatically organizes money and invests surplus through an AI twin.',
        'Connects to banking data using Setu API and generates personalized financial insights with Google Gemini.',
        'Recognized as a Top 10 finisher at Finvasia Hackathon (100+ teams) and Top 5 Finalist at Watch The Code 2026 (NIT Haldwani).',
      ],
      technologies: [
        'FastAPI',
        'React Native',
        'React',
        'Supabase',
        'Google Gemini API',
        'Setu API',
      ],
      github: 'https://github.com/prateekunique17/Monager2',
      githubLabel: 'github.com/prateekunique17/Monager2',
      personalNote:
        'Evolved across two hackathons in April 2026 — first using demo bank data at NIT Haldwani, then expanded with Pocket + Desk and real-time Setu integration at Finvasia.',
    },
  ],

  achievements: [
    {
      id: 'envox',
      title: 'Envox AI Hackathon',
      award: 'Winner',
      date: 'Jan 2026',
      featured: true,
      metrics: [
        { value: 400, suffix: '+', label: 'Participants' },
        { value: 7000, prefix: '₹', label: 'Prize' },
      ],
      details:
        'Built EnviroSense — a tool that reads air quality, humidity, and temperature to suggest suitable crops and farming guidance. I designed and built the frontend and UI.',
      projectTag: 'EnviroSense',
      certificateFile: 'Envox - chitkara.pdf',
    },
    {
      id: 'datalens',
      title: 'DataLens Hackathon',
      award: 'Winner',
      date: 'Mar 2026',
      featured: true,
      metrics: [],
      prizeNote: 'Awarded company goodies',
      details:
        'Built DataLens, a data platform that brings cleaning, exploration, and insights into one place, with a chatbot that lets anyone ask questions about their data in plain English.',
      projectTag: 'DataLens',
    },
    {
      id: 'watch-the-code',
      title: 'Watch The Code 2026',
      award: 'Top 5 Finalist',
      date: 'Apr 2026',
      venue: 'NIT Haldwani',
      featured: true,
      metrics: [{ value: 100, suffix: '+', label: 'Teams' }],
      details:
        'Built Monager to help people track savings, build steady financial habits, and explore investing using Setu API with demo bank data.',
      projectTag: 'Monager',
      certificateFile: 'OrangeLeague_GEHU_Haldwani.pdf',
    },
    {
      id: 'finvasia',
      title: 'Finvasia Hackathon',
      award: 'Top 10 Finish',
      date: 'Apr 2026',
      featured: true,
      metrics: [{ value: 100, suffix: '+', label: 'Teams' }],
      details:
        'Expanded Monager into a mobile app and 3D web dashboard powered by Setu API banking data and Google Gemini insights.',
      projectTag: 'Monager',
      certificateFile: 'Finvasia Hackathon Certificate.pdf',
    },
    {
      id: 'startup-sprint',
      title: 'Startup Sprint @ IIT Ropar',
      award: 'Top 10 Finalist',
      date: 'Apr 2026',
      venue: 'IIT Ropar',
      featured: false,
      details:
        'Reached the Top 10 finalist stage at Startup Sprint hosted at IIT Ropar.',
      projectTag: 'Startup Sprint',
      certificateFile: 'StartupSprint_IITRopar.pdf',
    },
    {
      id: 'cosmicathon',
      title: 'Cosmicathon @ Thapar',
      award: 'Top 10',
      date: 'Aug 2026',
      venue: 'Thapar',
      featured: false,
      details:
        'Placed in the Top 10 among competing teams at Cosmicathon hosted at Thapar.',
      projectTag: 'Hackathon',
      certificateFile: 'Cosmicathon.pdf',
    },
  ],

  certificates: [
    {
      id: 'azure-ai-900',
      title: 'Microsoft Certified: Azure AI Fundamentals',
      issuer: 'Microsoft',
      date: 'Nov 2025',
      category: 'Certifications & Bootcamps',
      file: 'certificate ai900.pdf',
      format: 'PDF',
    },
    {
      id: 'azure-dp-900',
      title: 'Microsoft Certified: Azure Data Fundamentals',
      issuer: 'Microsoft',
      date: 'Sep 2026',
      category: 'Certifications & Bootcamps',
      file: '2510993249_PrateekKumar_Certificate.pdf',
      format: 'PDF',
    },
    {
      id: 'ai-bootcamp-alpha',
      title: 'AI BootCamp Certificate',
      issuer: 'Alpha Company',
      category: 'Certifications & Bootcamps',
      file: 'AI BootCamp Alpha company.pdf',
      format: 'PDF',
    },
    {
      id: 'skillcraft-cert',
      title: 'Web Developer Internship Certificate',
      issuer: 'Skillcraft',
      category: 'Internships',
      file: 'SKILLCRAFT Certificate.pdf',
      format: 'PDF',
    },
    {
      id: 'skillcraft-lor',
      title: 'Letter of Recommendation',
      issuer: 'Skillcraft',
      category: 'Internships',
      file: 'SKILLCRAFT LOR.pdf',
      format: 'PDF',
    },
    {
      id: 'inamigos-cert',
      title: 'Web Developer Internship Certificate',
      issuer: 'InAmigos Foundation',
      category: 'Internships',
      file: 'INAmigos foundation Internship Certificate.pdf',
      format: 'PDF',
    },
    {
      id: 'envox-chitkara',
      title: 'Envox AI Hackathon',
      issuer: 'Chitkara University',
      category: 'Hackathons & Competitions',
      file: 'Envox - chitkara.pdf',
      format: 'PDF',
    },
    {
      id: 'startup-sprint-iit-ropar',
      title: 'Startup Sprint',
      issuer: 'IIT Ropar',
      category: 'Hackathons & Competitions',
      file: 'StartupSprint_IITRopar.pdf',
      format: 'PDF',
    },
    {
      id: 'cosmicathon-thapar',
      title: 'Cosmicathon',
      issuer: 'Thapar',
      category: 'Hackathons & Competitions',
      file: 'Cosmicathon.pdf',
      format: 'PDF',
    },
    {
      id: 'orange-league-gehu',
      title: 'OrangeLeague Hackathon',
      issuer: 'GEHU Haldwani',
      category: 'Hackathons & Competitions',
      file: 'OrangeLeague_GEHU_Haldwani.pdf',
      format: 'PDF',
    },
    {
      id: 'finvasia-hackathon',
      title: 'Finvasia Hackathon Certificate',
      issuer: 'Finvasia',
      date: 'Apr 2026',
      category: 'Hackathons & Competitions',
      file: 'Finvasia Hackathon Certificate.pdf',
      format: 'PDF',
    },
    {
      id: 'adobe-hackathon',
      title: 'Adobe Hackathon Certificate',
      issuer: 'Adobe',
      category: 'Hackathons & Competitions',
      file: 'Adobe Hacakthon Certificate.pdf',
      format: 'PDF',
    },
    {
      id: 'ai-for-bharat',
      title: 'AI for Bharat Certificate',
      issuer: 'AI for Bharat',
      category: 'Hackathons & Competitions',
      file: 'aiforbharat certificate.pdf',
      format: 'PDF',
    },
    {
      id: 'build-with-bharat',
      title: 'Build with Bharat',
      issuer: 'Build with Bharat',
      category: 'Hackathons & Competitions',
      file: 'BUild with bharat.pdf',
      format: 'PDF',
    },
    {
      id: 'far-away-hackathon',
      title: 'Far Away Hackathon',
      issuer: 'Far Away Hackathon',
      category: 'Hackathons & Competitions',
      file: 'Far Away Hacathon certificate.pdf',
      format: 'PDF',
    },
    {
      id: 'hackshastra',
      title: 'HackShastra Certificate',
      issuer: 'HackShastra',
      category: 'Hackathons & Competitions',
      file: 'hackshastra.pdf',
      format: 'PDF',
    },
    {
      id: 'innovate-with-trae',
      title: 'Innovate with TRAE',
      issuer: 'NIT Jalandhar',
      category: 'Hackathons & Competitions',
      file: 'Innovate with trae - NIT J.pdf',
      format: 'PDF',
    },
    {
      id: 'jagriti-iit-bhu',
      title: 'Jagriti 2026',
      issuer: 'IIT BHU',
      date: '2026',
      category: 'Hackathons & Competitions',
      file: 'Jagriti_2026_IITBHU.pdf',
      format: 'PDF',
    },
    {
      id: 'makeathon-8-img',
      title: 'Makeathon 8 Certificate',
      issuer: 'Thapar',
      category: 'Hackathons & Competitions',
      file: 'MAkeathon 8 certificate.png',
      format: 'PNG',
    },
  
    {
      id: 'next-quantum-ggi',
      title: 'Next Quantum Vibe Code Hackathon',
      issuer: 'GGI',
      category: 'Hackathons & Competitions',
      file: 'Next Quantum vibe code hackathon - GGI.pdf',
      format: 'PDF',
    },
  ],

  skills: [
    {
      category: 'Programming Languages',
      items: ['Python', 'JavaScript', 'Java', 'C'],
    },
    {
      category: 'Frontend Development',
      items: ['React.js', 'React Native', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      category: 'Backend Development',
      items: ['Node.js', 'FastAPI', 'REST APIs'],
    },
    {
      category: 'Databases & Vector Stores',
      items: ['PostgreSQL', 'Supabase (Auth)', 'Chroma Cloud'],
    },
    {
      category: 'AI & Machine Learning',
      items: ['LLM integration', 'Gemini API', 'OpenRouter', 'RAG', 'HireBase API'],
    },
    {
      category: 'Developer Tools & Platforms',
      items: [
        'Git',
        'GitHub',
        'Vercel',
        'Postman',
        'Streamlit',
        'Make.com',
        'Claude Code',
        'Setu API',
        'Safe Exam Browser',
      ],
    },
  ],

  education: [
    {
      institution: 'Chitkara University',
      level: 'Undergraduate Studies',
      location: 'Rajpura, Punjab',
      degree: 'B.E. Computer Science & Engineering',
      specialization: 'Artificial Intelligence & Machine Learning',
      period: 'Expected graduation: 2029',
    },
    {
      institution: 'SD SR Sec School',
      level: 'Senior Secondary',
      stream: 'Non-Medical',
      degree: 'Class 12th',
      period: '2023 – 2025',
    },
    {
      institution: 'Saupins School',
      level: 'Secondary School',
      degree: 'Class 10th',
      period: '2011 – 2023',
    },
  ],
};
