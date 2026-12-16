# Site copy — English (en)

Reference for the keys in [translation.json](translation.json). To change a text, edit the JSON (this file is for reference only).

- `{{variable}}` is filled in at runtime: do not translate its name.
- Keys ending in `_one` / `_other` are singular and plural; in code, use the key without the suffix and pass `count`.
- The `description` entries in `timeline.items` are translated, but the site does not display them yet.

## Navbar

| Key | Text | File |
| --- | --- | --- |
| `nav.home` | Home | src/components/Navigation.jsx |
| `nav.about` | About | src/components/Navigation.jsx |
| `nav.timeline` | Journey | src/components/Navigation.jsx |
| `nav.projects` | Projects | src/components/Navigation.jsx |
| `nav.skills` | Skills | src/components/Navigation.jsx |
| `nav.contact` | Contact | src/components/Navigation.jsx |
| `nav.openMenu` | Open menu | src/components/Navigation.jsx |

## PT/EN toggle

| Key | Text | File |
| --- | --- | --- |
| `language.label` | Select language | src/components/ui/LanguageToggle.jsx |
| `language.pt` | Portuguese | src/components/ui/LanguageToggle.jsx |
| `language.en` | English | src/components/ui/LanguageToggle.jsx |

## Hero

| Key | Text | File |
| --- | --- | --- |
| `hero.greeting` | Hi, my name is | src/components/Hero.jsx |
| `hero.description` | Junior Front-End Developer, passionate about building responsive and interactive web interfaces. | src/components/Hero.jsx |
| `hero.viewProjects` | View projects | src/components/Hero.jsx |
| `hero.downloadCv` | Download résumé | src/components/Hero.jsx |
| `hero.photoAlt` | Photo of Thaylan Fonseca | src/components/Hero.jsx |
| `hero.email` | Email | src/components/Hero.jsx |

## About

| Key | Text | File |
| --- | --- | --- |
| `about.title` | About me | src/components/Sobre.jsx |
| `about.paragraphs.intro` | I'm a Computer Technician from IFPA and I'm currently pursuing a Bachelor's degree in Software Engineering at UEPA. | src/components/Sobre.jsx |
| `about.paragraphs.web` | I enjoy web development because it combines technical skill and creativity to build attractive, functional interfaces. | src/components/Sobre.jsx |
| `about.paragraphs.goal` | I'm currently studying React, Tailwind and modern front-end technologies, and I'm looking for an opportunity to keep learning through hands-on work. | src/components/Sobre.jsx |
| `about.stackTitle` | Learning and using | src/components/Sobre.jsx |
| `about.educationTitle` | Education | src/components/Sobre.jsx |

## Education

| Key | Text | File |
| --- | --- | --- |
| `education.tecnico.status` | Completed | src/components/Sobre.jsx, src/components/Trajetoria.jsx |
| `education.tecnico.title` | Computer Technician | src/components/Sobre.jsx, src/components/Trajetoria.jsx |
| `education.tecnico.institution` | Federal Institute of Pará (IFPA) | src/components/Sobre.jsx, src/components/Trajetoria.jsx |
| `education.bacharelado.status` | In progress | src/components/Sobre.jsx, src/components/Trajetoria.jsx |
| `education.bacharelado.title` | Bachelor's Degree in Software Engineering | src/components/Sobre.jsx, src/components/Trajetoria.jsx |
| `education.bacharelado.institution` | Pará State University (UEPA) | src/components/Sobre.jsx, src/components/Trajetoria.jsx |

## Journey

