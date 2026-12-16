// Os textos ficam em src/i18n/locales/{pt,en}/translation.json
export const paragraphs = ['intro', 'web', 'goal']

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
    { id: 'tecnico', i18nKey: 'education.tecnico', type: 'formacao', year: '2022' },
    { id: 'bacharelado', i18nKey: 'education.bacharelado', type: 'formacao', year: '2024-2028' },
]

// Estilo de cada tipo da trajetória. As classes ficam escritas por extenso
// para o Tailwind conseguir encontrá-las.
export const timelineTypes = {
    formacao: {
        dot: 'bg-purple-brigth',
        text: 'text-purple-brigth',
        border: 'border-purple-brigth/50',
        line: 'bg-purple-brigth/70',
    },
    evento: {
        dot: 'bg-pink-light',
        text: 'text-pink-light',
        border: 'border-pink-light/50',
        line: 'bg-pink-light/70',
    },
    trabalho: {
        dot: 'bg-blue-light',
        text: 'text-blue-light',
        border: 'border-blue-light/50',
        line: 'bg-blue-light/70',
    },
}

// Itens da trajetória, na ordem em que aparecem.
// Para adicionar: crie o item aqui e os textos (status, title, institution, description)
// em timeline.items.<id> nos dois translation.json.
export const timeline = [
    ...education,
    { id: 'petize', i18nKey: 'timeline.items.petize', type: 'trabalho', year: '2026' },
    { id: 'awsCoreTeam', i18nKey: 'timeline.items.awsCoreTeam', type: 'trabalho', year: '2026' },
    { id: 'awsMeetup', i18nKey: 'timeline.items.awsMeetup', type: 'evento', year: '2026' },
    { id: 'cloudCtf', i18nKey: 'timeline.items.cloudCtf', type: 'evento', year: '2026' },
    { id: 'awsCertification', i18nKey: 'timeline.items.awsCertification', type: 'formacao', year: '2025' },
    { id: 'sigra', i18nKey: 'timeline.items.sigra', type: 'trabalho', year: '2026' },
    { id: 'searchDevs', i18nKey: 'timeline.items.searchDevs', type: 'trabalho', year: '2026' },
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