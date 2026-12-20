
export const profile = {
  name: 'Kishan',
  role: 'Software Engineer',
  email: '',
  github: '',
  linkedin: '',
  soundcloud: '',

  origin:
    'It started with curiosity about how the things on a screen actually work. ' +
    'That curiosity turned into Java and Angular, then Node and React, and eventually ' +
    'into shipping whole systems to the cloud.',

  // NEW: Guitar hobby
  guitar:
    "I'm learning guitar, slowly, badly and happily. It's the opposite of debugging: " +
    "no stack traces, just a wrong note you can hear instantly and fix with practice.",

  // NEW: Music production hobby
  beats:
    'I also produce music in my spare time. I build beats and tracks from scratch, ' +
    'a lot like building software: layers, structure, and a lot of iteration.',

  skills: [
    { title: 'Backend', color: 'text-amber-300 border-amber-300/50', items: ['Java', 'Node.js'] },
    { title: 'Frontend', color: 'text-cyan-300 border-cyan-300/50', items: ['Angular', 'React'] },
    { title: 'Data', color: 'text-pink-300 border-pink-300/50', items: ['PostgreSQL', 'MongoDB'] },
    { title: 'Cloud & DevOps', color: 'text-lime-300 border-lime-300/50', items: ['AWS Lambda', 'S3', 'GitHub Actions', 'Git'] },
  ],

  projects: [
    { name: 'Serverless API', desc: 'Event-driven backend on AWS Lambda with S3 storage, deployed through GitHub Actions.', stack: ['AWS Lambda', 'S3', 'Node.js'] },
    { name: 'Enterprise Dashboard', desc: 'Data-heavy Angular front end on a Java service layer with PostgreSQL.', stack: ['Angular', 'Java', 'PostgreSQL'] },
    { name: 'Realtime App', desc: 'React client with a Node.js API and MongoDB.', stack: ['React', 'Node.js', 'MongoDB'] },
  ],
};
