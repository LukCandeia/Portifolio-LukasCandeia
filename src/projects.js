// Ordem por relevância para vagas de backend: os 4 primeiros aparecem em destaque.
export const projects = [
  {
    id: 'contact-api',
    year: 2026,
    startMonth: 12,
    deadlineMonth: null,
    media: null,
    category: 'backend',
    visual: 'api',
    mark: 'POST',
    tags: ['JavaScript', 'Cloudflare Workers', 'Resend'],
    url: 'https://github.com/LukCandeia/portfolio-contact-api',
    pt: {
      title: 'API de contato do portfólio',
      type: 'Em produção · api.lukascandeia.me',
      description:
        'Endpoint serverless que recebe as mensagens deste site e as entrega por e-mail, com proteção anti-spam e testes automatizados.',
      detail:
        'Endpoint publicado em um Cloudflare Worker que recebe o formulário de contato deste site. Valida os campos, restringe o CORS às origens do portfólio, confere o Cloudflare Turnstile, usa honeypot e limita 5 envios por minuto por IP antes de entregar a mensagem pela API da Resend. As chaves ficam como secrets, e 12 testes automatizados com node:test cobrem os fluxos de sucesso e de erro.',
    },
    en: {
      title: 'Portfolio contact API',
      type: 'In production · api.lukascandeia.me',
      description:
        'A serverless endpoint that receives messages from this site and delivers them by email, with spam protection and automated tests.',
      detail:
        'An endpoint deployed as a Cloudflare Worker that receives this site’s contact form. It validates the fields, restricts CORS to the portfolio’s origins, checks Cloudflare Turnstile, uses a honeypot and allows 5 submissions per minute per IP before delivering the message through the Resend API. Keys are stored as secrets, and 12 automated tests with node:test cover success and error flows.',
    },
  },
  {
    id: 'api',
    year: 2026,
    startMonth: null,
    deadlineMonth: null,
    media: {
      src: './projects/api-produtos.png',
      alt: { pt: 'Catálogo de produtos consumindo a API', en: 'Product catalog consuming the API' },
    },
    category: 'backend',
    visual: 'api',
    mark: '{ }',
    tags: ['Node.js', 'Express', 'JavaScript'],
    url: 'https://github.com/LukCandeia/API-RestFull-com-Node.js',
    pt: {
      title: 'API de produtos',
      type: 'Aplicação cliente-servidor',
      description:
        'Gerenciamento de produtos com uma API REST própria e uma interface que consome seus endpoints.',
      detail:
        'Aplicação com operações de cadastro, consulta, atualização e exclusão de produtos. O servidor Express também entrega a interface, que consome a API com Fetch. O README documenta as rotas e o uso de Postman para validar endpoints.',
    },
    en: {
      title: 'Product API',
      type: 'Client-server application',
      description:
        'Product management with a custom REST API and an interface that consumes its endpoints.',
      detail:
        'An application for creating, reading, updating and deleting products. The Express server also serves the interface, which consumes the API using Fetch. The README documents routes and the use of Postman to validate endpoints.',
    },
  },
  {
    id: 'auth',
    year: 2026,
    startMonth: null,
    deadlineMonth: null,
    media: null,
    category: 'backend',
    visual: 'auth',
    mark: '••••',
    tags: ['Node.js', 'Cookies', 'JWT'],
    url: 'https://github.com/LukCandeia/Tratamento-de-login-cookies-e-autenticacao-HTTP',
    pt: {
      title: 'Autenticação HTTP',
      type: 'Laboratório de backend',
      description: 'Um estudo prático sobre sessões, cookies HttpOnly e autenticação com JWT.',
      detail:
        'Laboratório que compara cookies simples, HttpOnly, SameSite e JWT por meio de login, consulta de usuário e logout. Usa usuários em memória e contém etapas intencionalmente vulneráveis para aprendizado. Não é um sistema de autenticação pronto para produção.',
    },
    en: {
      title: 'HTTP authentication',
      type: 'Backend lab',
      description: 'A hands-on study of sessions, HttpOnly cookies and JWT authentication.',
      detail:
        'A lab comparing simple cookies, HttpOnly, SameSite and JWT through login, user lookup and logout. Users are stored in memory, and some stages are intentionally vulnerable for learning. This is not a production-ready authentication system.',
    },
  },
  {
    id: 'bookmark',
    year: 2026,
    startMonth: 7,
    deadlineMonth: 12,
    media: {
      src: './projects/bookmark.png',
      alt: { pt: 'Página inicial do BookMark', en: 'BookMark home page' },
    },
    category: 'fullstack',
    visual: 'books',
    mark: 'b.',
    tags: ['React', 'Node.js', 'MongoDB'],
    team: true,
    url: 'https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2026-2-ti2-8183100-bookshelf',
    pt: {
      title: 'BookMark',
      type: 'Em equipe · Em desenvolvimento',
      description:
        'Uma comunidade para descobrir livros, organizar leituras e acompanhar o próprio hábito.',
      detail:
        'Projeto acadêmico com catálogo, listas de leitura, favoritos, métricas e feed social. A aplicação conecta React a uma API em Node.js e Express com MongoDB. O catálogo depende da Google Books API.',
    },
    en: {
      title: 'BookMark',
      type: 'Team project · In development',
      description:
        'A community to discover books, organize reading lists and track reading habits.',
      detail:
        'A university project featuring a catalog, reading lists, favorites, metrics and a social feed. The application connects React to a Node.js and Express API with MongoDB. Its catalog relies on the Google Books API.',
    },
  },
  {
    id: 'locar',
    year: 2026,
    startMonth: null,
    deadlineMonth: null,
    media: {
      src: './projects/locar.png',
      alt: { pt: 'Página inicial do Locar', en: 'Locar home page' },
    },
    category: 'backend',
    visual: 'api',
    mark: 'MVC',
    tags: ['Java', 'Spring Boot', 'MongoDB'],
    url: 'https://github.com/LukCandeia/SistemaAlugueCarros',
    pt: {
      title: 'Locar',
      type: 'Projeto acadêmico · Concluído',
      description:
        'Sistema web de aluguel de automóveis com clientes, agentes e avaliação financeira dos pedidos.',
      detail:
        'Sistema para gerir pedidos de aluguel de automóveis, com cadastro de clientes, agentes (empresas e bancos) e automóveis, avaliação financeira dos pedidos e concessão de contratos de crédito. Desenvolvido em três sprints, com modelagem UML e um protótipo em Java e Spring Boot na arquitetura MVC, persistindo os dados em MongoDB. Há uma demonstração publicada no Render.',
    },
    en: {
      title: 'Locar',
      type: 'University project · Completed',
      description:
        'A car rental web system with customers, agents and financial review of rental requests.',
      detail:
        'A system for managing car rental requests, with registration of customers, agents (companies and banks) and cars, financial review of requests and credit contracts. Built over three sprints, with UML modeling and a Java and Spring Boot prototype following the MVC architecture, storing data in MongoDB. A demo is deployed on Render.',
    },
  },
  {
    id: 'barber',
    year: 2026,
    startMonth: null,
    deadlineMonth: null,
    media: {
      src: './projects/barber-candeia.png',
      alt: { pt: 'Página inicial do site Barber Candeia', en: 'Barber Candeia website home page' },
    },
    category: 'freelance',
    visual: 'beauty',
    mark: 'BC',
    tags: ['Web', 'UX', 'WhatsApp'],
    url: 'https://github.com/LukCandeia/Web-Barber-Candeia',
    pt: {
      title: 'Barber Candeia',
      type: 'Freelance · Entregue',
      description: 'Site para uma barbearia, com serviços, galeria e agendamento pelo WhatsApp.',
      detail:
        'Site desenvolvido para uma barbearia, com apresentação dos serviços, galeria de cortes e agendamento pelo WhatsApp com mensagem pré-preenchida. Demonstração em web-barber-candeia.onrender.com.',
    },
    en: {
      title: 'Barber Candeia',
      type: 'Freelance · Delivered',
      description: 'A barbershop website with services, a gallery and WhatsApp booking.',
      detail:
        'A website built for a barbershop, with service listings, a haircut gallery and WhatsApp booking with a prefilled message. Demo at web-barber-candeia.onrender.com.',
    },
  },
  {
    id: 'cbsoft',
    year: 2026,
    startMonth: null,
    deadlineMonth: null,
    media: {
      src: './projects/cbsoft.webp',
      alt: { pt: 'Página inicial do site do CBSoft 2027', en: 'CBSoft 2027 website home page' },
    },
    category: 'frontend',
    visual: 'notes',
    mark: '27',
    tags: ['React', 'TypeScript'],
    url: 'https://icei.pucminas.br/cbsoft27/',
    pt: {
      title: 'Site do CBSoft 2027',
      type: 'Colaboração · PUC Minas',
      description:
        'Site do Congresso Brasileiro de Software, onde implementei issues com critérios de aceite.',
      detail:
        'Colaborei no site do Congresso Brasileiro de Software 2027, que acontece na PUC Minas. Implementei issues com critérios de aceite em React e TypeScript, como ajustes de navegação, publicação de chamadas de trabalhos e revisão de conteúdo em português e inglês.',
    },
    en: {
      title: 'CBSoft 2027 website',
      type: 'Contribution · PUC Minas',
      description:
        'The Brazilian Software Congress website, where I delivered issues with acceptance criteria.',
      detail:
        'I contributed to the website of the 2027 Brazilian Software Congress, hosted at PUC Minas. I delivered issues with acceptance criteria in React and TypeScript, such as navigation changes, publishing calls for papers and reviewing content in Portuguese and English.',
    },
  },
  {
    id: 'protege',
    year: 2026,
    startMonth: 2,
    deadlineMonth: 6,
    media: null,
    category: 'fullstack',
    visual: 'protege',
    mark: 'p+',
    tags: ['Product discovery', 'UX', 'Web'],
    team: true,
    url: 'https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2026-1-ti1-0427200-protege',
    pt: {
      title: 'Protege+',
      type: 'Em equipe · Primeiro período',
      description:
        'Um projeto acadêmico sobre acesso à informação e redes de apoio para vítimas de violência doméstica.',
      detail:
        'Primeiro projeto da faculdade, com pesquisa de contexto, personas, histórias de usuário e prototipação. A proposta aborda canais de apoio e acesso à informação para pessoas em situação de violência doméstica. Apresentado aqui como projeto acadêmico, não como serviço de emergência.',
    },
    en: {
      title: 'Protege+',
      type: 'Team project · First semester',
      description:
        'A university project about access to information and support networks for victims of domestic violence.',
      detail:
        'A first-semester project including context research, personas, user stories and prototyping. Its proposal explores support channels and access to information for people experiencing domestic violence. Presented here as an academic project, not an emergency service.',
    },
  },
  {
    id: 'hospital',
    year: 2026,
    startMonth: 7,
    deadlineMonth: 12,
    media: {
      src: './projects/sistema-hospitalar.png',
      alt: { pt: 'Página inicial do sistema hospitalar', en: 'Hospital system home page' },
    },
    category: 'backend',
    visual: 'hospital',
    mark: '+',
    tags: ['POO / OOP', 'API', 'Arquitetura / Architecture'],
    team: true,
    url: 'https://github.com/5byp8r/TrabalhoPraticoProgModular',
    pt: {
      title: 'Sistema hospitalar',
      type: 'Em equipe · Em desenvolvimento',
      description:
        'Modelagem de um sistema para conectar pacientes, profissionais e processos hospitalares.',
      detail:
        'Projeto de programação modular com proposta de centralizar informações de atendimentos, consultas e internações. O README define orientação a objetos, arquitetura em camadas e desenvolvimento de APIs como fundamentos do sistema.',
    },
    en: {
      title: 'Hospital system',
      type: 'Team project · In development',
      description:
        'Modeling a system connecting patients, healthcare professionals and hospital processes.',
      detail:
        'A modular programming project intended to centralize care, appointment and admission information. The README identifies object-oriented programming, layered architecture and API development as the system’s foundations.',
    },
  },
  {
    id: 'alessandra',
    year: 2026,
    startMonth: null,
    deadlineMonth: null,
    media: {
      src: './projects/alessandra.webp',
      alt: {
        pt: 'Página inicial do site Alessandra Design',
        en: 'Alessandra Design website home page',
      },
    },
    category: 'freelance',
    visual: 'beauty',
    mark: 'af',
    tags: ['Web', 'UX', 'WhatsApp'],
    url: 'https://github.com/LukCandeia/Alessandra-Ferreira-Desing-Sombrancelha',
    pt: {
      title: 'Alessandra Ferreira',
      type: 'Freelance · Presença digital',
      description:
        'Um site pensado para apresentar serviços de estética e facilitar o contato com a profissional.',
      detail:
        'Projeto de site para uma profissional de design de sobrancelhas. O briefing documentado inclui apresentação dos serviços, fotos de antes e depois, localização e direcionamento para WhatsApp com informações do atendimento desejado.',
    },
    en: {
      title: 'Alessandra Ferreira',
      type: 'Freelance · Digital presence',
      description: 'A website for presenting beauty services and contacting the professional.',
      detail:
        'A website project for an eyebrow designer. The documented brief includes services, before-and-after photos, location and a WhatsApp link with details about the desired appointment.',
    },
  },
  {
    id: 'maze',
    year: 2026,
    startMonth: null,
    deadlineMonth: null,
    media: {
      src: './projects/maze-escape.png',
      alt: { pt: 'Tela do jogo Maze Escape', en: 'Maze Escape gameplay screen' },
    },
    category: 'game',
    visual: 'auth',
    mark: 'eco',
    tags: ['Python', 'Pygame'],
    team: true,
    url: 'https://github.com/arturity7/Maze-Escape',
    pt: {
      title: 'Maze Escape',
      type: 'Em equipe · Projeto final de Algoritmos',
      description:
        'Jogo 2D de labirinto com paredes invisíveis, reveladas por pulsos de eco-localização.',
      detail:
        'Jogo 2D em Python e Pygame, desenvolvido como projeto final da disciplina de Algoritmos. O labirinto fica às escuras, e o jogador emite pulsos de eco-localização que revelam por alguns instantes as paredes e a saída.',
    },
    en: {
      title: 'Maze Escape',
      type: 'Team project · Algorithms final project',
      description: 'A 2D maze game with invisible walls revealed by echolocation pulses.',
      detail:
        'A 2D game in Python and Pygame, built as the final project for an Algorithms course. The maze is dark, and the player sends echolocation pulses that briefly reveal the walls and the exit.',
    },
  },
  {
    id: 'notae',
    year: 2026,
    startMonth: null,
    deadlineMonth: null,
    media: {
      src: './projects/notae.png',
      alt: { pt: 'Tela inicial do Notaê no Obsidian', en: 'Notaê home screen in Obsidian' },
    },
    category: 'tool',
    visual: 'notes',
    mark: 'Notaê',
    tags: ['JavaScript', 'Obsidian', 'Markdown'],
    url: 'https://github.com/LukCandeia/Notae',
    pt: {
      title: 'Notaê',
      type: 'Ferramenta de estudos',
      description: 'Um complemento local para Obsidian que facilita a organização dos estudos.',
      detail:
        'Modelo de vault e complemento local para criar disciplinas, organizar estudos independentes e guardar textos, links e arquivos. O conteúdo permanece em Markdown, sem exigir conta ou chave de API. A interface e a lógica funcionam localmente no Obsidian, sem servidor.',
    },
    en: {
      title: 'Notaê',
      type: 'Study tool',
      description: 'A local Obsidian plugin that makes it easier to organize study materials.',
      detail:
        'A vault template and local plugin to create subjects, organize independent studies and save text, links and files. Content stays in Markdown, without requiring an account or API key. Its interface and logic run locally in Obsidian, without a server.',
    },
  },
];
