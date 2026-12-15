import type { StackGroup } from '../types/content'

// Only technologies from the resume and the projects. No proficiency levels.
export const stack: readonly StackGroup[] = [
  {
    id: 'languages',
    title: { en: 'Languages', pt: 'Linguagens' },
    items: ['C#', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    id: 'backend',
    title: { en: 'Back-end', pt: 'Back-end' },
    items: [
      '.NET',
      'ASP.NET',
      'ASP.NET Core',
      'Entity Framework Core',
      'FastAPI',
      'Django',
      'Django REST Framework',
      'Express.js',
    ],
  },
  {
    id: 'frontend',
    title: { en: 'Front-end', pt: 'Front-end' },
    items: ['React', 'Angular', 'Next.js', 'Vue.js', 'Vite', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'databases',
    title: { en: 'Databases', pt: 'Bancos de dados' },
    items: ['SQL Server', 'PostgreSQL', 'Qdrant', 'Redis'],
  },
  {
    id: 'ai',
    title: { en: 'AI engineering', pt: 'Engenharia de IA' },
    items: [
      'LLMs',
      'LangGraph',
      'Multi-agent systems',
      'Tool calling',
      'MCP / FastMCP',
      'RAG',
      'Embeddings',
      'BM25',
    ],
  },
  {
    id: 'testing',
    title: { en: 'Testing and automation', pt: 'Testes e automação' },
    items: ['Pytest', 'unittest', 'xUnit', 'Jest', 'Cypress', 'PyAutoGUI', 'Web scraping'],
  },
  {
    id: 'devops',
    title: { en: 'DevOps and cloud', pt: 'DevOps e nuvem' },
    items: ['Git', 'GitHub Actions', 'Jenkins', 'Docker', 'AWS'],
  },
]
