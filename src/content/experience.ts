import type {
  Certification,
  EducationEntry,
  ExperienceEntry,
  SpokenLanguage,
} from '../types/content'

export const experience: readonly ExperienceEntry[] = [
  {
    id: 'atos-capital',
    organization: 'Atos Capital',
    role: { en: 'Back-end Developer', pt: 'Desenvolvedor Back-end' },
    period: { start: '2024-08', end: null },
    highlights: {
      en: [
      'Maintain and support legacy enterprise systems built with C# and .NET Framework 4.5.2, troubleshooting integrations, diagnosing system inconsistencies, and resolving production incidents.',
      'Develop and maintain integrations with external REST APIs, consuming endpoints, validating responses, and processing data exchanged between enterprise systems.',
      'Develop and maintain web-scraping automations using JavaScript, integrated with C#/.NET and classic ASP.NET, as well as routines for extracting, transforming, and processing spreadsheets and EDI files.',
      'Work with Microsoft SQL Server 2022 to write and optimize queries, perform data updates, and investigate inconsistencies in financial reconciliation workflows.',
      'Analyze and troubleshoot data discrepancies involving payment processors, financial transactions, API responses, and EDI files, ensuring consistency across integrated systems.',
      'Perform targeted maintenance and enhancements on a corporate portal built with Angular and integrated with .NET services.'
      ],
      pt: [
        'Mantenho e dou suporte a sistemas corporativos legados desenvolvidos em C# e .NET Framework 4.5.2, diagnosticando problemas de integração, inconsistências entre sistemas e resolvendo incidentes em produção.',
        'Desenvolvo e mantenho integrações com APIs REST externas, realizando consumo de endpoints, validação de respostas e processamento de dados trocados entre sistemas corporativos.',
        'Desenvolvo e mantenho automações de web scraping utilizando JavaScript, integradas a C#/.NET e ASP.NET clássico, além de rotinas de extração, transformação e processamento de planilhas e arquivos EDI.',
        'Trabalho com Microsoft SQL Server 2022 na elaboração e otimização de consultas, atualização de dados e investigação de inconsistências em fluxos de conciliação financeira.',
        'Analiso e soluciono divergências de dados envolvendo adquirentes, transações financeiras, respostas de APIs e arquivos EDI, garantindo a consistência das informações entre sistemas integrados.',
        'Realizo manutenções pontuais e melhorias em um portal corporativo desenvolvido em Angular e integrado a serviços .NET.'
      ],
    },
  },
]

export const education: readonly EducationEntry[] = [
  {
    id: 'ufrpe',
    institution: {
      en: 'Federal Rural University of Pernambuco',
      pt: 'Universidade Federal Rural de Pernambuco',
    },
    degree: {
      en: "Bachelor's Degree in Computer Science Education",
      pt: 'Licenciatura em Computação',
    },
    period: { start: '2024', end: '2028' },
    inProgress: true,
  },
  {
    id: 'porto-digital',
    institution: {
      en: 'Porto Digital State Technical School',
      pt: 'Escola Técnica Estadual Porto Digital',
    },
    degree: {
      en: 'Integrated Technical Program in Systems Analysis and Development',
      pt: 'Curso Técnico Integrado em Análise e Desenvolvimento de Sistemas',
    },
    period: { start: '2020', end: '2023' },
    inProgress: false,
  },
]

export const certifications: readonly Certification[] = [
  {
    id: 'aws-cloud-practitioner',
    name: { en: 'AWS Cloud Practitioner', pt: 'AWS Cloud Practitioner' },
  },
  { id: 'aws-restart', name: { en: 'AWS re/Start', pt: 'AWS re/Start' } },
  {
    id: 'dotnet-bootcamp',
    name: { en: '.NET Developer Bootcamp', pt: 'Bootcamp de Desenvolvedor .NET' },
  },
  {
    id: 'python-data-bootcamp',
    name: {
      en: 'Python Data Analytics Bootcamp',
      pt: 'Bootcamp de Análise de Dados com Python',
    },
  },
  {
    id: 'deloitte-ai-agents',
    name: { en: 'Deloitte Bootcamp: AI Agents', pt: 'Bootcamp Deloitte: Agentes de IA' },
    description: {
      en: 'Training in AI agents and multi-agent systems, orchestration, tool calling, the Model Context Protocol (MCP) and the use of large language models (LLMs).',
      pt: 'Capacitação em agentes de IA e sistemas multiagentes, orquestração, tool calling, Model Context Protocol (MCP) e uso de grandes modelos de linguagem (LLMs).',
    },
  },
]

export const spokenLanguages: readonly SpokenLanguage[] = [
  {
    id: 'portuguese',
    name: { en: 'Portuguese', pt: 'Português' },
    level: { en: 'Native', pt: 'Nativo' },
  },
  {
    id: 'english',
    name: { en: 'English', pt: 'Inglês' },
    level: { en: 'Advanced', pt: 'Avançado' },
  },
  {
    id: 'spanish',
    name: { en: 'Spanish', pt: 'Espanhol' },
    level: { en: 'Basic', pt: 'Básico' },
  },
]
