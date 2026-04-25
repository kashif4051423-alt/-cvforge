// Dummy resume data — auto-fills editor for testing
export const SAMPLE_RESUME = {
  personalInfo: {
    fullName: 'John Doe',
    jobTitle: 'Senior Full-Stack Developer',
    email: 'john.doe@example.com',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    website: 'johndoe.dev',
    summary:
      'Results-driven full-stack developer with 6+ years of experience building scalable web applications. Passionate about clean code, performance optimization, and delivering exceptional user experiences. Proven track record of leading cross-functional teams and shipping products used by millions.',
  },
  experience: [
    {
      id: 'exp-1',
      company: 'Stripe',
      position: 'Senior Software Engineer',
      startDate: '2022-03',
      endDate: 'Present',
      description:
        '- Led migration of legacy payment APIs to microservices, reducing latency by 38%\n- Architected real-time fraud detection system processing 2M+ transactions/day\n- Mentored 4 junior engineers and conducted weekly code reviews\n- Collaborated with product and design to ship 3 major feature releases',
    },
    {
      id: 'exp-2',
      company: 'Airbnb',
      position: 'Full-Stack Engineer',
      startDate: '2020-06',
      endDate: '2022-02',
      description:
        '- Built and maintained React-based host dashboard serving 500K+ active hosts\n- Implemented GraphQL API layer reducing over-fetching by 60%\n- Improved Core Web Vitals scores from 62 to 94 across key pages\n- Contributed to open-source design system used across 12 product teams',
    },
    {
      id: 'exp-3',
      company: 'Startup Labs',
      position: 'Frontend Developer',
      startDate: '2018-09',
      endDate: '2020-05',
      description:
        '- Developed responsive React applications for 8 client projects\n- Integrated Supabase and Firebase backends for real-time features\n- Reduced bundle size by 45% through code splitting and lazy loading',
    },
  ],
  education: [
    {
      id: 'edu-1',
      school: 'University of California, Berkeley',
      degree: 'B.Sc. Computer Science',
      startDate: '2014-08',
      endDate: '2018-05',
      description: 'GPA: 3.8/4.0 · Dean\'s List · Senior thesis on distributed systems',
    },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'OpenMetrics Dashboard',
      url: 'github.com/johndoe/openmetrics',
      description:
        'Open-source real-time analytics dashboard built with React, D3.js, and WebSockets. 2.4K GitHub stars.',
    },
    {
      id: 'proj-2',
      name: 'kashCVBuilder',
      url: 'kashcvbuilder.app',
      description:
        'SaaS resume builder with 5 templates, Supabase auth, and one-click PDF export. 800+ active users.',
    },
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'Supabase', 'PostgreSQL', 'GraphQL', 'AWS', 'Docker', 'Redis', 'Next.js'],
  hobbies: ['Open Source', 'Rock Climbing', 'Photography', 'Cooking'],
};
