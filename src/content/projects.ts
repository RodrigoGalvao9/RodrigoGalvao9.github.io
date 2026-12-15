import type { Project } from '../types/content'

const GITHUB = 'https://github.com/RodrigoGalvao9'

export const projects: readonly Project[] = [
  {
    id: 'ocean',
    name: 'Ocean',
    featured: true,
    summary: {
      en: 'An ecosystem of integrated applications for accessing Brazilian maritime information: a conversational interface, an API that orchestrates the AI agent, and an MCP server that provides maritime data and specialized knowledge.',
      pt: 'Um ecossistema de aplicações integradas para acessar informações marítimas brasileiras: uma interface conversacional, uma API que orquestra o agente de IA e um servidor MCP que fornece dados marítimos e conhecimento especializado.',
    },
    tech: [
      'LangGraph',
      'FastAPI',
      'MCP',
      'Groq',
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'PostgreSQL',
      'Qdrant',
      'Redis',
      'Docker',
      'Langfuse',
      'Prometheus',
      'Grafana',
    ],
    facets: {
      en: [
        {
          label: 'Agent and API',
          text: 'A FastAPI API and a LangGraph-orchestrated agent integrated with Groq models and read-only MCP tools, with conversation management, history, scope control, guardrails and usage limits.',
        },
        {
          label: 'Data and MCP tools',
          text: 'An MCP server with tools for maritime conditions, tide tables, maritime knowledge and fishing closures, integrated with Open-Meteo, PostgreSQL, Qdrant and Redis, plus ingestion of maritime documents and data.',
        },
        {
          label: 'Knowledge retrieval',
          text: 'Maritime content indexed for semantic search with embeddings and Qdrant. Answers include sources, query timestamps and data limitations.',
        },
        {
          label: 'Frontend',
          text: 'A chat interface in React, TypeScript, Vite and Tailwind CSS with message submission, conversation management and Markdown answers with their sources.',
        },
        {
          label: 'Infrastructure and quality',
          text: 'Docker-containerized services that run locally or in the cloud, automated tests and optional observability with Langfuse, Prometheus and Grafana.',
        },
      ],
      pt: [
        {
          label: 'Agente e API',
          text: 'Uma API FastAPI e um agente orquestrado com LangGraph, integrados a modelos Groq e a ferramentas MCP somente leitura, com gerenciamento de conversas, histórico, controle de escopo, guardrails e limites de uso.',
        },
        {
          label: 'Dados e ferramentas MCP',
          text: 'Um servidor MCP com ferramentas para condições marítimas, tábuas de maré, conhecimento marítimo e períodos de defeso, integrado a Open-Meteo, PostgreSQL, Qdrant e Redis, além da ingestão de documentos e dados marítimos.',
        },
        {
          label: 'Recuperação de conhecimento',
          text: 'Conteúdo marítimo indexado para busca semântica com embeddings e Qdrant. As respostas trazem as fontes, o horário da consulta e as limitações dos dados.',
        },
        {
          label: 'Frontend',
          text: 'Uma interface de chat em React, TypeScript, Vite e Tailwind CSS, com envio de mensagens, gerenciamento de conversas e respostas em Markdown com suas fontes.',
        },
        {
          label: 'Infraestrutura e qualidade',
          text: 'Serviços em contêineres Docker, executáveis localmente ou na nuvem, testes automatizados e observabilidade opcional com Langfuse, Prometheus e Grafana.',
        },
      ],
    },
    repositories: [
      { label: 'API', url: `${GITHUB}/ocean-agent-api` },
      { label: 'Frontend', url: `${GITHUB}/ocean-frontend` },
      { label: 'MCP', url: `${GITHUB}/Ocean-MCP-Ingestor` },
    ],
  },
  {
    id: 'kanban',
    name: 'Kanban',
    featured: true,
    status: { en: 'In development', pt: 'Em desenvolvimento' },
    summary: {
      en: 'A full-stack web application for organizing tasks visually with the Kanban method, with board, column and card management.',
      pt: 'Uma aplicação web full-stack para organizar tarefas visualmente com o método Kanban, com gerenciamento de quadros, colunas e cartões.',
    },
    tech: [
      'ASP.NET Core',
      'Entity Framework Core',
      'PostgreSQL',
      'Angular',
      'TypeScript',
      'Angular CDK',
      'Tailwind CSS',
    ],
    facets: {
      en: [
        {
          label: 'Back-end',
          text: 'An ASP.NET Core Web API with Entity Framework Core and PostgreSQL. The REST API creates, retrieves, edits, deletes and reorders boards, columns and cards.',
        },
        {
          label: 'Front-end',
          text: 'An Angular and TypeScript interface with Angular CDK and Tailwind CSS: responsive, with drag-and-drop.',
        },
        {
          label: 'Engineering',
          text: 'Layered architecture, a test structure and CI/CD practices.',
        },
      ],
      pt: [
        {
          label: 'Back-end',
          text: 'Uma Web API em ASP.NET Core com Entity Framework Core e PostgreSQL. A API REST cria, consulta, edita, exclui e reordena quadros, colunas e cartões.',
        },
        {
          label: 'Front-end',
          text: 'Uma interface em Angular e TypeScript com Angular CDK e Tailwind CSS: responsiva, com arrastar e soltar.',
        },
        {
          label: 'Engenharia',
          text: 'Arquitetura em camadas, estrutura de testes e práticas de CI/CD.',
        },
      ],
    },
    repositories: [
      { label: 'API', url: `${GITHUB}/kanban-api` },
      { label: 'Frontend', url: `${GITHUB}/kanban-web` },
      { label: 'Database', url: `${GITHUB}/kanban-database` },
    ],
  },
  {
    id: 'status-card',
    name: 'Status Card',
    featured: true,
    summary: {
      en: 'A GitHub Action that generates a customizable stats card for a GitHub profile inside the user’s own repository, with no dependencies and no third-party card server.',
      pt: 'Uma GitHub Action que gera um cartão de estatísticas personalizável para o perfil do GitHub dentro do próprio repositório do usuário, sem dependências e sem servidor de terceiros.',
    },
    tech: ['GitHub Actions', 'JavaScript', 'Node.js', 'GitHub GraphQL API', 'Steam Web API'],
    facets: {
      en: [
        {
          label: 'Customization',
          text: 'The card is a JSON-configured SVG with 14 themes, language charts as bars, pie or donut, an optional contribution heatmap, and English or Portuguese text.',
        },
        {
          label: 'Integrations',
          text: 'It reads GitHub data through the GraphQL API. An optional, off-by-default block adds Steam library stats through the official Steam Web API.',
        },
        {
          label: 'Engineering',
          text: 'Automated tests, CodeQL scanning, a workflow that keeps the v1 version tag on the latest compatible release, and an MIT license.',
        },
      ],
      pt: [
        {
          label: 'Personalização',
          text: 'O cartão é um SVG configurado por JSON, com 14 temas, gráficos de linguagens em barras, pizza ou rosca, calendário de contribuições opcional e textos em inglês ou português.',
        },
        {
          label: 'Integrações',
          text: 'Lê os dados do GitHub pela API GraphQL. Um bloco opcional, desligado por padrão, acrescenta estatísticas da biblioteca Steam pela Steam Web API oficial.',
        },
        {
          label: 'Engenharia',
          text: 'Testes automatizados, análise com CodeQL, um workflow que mantém a tag de versão v1 na última versão compatível e licença MIT.',
        },
      ],
    },
    repositories: [{ label: 'Repository', url: `${GITHUB}/status-card` }],
  },
  {
    id: 'ecodoacao',
    name: 'EcoDoação',
    featured: false,
    summary: {
      en: 'A full-stack application that connects donors with university initiatives. Users register donations and track their progress through virtual coins and achievements.',
      pt: 'Uma aplicação full-stack que conecta doadores a iniciativas universitárias. Os usuários registram doações e acompanham o progresso por meio de moedas virtuais e conquistas.',
    },
    tech: [
      'Django REST Framework',
      'PostgreSQL',
      'JWT',
      'OpenAPI',
      'Swagger',
      'TypeScript',
      'Vite',
    ],
    facets: {
      en: [
        {
          label: 'Back-end',
          text: 'An API built with Django REST Framework, with JWT authentication, permissions, PostgreSQL, image uploads and OpenAPI/Swagger documentation.',
        },
        {
          label: 'Front-end',
          text: 'A TypeScript and Vite interface integrated with the API through HTTP services, with unit and end-to-end tests.',
        },
      ],
      pt: [
        {
          label: 'Back-end',
          text: 'Uma API com Django REST Framework, autenticação JWT, permissões, PostgreSQL, upload de imagens e documentação OpenAPI/Swagger.',
        },
        {
          label: 'Front-end',
          text: 'Uma interface em TypeScript e Vite integrada à API por serviços HTTP, com testes unitários e de ponta a ponta.',
        },
      ],
    },
    repositories: [
      {
        label: 'Backend',
        url: 'https://github.com/Ecodoacao-Universitaria/ecodoacao-backend',
      },
      {
        label: 'Frontend',
        url: 'https://github.com/Ecodoacao-Universitaria/ecodoacao-frontend',
      },
    ],
  },
  {
    id: 'text-editor',
    name: 'Text editor',
    featured: false,
    summary: {
      en: 'A desktop text editor built with Python and PySide6, focused on a lightweight experience and common editing features.',
      pt: 'Um editor de texto para desktop feito com Python e PySide6, focado em uma experiência leve e nos recursos comuns de edição.',
    },
    tech: ['Python', 'PySide6', 'Pytest'],
    facets: {
      en: [
        {
          label: 'Features',
          text: 'Tabs, text formatting, find and replace, spell checker, undo/redo, autosave and themes.',
        },
        {
          label: 'Quality',
          text: 'Automated tests with Pytest and a modular project structure.',
        },
      ],
      pt: [
        {
          label: 'Recursos',
          text: 'Abas, formatação de texto, localizar e substituir, corretor ortográfico, desfazer e refazer, salvamento automático e temas.',
        },
        {
          label: 'Qualidade',
          text: 'Testes automatizados com Pytest e estrutura modular do projeto.',
        },
      ],
    },
    repositories: [{ label: 'Repository', url: `${GITHUB}/Editor-de-texto` }],
  },
]
