# Textos do site — Português (pt)

Referência das chaves de [translation.json](translation.json). Para mudar um texto, edite o JSON (este arquivo é só consulta).

- `{{variavel}}` é preenchida em tempo de execução: não traduza o nome dela.
- Chaves terminadas em `_one` / `_other` são singular e plural; no código, use a chave sem o sufixo e passe `count`.
- As `description` de `timeline.items` estão traduzidas, mas hoje não são exibidas no site.

## Navbar

| Chave | Texto | Arquivo |
| --- | --- | --- |
| `nav.home` | Home | src/components/Navigation.jsx |
| `nav.about` | Sobre | src/components/Navigation.jsx |
| `nav.timeline` | Trajetória | src/components/Navigation.jsx |
| `nav.projects` | Projetos | src/components/Navigation.jsx |
| `nav.skills` | Skills | src/components/Navigation.jsx |
| `nav.contact` | Contato | src/components/Navigation.jsx |
| `nav.openMenu` | Abrir menu | src/components/Navigation.jsx |

## Toggle PT/EN

| Chave | Texto | Arquivo |
| --- | --- | --- |
| `language.label` | Selecionar idioma | src/components/ui/LanguageToggle.jsx |
| `language.pt` | Português | src/components/ui/LanguageToggle.jsx |
| `language.en` | Inglês | src/components/ui/LanguageToggle.jsx |

## Hero

| Chave | Texto | Arquivo |
| --- | --- | --- |
| `hero.greeting` | Olá, me chamo | src/components/Hero.jsx |
| `hero.description` | Desenvolvedor Front-End Júnior, apaixonado por criar interfaces responsivas e interativas na web. | src/components/Hero.jsx |
| `hero.viewProjects` | Ver projetos | src/components/Hero.jsx |
| `hero.downloadCv` | Baixar currículo | src/components/Hero.jsx |
| `hero.photoAlt` | Foto de Thaylan Fonseca | src/components/Hero.jsx |
| `hero.email` | E-mail | src/components/Hero.jsx |

## Sobre

| Chave | Texto | Arquivo |
| --- | --- | --- |
| `about.title` | Sobre mim | src/components/Sobre.jsx |
| `about.paragraphs.intro` | Sou Técnico em Informática pelo IFPA e curso Bacharelado em Engenharia de Software na UEPA. | src/components/Sobre.jsx |
| `about.paragraphs.web` | Gosto de desenvolvimento web porque une habilidade técnica e criatividade para criar interfaces atraentes e funcionais. | src/components/Sobre.jsx |
| `about.paragraphs.goal` | Hoje estudo React, Tailwind e tecnologias modernas de front-end, e busco uma oportunidade para continuar aprendendo na prática. | src/components/Sobre.jsx |
| `about.stackTitle` | Estudando e usando | src/components/Sobre.jsx |
| `about.educationTitle` | Formação | src/components/Sobre.jsx |

## Formação

| Chave | Texto | Arquivo |
| --- | --- | --- |
| `education.tecnico.status` | Concluído | src/components/Sobre.jsx, src/components/Trajetoria.jsx |
| `education.tecnico.title` | Técnico em Informática | src/components/Sobre.jsx, src/components/Trajetoria.jsx |
| `education.tecnico.institution` | Instituto Federal do Pará (IFPA) | src/components/Sobre.jsx, src/components/Trajetoria.jsx |
| `education.bacharelado.status` | Em andamento | src/components/Sobre.jsx, src/components/Trajetoria.jsx |
| `education.bacharelado.title` | Bacharelado em Engenharia de Software | src/components/Sobre.jsx, src/components/Trajetoria.jsx |
| `education.bacharelado.institution` | Universidade do Estado do Pará (UEPA) | src/components/Sobre.jsx, src/components/Trajetoria.jsx |

## Trajetória

