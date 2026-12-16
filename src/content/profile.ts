import type { Profile } from '../types/content'

export const profile: Profile = {
  name: 'Rodrigo Galvão',
  title: {
    en: 'Software Engineer / AI Engineer',
    pt: 'Engenheiro de Software / Engenheiro de IA',
  },
  location: {
    en: 'Olinda, PE, Brazil',
    pt: 'Olinda, PE, Brasil',
  },
  hero: {
    tagline: {
      en: "I'm always discovering something.",
      pt: 'Estou sempre descobrindo alguma coisa.',
    },
    quote: {
      en: "Between books, games, code and ideas I'm not quite sure where they'll lead.",
      pt: 'Entre livros, jogos, códigos e ideias que ainda não sei muito bem onde vão dar.',
    },
    summary: {
      en: 'Full-stack developer and AI engineer. I build complete applications, from the database to the interface, and systems with agents, MCP and RAG.',
      pt: 'Desenvolvedor full-stack e engenheiro de IA. Construo aplicações completas, do banco de dados à interface, e sistemas com agentes, MCP e RAG.',
    },
  },
  about: {
    en: [
      "I'm a developer at Atos Capital, where I maintain and support legacy enterprise systems built with C# and .NET Framework. The work is mostly diagnosing integrations and resolving production incidents, consuming external APIs to ingest information, and automating the extraction and processing of spreadsheets and EDI files, backed by SQL Server.",
      'My work there is back-end, but I am a full-stack developer. Outside of it I build projects that go from the interface to the database, and I practice layered architecture, automated tests, delivery pipelines and security.',
      'I also work on AI engineering: agents orchestrated with LangGraph, MCP servers with custom tools and semantic search over documents and data.',
    ],
    pt: [
      'Sou desenvolvedor na Atos Capital, onde mantenho e dou suporte a sistemas corporativos legados em C# e .NET Framework. O trabalho consiste principalmente em diagnosticar integrações e resolver incidentes em produção, consumir APIs externas para ingestão de informações e automatizar a extração e o processamento de planilhas e arquivos EDI, com SQL Server.',
      'Lá atuo com back-end, mas sou desenvolvedor full-stack. Fora do trabalho, construo projetos que vão da interface ao banco de dados e pratico arquitetura em camadas, testes automatizados, pipelines de entrega e segurança.',
      'Também trabalho com engenharia de IA: agentes orquestrados com LangGraph, servidores MCP com ferramentas próprias e busca semântica sobre documentos e dados.',
    ],
  },
  contact: {
    pitch: {
      en: 'If you want to talk about full-stack development, AI engineering or a project, reach out.',
      pt: 'Se quiser conversar sobre desenvolvimento full-stack, engenharia de IA ou algum projeto, é só chamar.',
    },
  },
  links: {
    github: 'https://github.com/RodrigoGalvao9',
    linkedin: 'https://www.linkedin.com/in/rodrigo-galvao9/',
    email: 'rodrigocorreaneto136@gmail.com',
  },
}
