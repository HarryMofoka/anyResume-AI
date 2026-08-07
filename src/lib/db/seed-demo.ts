import { users, resumes, resumeSections } from './schema';

/**
 * Seed a demo fingerprint user with a sample English resume.
 * Called automatically when the database is empty.
 */
export async function seedDemoUser(db: any) {
  const userId = crypto.randomUUID();
  await db.insert(users).values({
    id: userId,
    name: 'John Doe',
    authType: 'fingerprint',
    fingerprint: 'demo-fingerprint',
  });

  const resumeId = crypto.randomUUID();
  await db.insert(resumes).values({
    id: resumeId,
    userId,
    title: 'Sample Resume - John Doe',
    template: 'modern',
    language: 'en',
  });

  const sections = [
    {
      type: 'personal_info',
      title: 'Personal Info',
      sortOrder: 0,
      content: {
        fullName: 'John Doe',
        jobTitle: 'Senior Frontend Engineer',
        email: 'john.doe@example.com',
        phone: '123-456-7890',
        location: 'San Francisco, CA',
        website: 'https://johndoe.dev',
      },
    },
    {
      type: 'summary',
      title: 'Professional Summary',
      sortOrder: 1,
      content: {
        text: 'Senior Frontend Engineer with 6 years of experience specializing in the React ecosystem and modern web technologies. Led frontend architecture and performance optimization for multiple large-scale SaaS products, reducing core page load times by 60%. Adept at translating complex business requirements into elegant technical solutions with a strong focus on code quality and user experience.',
      },
    },
    {
      type: 'work_experience',
      title: 'Work Experience',
      sortOrder: 2,
      content: {
        items: [
          {
            id: crypto.randomUUID(),
            company: 'Tech Innovators Inc.',
            position: 'Senior Frontend Engineer',
            location: 'San Francisco, CA',
            startDate: '2022-03',
            endDate: null,
            current: true,
            description: 'Responsible for the frontend architecture and core feature development of the collaborative document editing module.',
            highlights: [
              'Led the design and implementation of a CRDT-based real-time collaborative editing engine, supporting thousands of concurrent users.',
              'Established a frontend performance monitoring system, improving LCP from 3.2s to 1.1s.',
              'Designed a micro-frontend architecture for the component library, increasing component reuse across teams by 40%.',
            ],
          },
          {
            id: crypto.randomUUID(),
            company: 'Global Solutions LLC',
            position: 'Frontend Engineer',
            location: 'New York, NY',
            startDate: '2019-07',
            endDate: '2022-02',
            current: false,
            description: 'Participated in the development and maintenance of the mini-program platform, focusing on developer toolchains.',
            highlights: [
              'Built the plugin system for the mini-program IDE from scratch, supporting integration of over 200 third-party plugins.',
              'Optimized the compilation process, improving build speed by 3x and significantly enhancing developer experience.',
              'Led the effort to increase frontend unit test coverage from 30% to 85%, reducing production bugs by 50%.',
            ],
          },
          {
            id: crypto.randomUUID(),
            company: 'StartUp Hub',
            position: 'Frontend Development Intern',
            location: 'Boston, MA',
            startDate: '2018-06',
            endDate: '2019-06',
            current: false,
            description: 'Contributed to the frontend development of the merchant-facing B2B system.',
            highlights: [
              'Independently refactored the order management module, replacing Class components with React Hooks.',
              'Encapsulated common table and form components, which were widely adopted by the team.',
            ],
          },
        ],
      },
    },
    {
      type: 'education',
      title: 'Education',
      sortOrder: 3,
      content: {
        items: [
          {
            id: crypto.randomUUID(),
            institution: 'University of Technology',
            degree: 'Master of Science',
            field: 'Software Engineering',
            location: 'Seattle, WA',
            startDate: '2016-09',
            endDate: '2019-06',
            gpa: '3.8/4.0',
            highlights: ['Research Focus: Web Frontend Performance Optimization and Visualization', 'Outstanding Thesis Award'],
          },
          {
            id: crypto.randomUUID(),
            institution: 'State University',
            degree: 'Bachelor of Science',
            field: 'Computer Science',
            location: 'Seattle, WA',
            startDate: '2012-09',
            endDate: '2016-06',
            gpa: '3.6/4.0',
            highlights: [],
          },
        ],
      },
    },
    {
      type: 'skills',
      title: 'Skills',
      sortOrder: 4,
      content: {
        categories: [
          { id: crypto.randomUUID(), name: 'Frontend Frameworks', skills: ['React', 'Next.js', 'Vue 3', 'TypeScript'] },
          { id: crypto.randomUUID(), name: 'Engineering', skills: ['Webpack', 'Vite', 'Turborepo', 'CI/CD'] },
          { id: crypto.randomUUID(), name: 'Other', skills: ['Node.js', 'Docker', 'PostgreSQL', 'Figma'] },
        ],
      },
    },
    {
      type: 'projects',
      title: 'Projects',
      sortOrder: 5,
      content: {
        items: [
          {
            id: crypto.randomUUID(),
            name: 'anyResume-AI Smart Builder',
            url: 'https://github.com/HarryMofoka/anyResume-AI',
            startDate: '2024-10',
            endDate: '2025-02',
            description: 'An AI-powered smart resume generation and optimization tool supporting multiple templates, real-time preview, and AI conversational editing.',
            technologies: ['Next.js', 'React 19', 'Tailwind CSS', 'Vercel AI SDK'],
            highlights: [
              'Implemented streaming conversation and automatic resume content generation using the AI SDK.',
              'Designed 50+ professional resume templates with real-time preview and PDF export capabilities.',
            ],
          },
        ],
      },
    },
  ];

  for (const section of sections) {
    await db.insert(resumeSections).values({
      id: crypto.randomUUID(),
      resumeId,
      ...section,
    } as any);
  }

  console.log('[DB] Auto-seed complete: demo user created');
}