| Chave | Texto | Arquivo |
| --- | --- | --- |
| `timeline.title` | Minha trajetória | src/components/Trajetoria.jsx |
| `timeline.subtitle` | Formação, eventos que organizei e experiências de trabalho. | src/components/Trajetoria.jsx |
| `timeline.types.formacao` | Formação | src/components/Trajetoria.jsx |
| `timeline.types.evento` | Evento | src/components/Trajetoria.jsx |
| `timeline.types.trabalho` | Trabalho | src/components/Trajetoria.jsx |
| `timeline.items.petize.status` | Concluído | src/components/Trajetoria.jsx |
| `timeline.items.petize.title` | Estagiário Front End React | src/components/Trajetoria.jsx |
| `timeline.items.petize.institution` | Petize | src/components/Trajetoria.jsx |
| `timeline.items.petize.description` | Desenvolvimento de interfaces web utilizando React, construção de telas, correção de funcionalidades e integração com APIs REST. Atuação em plataformas voltadas à criação e gestão de notas fiscais, colaborando na implementação de funcionalidades e integração entre Front End e Back End. | src/components/Trajetoria.jsx |
| `timeline.items.awsCoreTeam.status` | Participante | src/components/Trajetoria.jsx |
| `timeline.items.awsCoreTeam.title` | Core Team — AWS Student Builder Group | src/components/Trajetoria.jsx |
| `timeline.items.awsCoreTeam.institution` | Universidade do Estado do Pará (UEPA) | src/components/Trajetoria.jsx |
| `timeline.items.awsCoreTeam.description` | Colaboração no planejamento, organização e divulgação de eventos e atividades voltadas à computação em nuvem, inteligência artificial e tecnologias AWS. Produção de materiais de divulgação, criação de QR Codes e organização de conteúdos para os participantes. | src/components/Trajetoria.jsx |
| `timeline.items.awsMeetup.status` | Organização | src/components/Trajetoria.jsx |
| `timeline.items.awsMeetup.title` | Meetup — AWS & Inteligência Artificial | src/components/Trajetoria.jsx |
| `timeline.items.awsMeetup.institution` | AWS Student Builder Group UEPA | src/components/Trajetoria.jsx |
| `timeline.items.awsMeetup.description` | Colaboração na organização de meetup sobre Inteligência Artificial e Machine Learning na AWS, com conteúdos relacionados ao Amazon Bedrock, SageMaker e aplicações de IA. | src/components/Trajetoria.jsx |
| `timeline.items.cloudCtf.status` | Organização | src/components/Trajetoria.jsx |
| `timeline.items.cloudCtf.title` | 1º Capture The Flag em Cloud Computing | src/components/Trajetoria.jsx |
| `timeline.items.cloudCtf.institution` | AWS Student Builder Group UEPA | src/components/Trajetoria.jsx |
| `timeline.items.cloudCtf.description` | Colaboração na organização e divulgação de evento acadêmico com desafios práticos de computação em nuvem, envolvendo serviços AWS, segurança, armazenamento e gerenciamento de permissões. | src/components/Trajetoria.jsx |
| `timeline.items.awsCertification.status` | Concluído | src/components/Trajetoria.jsx |
| `timeline.items.awsCertification.title` | AWS Certified Cloud Practitioner | src/components/Trajetoria.jsx |
| `timeline.items.awsCertification.institution` | Amazon Web Services (AWS) | src/components/Trajetoria.jsx |
| `timeline.items.awsCertification.description` | Certificação fundamental em computação em nuvem, abrangendo conceitos de infraestrutura, serviços AWS, segurança, arquitetura e modelos de precificação. | src/components/Trajetoria.jsx |
| `timeline.items.sigra.status` | Desenvolvimento | src/components/Trajetoria.jsx |
| `timeline.items.sigra.title` | SIGRA — Sistema Integrado de Gestão de Reservas Acadêmicas | src/components/Trajetoria.jsx |
| `timeline.items.sigra.institution` | Projeto acadêmico — UEPA | src/components/Trajetoria.jsx |
| `timeline.items.sigra.description` | Desenvolvimento de interfaces para um sistema de gerenciamento de reservas de ambientes acadêmicos, utilizando React e Vite, com integração ao Back-End desenvolvido em FastAPI. | src/components/Trajetoria.jsx |
| `timeline.items.searchDevs.status` | Concluído | src/components/Trajetoria.jsx |
| `timeline.items.searchDevs.title` | Search Devs | src/components/Trajetoria.jsx |
| `timeline.items.searchDevs.institution` | Projeto pessoal | src/components/Trajetoria.jsx |
| `timeline.items.searchDevs.description` | Desenvolvimento de aplicação web para pesquisa de desenvolvedores utilizando a API do GitHub, com filtros, ordenação, carregamento progressivo e gerenciamento de dados no Front End. | src/components/Trajetoria.jsx |

## Projetos

| Chave | Texto | Arquivo |
| --- | --- | --- |
| `projects.title` | Projetos | src/components/Projeto/ProjectSection.jsx |
| `projects.subtitle` | Explorando código e criando soluções. | src/components/Projeto/ProjectSection.jsx |
| `projects.loading` | Carregando projetos... | src/components/Projeto/ProjectSection.jsx |
| `projects.error.title` | Não foi possível carregar os projetos | src/components/Projeto/ProjectSection.jsx |
| `projects.error.description` | Tente novamente em alguns minutos ou veja os repositórios direto no GitHub. | src/components/Projeto/ProjectSection.jsx |
| `projects.error.retry` | Tentar novamente | src/components/Projeto/ProjectSection.jsx |
| `projects.error.openGithub` | Abrir GitHub | src/components/Projeto/ProjectSection.jsx |
| `projects.showing_one` | Mostrando {{shown}} de {{count}} projeto | src/components/Projeto/ProjectSection.jsx |
| `projects.showing_other` | Mostrando {{shown}} de {{count}} projetos | src/components/Projeto/ProjectSection.jsx |
| `projects.sort.label` | Ordenar por | src/components/Projeto/ProjectSection.jsx |
| `projects.sort.stars` | Mais estrelas | src/components/Projeto/ProjectSection.jsx |
| `projects.sort.recent` | Mais recentes | src/components/Projeto/ProjectSection.jsx |
| `projects.sort.forks` | Mais forks | src/components/Projeto/ProjectSection.jsx |
| `projects.sort.name` | Nome (A-Z) | src/components/Projeto/ProjectSection.jsx |
| `projects.filter.label` | Filtrar por linguagem | src/components/Projeto/ProjectSection.jsx |
| `projects.filter.all` | Todas as linguagens | src/components/Projeto/ProjectSection.jsx |
| `projects.showMore_one` | Mostrar mais ({{count}} restante) | src/components/Projeto/ProjectSection.jsx |
| `projects.showMore_other` | Mostrar mais ({{count}} restantes) | src/components/Projeto/ProjectSection.jsx |
| `projects.showLess` | Mostrar menos | src/components/Projeto/ProjectSection.jsx |
| `projects.empty` | Nenhum projeto encontrado | src/components/Projeto/ProjectSection.jsx |
| `projects.card.previewAlt` | Prévia do repositório {{name}} | src/components/Projeto/ProjectCard.jsx |
| `projects.card.noDescription` | Sem descrição disponível | src/components/Projeto/ProjectCard.jsx |
| `projects.card.viewOnGithub` | Ver no GitHub | src/components/Projeto/ProjectCard.jsx |
| `projects.card.stars` | Estrelas | src/components/Projeto/ProjectCard.jsx |
| `projects.card.forks` | Forks | src/components/Projeto/ProjectCard.jsx |

