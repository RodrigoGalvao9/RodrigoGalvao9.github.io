import type { Profile } from '../types/content'

export const profile: Profile = {
  name: 'Rodrigo Galvão',
  title: 'Software Engineer / AI Engineer',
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
      en: 'Back-end developer working with C# and .NET on financial integrations. I also build AI applications with agents, MCP and RAG.',
      pt: 'Desenvolvedor back-end com C# e .NET em integrações financeiras. Também construo aplicações de IA com agentes, MCP e RAG.',
    },
  },
  about: {
    en: [
      "I'm a back-end developer at Atos Capital, where I maintain and support legacy enterprise systems built with C# and .NET Framework. Most of the work is diagnosing integrations and resolving production incidents, along with automations that extract and process spreadsheets and EDI files for financial reconciliation, backed by SQL Server.",
      "Outside work I build full-stack projects to practice what I care about in engineering: layered architecture, automated tests, delivery pipelines and security. Kanban, a task board with an ASP.NET Core API and an Angular interface, is still under development and is where I apply most of it.",
      "I also work on AI engineering. Ocean is an assistant for Brazilian maritime information: an agent orchestrated with LangGraph, an MCP server with maritime tools and semantic search over maritime documents and data. I'm studying Computer Science Education at UFRPE and keep learning through bootcamps in cloud, .NET, data analytics and AI agents.",
    ],
    pt: [
      'Sou desenvolvedor back-end na Atos Capital, onde mantenho e dou suporte a sistemas corporativos legados em C# e .NET Framework. Boa parte do trabalho é diagnosticar integrações e resolver incidentes em produção, além de automações que extraem e processam planilhas e arquivos EDI em rotinas de conciliação financeira, com SQL Server.',
      'Fora do trabalho, construo projetos full-stack para praticar o que me interessa na engenharia: arquitetura em camadas, testes automatizados, pipelines de entrega e segurança. O Kanban, um quadro de tarefas com API em ASP.NET Core e interface em Angular, ainda está em desenvolvimento e é onde aplico a maior parte disso.',
      'Também trabalho com engenharia de IA. O Ocean é um assistente de informações marítimas brasileiras: um agente orquestrado com LangGraph, um servidor MCP com ferramentas marítimas e busca semântica sobre documentos e dados marítimos. Curso Licenciatura em Computação na UFRPE e sigo aprendendo com bootcamps de nuvem, .NET, análise de dados e agentes de IA.',
    ],
  },
  contact: {
    pitch: {
      en: 'If you want to talk about back-end, AI engineering or a project, reach out.',
      pt: 'Se quiser conversar sobre back-end, engenharia de IA ou algum projeto, é só chamar.',
    },
  },
  links: {
    github: 'https://github.com/RodrigoGalvao9',
    linkedin: 'https://www.linkedin.com/in/rodrigo-galvao9/',
    email: 'rodrigocorreaneto136@gmail.com',
  },
}
