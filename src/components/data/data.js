export const paragraphs = [
  'Sou Técnico em Informática pelo IFPA e curso Bacharelado em Engenharia de Software na UEPA.',
  'Gosto de desenvolvimento web porque une habilidade técnica e criatividade para criar interfaces atraentes e funcionais.',
  'Hoje estudo React, Tailwind e tecnologias modernas de front-end, e busco uma oportunidade para continuar aprendendo na prática.',
]

export const  projects = [
    {
        title: 'Landing Page - Provedora de Internet',
        description: 'Desenvolvi uma landing page para uma provedora de internet local fictícia, utilizando React e CSS. A página apresenta informações sobre os planos oferecidos e depoimentos de clientes.',
        tech: ['React, CSS, JavaScript'],
        link: 'https://github.com/thaylanbf1/FireLink-Project.git'
    },

     {
        title: 'Projeto de Extensão - Vozes da Diversidade',
        description: 'Projeto de extensão universitária focado em informatizar a população sobre a comunidade LGBTQIAPN+, com formulario de denuncia para coleta de dados para estudos futuros que possam vir a ajudar no combate.',
        tech: ['React, CSS, JavaScript, MongoDB'],
        link: 'https://github.com/thaylanbf1/Vozes-da-Diversidade.git'
    },

    {
        title: 'Gerador de QRCode',
        description: 'Pequeno projeto que gera QR Codes personalizados a partir de textos ou URLs fornecidos pelo usuário. Utilizei HTML, CSS e JavaScript para criar uma interface simples e funcional.',
        tech: ['HTML, CSS, JavaScript'],
        link: 'https://github.com/thaylanbf1/Gerador-de-QRCode.git'
    },

]

export const aboutStack = ['React', 'Tailwind CSS', 'TypeScript', 'JavaScript', 'Git']

export const education = [
    {
        type: 'formacao',
        year: '2022',
        status: 'Concluído',
        title: 'Técnico em Informática',
        institution: 'Instituto Federal do Pará (IFPA)'
    },
    {
        type: 'formacao',
        year: '2024-2028',
        status: 'Em andamento',
        title: 'Bacharelado em Engenharia de Software',
        institution: 'Universidade do Estado do Pará (UEPA)'
    },
]

// Estilo de cada tipo da trajetória. As classes ficam escritas por extenso
// para o Tailwind conseguir encontrá-las.
export const timelineTypes = {
    formacao: {
        label: 'Formação',
        dot: 'bg-purple-brigth',
        text: 'text-purple-brigth',
        border: 'border-purple-brigth/50',
        line: 'bg-purple-brigth/70',
    },
    evento: {
        label: 'Evento',
        dot: 'bg-pink-light',
        text: 'text-pink-light',
        border: 'border-pink-light/50',
        line: 'bg-pink-light/70',
    },
    trabalho: {
        label: 'Trabalho',
        dot: 'bg-blue-light',
        text: 'text-blue-light',
        border: 'border-blue-light/50',
        line: 'bg-blue-light/70',
    },
}

// Itens da trajetória, na ordem em que aparecem.
// Para adicionar: { type: 'evento' | 'trabalho', status: '2025', title: '...', institution: '...' }
export const timeline = [
    ...education,
    {
        type: 'trabalho',
        status: 'concluido',
        year: '2026',
        title: 'Estagiário Front End React',
        institution: 'Petize',
        description: 'Desenvolvimento de interfaces web utilizando React, construção de telas, correção de funcionalidades e integração com APIs REST. Atuação em plataformas voltadas à criação e gestão de notas fiscais, colaborando na implementação de funcionalidades e integração entre Front End e Back End.'
    },
    {
        type: 'trabalho',
        status: 'Participante',
        year: '2026',
        title: 'Core Team — AWS Student Builder Group',
        institution: 'Universidade do Estado do Pará (UEPA)',
        description: 'Colaboração no planejamento, organização e divulgação de eventos e atividades voltadas à computação em nuvem, inteligência artificial e tecnologias AWS. Produção de materiais de divulgação, criação de QR Codes e organização de conteúdos para os participantes.'
    },
    {
        type: 'evento',
        status: 'Organização',
        year: '2026',
        title: 'Meetup — AWS & Inteligência Artificial',
        institution: 'AWS Student Builder Group UEPA',
        description: 'Colaboração na organização de meetup sobre Inteligência Artificial e Machine Learning na AWS, com conteúdos relacionados ao Amazon Bedrock, SageMaker e aplicações de IA.'
    },
    {
        type: 'evento',
        status: 'Organização',
        year: '2026',
        title: '1º Capture The Flag em Cloud Computing',
        institution: 'AWS Student Builder Group UEPA',
        description: 'Colaboração na organização e divulgação de evento acadêmico com desafios práticos de computação em nuvem, envolvendo serviços AWS, segurança, armazenamento e gerenciamento de permissões.'
    },
     {
        type: 'formacao',
        status: 'Concluído',
        year: '2025',
        title: 'AWS Certified Cloud Practitioner',
        institution: 'Amazon Web Services (AWS)',
        description: 'Certificação fundamental em computação em nuvem, abrangendo conceitos de infraestrutura, serviços AWS, segurança, arquitetura e modelos de precificação.'
    },
    {
        type: 'trabalho',
        status: 'Desenvolvimento',
        year: '2026',
        title: 'SIGRA — Sistema Integrado de Gestão de Reservas Acadêmicas',
        institution: 'Projeto acadêmico — UEPA',
        description: 'Desenvolvimento de interfaces para um sistema de gerenciamento de reservas de ambientes acadêmicos, utilizando React e Vite, com integração ao Back-End desenvolvido em FastAPI.'
    },
    {
        type: 'trabalho',
        status: 'Concluído',
        year: '2026',
        title: 'Search Devs',
        institution: 'Projeto pessoal',
        description: 'Desenvolvimento de aplicação web para pesquisa de desenvolvedores utilizando a API do GitHub, com filtros, ordenação, carregamento progressivo e gerenciamento de dados no Front End.'
    }
]

export const skills = [
    {
        name: 'HTML', level: 94
    },
    {
        name: 'CSS', level: 90
    },
    {
        name: 'JavaScript', level: 82
    },
    {
        name: 'React', level: 67
    },
    {
        name: 'Tailwind', level: 57
    },
]