## Skills

| Chave | Texto | Arquivo |
| --- | --- | --- |
| `skills.title` | Habilidades | src/components/Skills/SkillSection.jsx |
| `skills.subtitle` | Tecnologias que domino e utilizo em projetos | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.react` | Componentes e hooks | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.typescript` | Type safety | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.javascript` | ES6+ | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.tailwindcss` | Estilização | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.html` | Semântico | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.css` | Animações | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.git` | Versionamento | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.generic` | Linguagem usada nos projetos | src/components/Skills/SkillSection.jsx |
| `skills.projectCount_one` | {{count}} projeto | src/components/Skills/SkillSection.jsx |
| `skills.projectCount_other` | {{count}} projetos | src/components/Skills/SkillSection.jsx |
| `skills.footnote` | Sempre aprendendo e evoluindo com as tecnologias mais modernas para criar experiências incríveis | src/components/Skills/SkillSection.jsx |

## Contato

| Chave | Texto | Arquivo |
| --- | --- | --- |
| `contact.title` | Vamos conversar? | src/components/Contatos.jsx |
| `contact.subtitle` | Estou aberto a oportunidades de estágio e vaga júnior, projetos e novas ideias. | src/components/Contatos.jsx |
| `contact.channels.email` | E-mail | src/components/Contatos.jsx |
| `contact.channels.linkedin` | LinkedIn | src/components/Contatos.jsx |
| `contact.channels.linkedinValue` | Ver meu perfil | src/components/Contatos.jsx |
| `contact.channels.github` | GitHub | src/components/Contatos.jsx |
| `contact.form.fields.from_name.label` | Nome | src/components/Contatos.jsx |
| `contact.form.fields.from_name.placeholder` | Seu nome | src/components/Contatos.jsx |
| `contact.form.fields.from_email.label` | E-mail | src/components/Contatos.jsx |
| `contact.form.fields.from_email.placeholder` | voce@exemplo.com | src/components/Contatos.jsx |
| `contact.form.fields.subject.label` | Assunto | src/components/Contatos.jsx |
| `contact.form.fields.subject.placeholder` | Assunto da mensagem | src/components/Contatos.jsx |
| `contact.form.fields.message.label` | Mensagem | src/components/Contatos.jsx |
| `contact.form.fields.message.placeholder` | Escreva sua mensagem | src/components/Contatos.jsx |
| `contact.form.submit` | Enviar mensagem | src/components/Contatos.jsx |
| `contact.form.sending` | Enviando... | src/components/Contatos.jsx |
| `contact.validation.required` | Preencha o campo {{field}}. | src/components/Contatos.jsx |
| `contact.validation.maxLength` | {{field}} pode ter no máximo {{max}} caracteres. | src/components/Contatos.jsx |
| `contact.validation.invalidEmail` | Informe um e-mail válido. | src/components/Contatos.jsx |
| `contact.validation.messageRequired` | Escreva uma mensagem. | src/components/Contatos.jsx |
| `contact.validation.messageMaxLength` | A mensagem pode ter no máximo {{max}} caracteres. | src/components/Contatos.jsx |
| `contact.toast.success` | Mensagem enviada! Responderei em breve. | src/components/Contatos.jsx |
| `contact.toast.cooldown` | Aguarde {{seconds}}s para enviar outra mensagem. | src/components/Contatos.jsx |
| `contact.toast.unavailable` | Envio indisponível no momento. Use o e-mail ao lado. | src/components/Contatos.jsx |
| `contact.toast.captcha` | Marque a caixa "Não sou um robô" antes de enviar. | src/components/Contatos.jsx |
| `contact.toast.error` | Não foi possível enviar. Tente novamente ou use o e-mail ao lado. | src/components/Contatos.jsx |

## Footer

| Chave | Texto | Arquivo |
| --- | --- | --- |
| `footer.rights` | Todos os direitos reservados. | src/components/Footer.jsx |
