export const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: 'HTML', color: 'bg-orange-500' },
      { name: 'CSS', color: 'bg-blue-500' },
      { name: 'JavaScript', color: 'bg-yellow-500' },
      { name: 'React', color: 'bg-cyan-500' },
      { name: 'jQuery', color: 'bg-blue-400' },
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: 'PHP', color: 'bg-indigo-500' },
      { name: 'MySQL', color: 'bg-blue-600' },
      { name: 'REST-API', color: 'bg-green-500' },
      { name: 'Python', color: 'bg-yellow-600' },
    ]
  },
  {
    title: "Enterprise & CMS",
    skills: [
      { name: 'Salesforce', color: 'bg-sky-500' },
      { name: 'WordPress', color: 'bg-gray-600' },
    ]
  },
  {
    title: "Tools & Others",
    skills: [
      { name: 'Git', color: 'bg-red-500' },
      { name: 'Clean Code', color: 'bg-teal-500' },
    ]
  }
];

export const projects = [
  { 
    title: 'Mein persönliches Portfolio', 
    description: 'Eine coole Webanwendung, erstellt mit React.', 
    color: 'border-blue-500',
    tools: 'React, Tailwind CSS, Vite, Lucide Icons',
    details: 'Dieses Projekt war mein erster Schritt in die moderne Webentwicklung, mit Fokus auf sauberem Code und responsivem Design.'
  },
  { 
    title: 'AI Language Teacher – Buddy', 
    description: 'Eine Kombination aus NotebookLM und Gemini Live – dein persönlicher KI-Sprachlehrer.', 
    color: 'border-purple-500',
    tools: 'Next.js, Gemini Live API, Gemini REST API, WebSocket, Tailwind CSS',
    details: 'Buddy verbindet die Stärken von NotebookLM mit Gemini Live: Lernmaterialien (PDF, Bilder) werden per OCR analysiert und als Kontext für Echtzeit-Gespräche genutzt. Der Schüler wählt Zielsprache, Muttersprache und Lernmodus – und unterhält sich live mit dem KI-Lehrer per Mikrofon oder Text. Bilder können während des Gesprächs geteilt werden.',
    // Der Link zum Projekt
    link: 'https://ai-teacher-umber-delta.vercel.app' 
  },
    { 
    title: 'Projekt Drei', 
    description: 'Ein weiteres tolles Projekt, das modernes UI zeigt.', 
    color: 'border-blue-500',
    tools: 'TBD',
    details: 'Weitere Details folgen bald...'
  },
];