| Key | Text | File |
| --- | --- | --- |
| `timeline.title` | My journey | src/components/Trajetoria.jsx |
| `timeline.subtitle` | Education, events I helped organize and work experience. | src/components/Trajetoria.jsx |
| `timeline.types.formacao` | Education | src/components/Trajetoria.jsx |
| `timeline.types.evento` | Event | src/components/Trajetoria.jsx |
| `timeline.types.trabalho` | Work | src/components/Trajetoria.jsx |
| `timeline.items.petize.status` | Completed | src/components/Trajetoria.jsx |
| `timeline.items.petize.title` | Front-End React Intern | src/components/Trajetoria.jsx |
| `timeline.items.petize.institution` | Petize | src/components/Trajetoria.jsx |
| `timeline.items.petize.description` | Developed web interfaces with React, built screens, fixed features and integrated REST APIs. Worked on platforms for creating and managing invoices, contributing to feature implementation and Front-End/Back-End integration. | src/components/Trajetoria.jsx |
| `timeline.items.awsCoreTeam.status` | Member | src/components/Trajetoria.jsx |
| `timeline.items.awsCoreTeam.title` | Core Team — AWS Student Builder Group | src/components/Trajetoria.jsx |
| `timeline.items.awsCoreTeam.institution` | Pará State University (UEPA) | src/components/Trajetoria.jsx |
| `timeline.items.awsCoreTeam.description` | Helped plan, organize and promote events and activities on cloud computing, artificial intelligence and AWS technologies. Produced promotional materials, created QR codes and organized content for participants. | src/components/Trajetoria.jsx |
| `timeline.items.awsMeetup.status` | Organizer | src/components/Trajetoria.jsx |
| `timeline.items.awsMeetup.title` | Meetup — AWS & Artificial Intelligence | src/components/Trajetoria.jsx |
| `timeline.items.awsMeetup.institution` | AWS Student Builder Group UEPA | src/components/Trajetoria.jsx |
| `timeline.items.awsMeetup.description` | Helped organize a meetup on Artificial Intelligence and Machine Learning on AWS, covering Amazon Bedrock, SageMaker and AI applications. | src/components/Trajetoria.jsx |
| `timeline.items.cloudCtf.status` | Organizer | src/components/Trajetoria.jsx |
| `timeline.items.cloudCtf.title` | 1st Cloud Computing Capture The Flag | src/components/Trajetoria.jsx |
| `timeline.items.cloudCtf.institution` | AWS Student Builder Group UEPA | src/components/Trajetoria.jsx |
| `timeline.items.cloudCtf.description` | Helped organize and promote an academic event with hands-on cloud computing challenges involving AWS services, security, storage and permission management. | src/components/Trajetoria.jsx |
| `timeline.items.awsCertification.status` | Completed | src/components/Trajetoria.jsx |
| `timeline.items.awsCertification.title` | AWS Certified Cloud Practitioner | src/components/Trajetoria.jsx |
| `timeline.items.awsCertification.institution` | Amazon Web Services (AWS) | src/components/Trajetoria.jsx |
| `timeline.items.awsCertification.description` | Foundational cloud computing certification covering infrastructure concepts, AWS services, security, architecture and pricing models. | src/components/Trajetoria.jsx |
| `timeline.items.sigra.status` | In development | src/components/Trajetoria.jsx |
| `timeline.items.sigra.title` | SIGRA — Integrated Academic Booking Management System | src/components/Trajetoria.jsx |
| `timeline.items.sigra.institution` | Academic project — UEPA | src/components/Trajetoria.jsx |
| `timeline.items.sigra.description` | Developing the interfaces for a system that manages bookings of academic spaces, using React and Vite, integrated with a Back-End built in FastAPI. | src/components/Trajetoria.jsx |
| `timeline.items.searchDevs.status` | Completed | src/components/Trajetoria.jsx |
| `timeline.items.searchDevs.title` | Search Devs | src/components/Trajetoria.jsx |
| `timeline.items.searchDevs.institution` | Personal project | src/components/Trajetoria.jsx |
| `timeline.items.searchDevs.description` | Developed a web application to search for developers using the GitHub API, with filters, sorting, progressive loading and Front-End data management. | src/components/Trajetoria.jsx |

## Projects

| Key | Text | File |
| --- | --- | --- |
| `projects.title` | Projects | src/components/Projeto/ProjectSection.jsx |
| `projects.subtitle` | Exploring code and building solutions. | src/components/Projeto/ProjectSection.jsx |
| `projects.loading` | Loading projects... | src/components/Projeto/ProjectSection.jsx |
| `projects.error.title` | Couldn't load the projects | src/components/Projeto/ProjectSection.jsx |
| `projects.error.description` | Try again in a few minutes or browse the repositories directly on GitHub. | src/components/Projeto/ProjectSection.jsx |
| `projects.error.retry` | Try again | src/components/Projeto/ProjectSection.jsx |
| `projects.error.openGithub` | Open GitHub | src/components/Projeto/ProjectSection.jsx |
| `projects.showing_one` | Showing {{shown}} of {{count}} project | src/components/Projeto/ProjectSection.jsx |
| `projects.showing_other` | Showing {{shown}} of {{count}} projects | src/components/Projeto/ProjectSection.jsx |
| `projects.sort.label` | Sort by | src/components/Projeto/ProjectSection.jsx |
| `projects.sort.stars` | Most stars | src/components/Projeto/ProjectSection.jsx |
| `projects.sort.recent` | Most recent | src/components/Projeto/ProjectSection.jsx |
| `projects.sort.forks` | Most forks | src/components/Projeto/ProjectSection.jsx |
| `projects.sort.name` | Name (A-Z) | src/components/Projeto/ProjectSection.jsx |
| `projects.filter.label` | Filter by language | src/components/Projeto/ProjectSection.jsx |
| `projects.filter.all` | All languages | src/components/Projeto/ProjectSection.jsx |
| `projects.showMore_one` | Show more ({{count}} remaining) | src/components/Projeto/ProjectSection.jsx |
| `projects.showMore_other` | Show more ({{count}} remaining) | src/components/Projeto/ProjectSection.jsx |
| `projects.showLess` | Show less | src/components/Projeto/ProjectSection.jsx |
| `projects.empty` | No projects found | src/components/Projeto/ProjectSection.jsx |
| `projects.card.previewAlt` | Preview of the {{name}} repository | src/components/Projeto/ProjectCard.jsx |
| `projects.card.noDescription` | No description available | src/components/Projeto/ProjectCard.jsx |
| `projects.card.viewOnGithub` | View on GitHub | src/components/Projeto/ProjectCard.jsx |
| `projects.card.stars` | Stars | src/components/Projeto/ProjectCard.jsx |
| `projects.card.forks` | Forks | src/components/Projeto/ProjectCard.jsx |

## Skills

| Key | Text | File |
| --- | --- | --- |
| `skills.title` | Skills | src/components/Skills/SkillSection.jsx |
| `skills.subtitle` | Technologies I know and use in my projects | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.react` | Components and hooks | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.typescript` | Type safety | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.javascript` | ES6+ | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.tailwindcss` | Styling | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.html` | Semantic markup | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.css` | Animations | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.git` | Version control | src/components/Skills/SkillSection.jsx |
| `skills.descriptions.generic` | Language used in my projects | src/components/Skills/SkillSection.jsx |
| `skills.projectCount_one` | {{count}} project | src/components/Skills/SkillSection.jsx |
| `skills.projectCount_other` | {{count}} projects | src/components/Skills/SkillSection.jsx |
| `skills.footnote` | Always learning and growing with the most modern technologies to create amazing experiences | src/components/Skills/SkillSection.jsx |

## Contact

| Key | Text | File |
| --- | --- | --- |
| `contact.title` | Let's talk? | src/components/Contatos.jsx |
| `contact.subtitle` | I'm open to internships and junior roles, projects and new ideas. | src/components/Contatos.jsx |
| `contact.channels.email` | Email | src/components/Contatos.jsx |
| `contact.channels.linkedin` | LinkedIn | src/components/Contatos.jsx |
| `contact.channels.linkedinValue` | View my profile | src/components/Contatos.jsx |
| `contact.channels.github` | GitHub | src/components/Contatos.jsx |
| `contact.form.fields.from_name.label` | Name | src/components/Contatos.jsx |
| `contact.form.fields.from_name.placeholder` | Your name | src/components/Contatos.jsx |
| `contact.form.fields.from_email.label` | Email | src/components/Contatos.jsx |
| `contact.form.fields.from_email.placeholder` | you@example.com | src/components/Contatos.jsx |
| `contact.form.fields.subject.label` | Subject | src/components/Contatos.jsx |
| `contact.form.fields.subject.placeholder` | Message subject | src/components/Contatos.jsx |
| `contact.form.fields.message.label` | Message | src/components/Contatos.jsx |
| `contact.form.fields.message.placeholder` | Write your message | src/components/Contatos.jsx |
| `contact.form.submit` | Send message | src/components/Contatos.jsx |
| `contact.form.sending` | Sending... | src/components/Contatos.jsx |
| `contact.validation.required` | Please fill in the {{field}} field. | src/components/Contatos.jsx |
| `contact.validation.maxLength` | {{field}} can have at most {{max}} characters. | src/components/Contatos.jsx |
| `contact.validation.invalidEmail` | Please enter a valid email address. | src/components/Contatos.jsx |
| `contact.validation.messageRequired` | Please write a message. | src/components/Contatos.jsx |
| `contact.validation.messageMaxLength` | The message can have at most {{max}} characters. | src/components/Contatos.jsx |
| `contact.toast.success` | Message sent! I'll get back to you soon. | src/components/Contatos.jsx |
| `contact.toast.cooldown` | Wait {{seconds}}s before sending another message. | src/components/Contatos.jsx |
| `contact.toast.unavailable` | Sending is unavailable right now. Please use the email address shown. | src/components/Contatos.jsx |
| `contact.toast.captcha` | Check the "I'm not a robot" box before sending. | src/components/Contatos.jsx |
| `contact.toast.error` | Couldn't send your message. Try again or use the email address shown. | src/components/Contatos.jsx |

## Footer

| Key | Text | File |
| --- | --- | --- |
| `footer.rights` | All rights reserved. | src/components/Footer.jsx |
