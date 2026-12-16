import { useState } from "react"
import { useTranslation } from 'react-i18next'
import { ExternalLink, Star, GitFork } from "lucide-react"

const formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
  return num
}

const chipClass = "px-3.5 py-1.5 text-xs font-semibold rounded-full bg-violet/20 border border-purple/50"

const ProjectCard = ({project}) => {
  const { t } = useTranslation()
  const [imageFailed, setImageFailed] = useState(false)
  const tags = [project.language, ...(project.topics ?? [])].filter(Boolean).slice(0, 4)
  const previewUrl = `https://opengraph.githubassets.com/1/${project.owner?.login}/${project.name}`

  return (
    <article className="flex flex-col h-full p-5 rounded-2xl bg-violet/10 border border-purple/30 hover:border-purple/60 hover:-translate-y-1 transition-all duration-300">
      {/* Captura de tela (preview do GitHub) */}
      <div className="aspect-video mb-5 rounded-xl overflow-hidden bg-violet/25 flex items-center justify-center">
        {imageFailed ? (
          <span className="text-sm text-white/70 px-4 text-center">{project.name}</span>
        ) : (
          <img
            src={previewUrl}
            alt={t('projects.card.previewAlt', { name: project.name })}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <h3 className="text-xl font-semibold mb-2 line-clamp-2">{project.name}</h3>

      <p className="text-white/70 line-clamp-2 mb-4 grow">
        {project.description || t('projects.card.noDescription')}
      </p>

      {tags.length > 0 && (
        <ul className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <li key={tag} className={chipClass}>{tag}</li>
          ))}
        </ul>
      )}

      <div className="flex items-center justify-between gap-4">
        <a
          href={project.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold bg-linear-to-r from-violet to-blue hover:scale-105 transition-transform"
        >
          {t('projects.card.viewOnGithub')}
          <ExternalLink className="w-4 h-4" />
        </a>

        <div className="flex gap-4 text-sm text-white/60">
          <span className="inline-flex items-center gap-1.5" title={t('projects.card.stars')}>
            <Star className="w-4 h-4" />
            {formatNumber(project.stargazers_count)}
          </span>
          <span className="inline-flex items-center gap-1.5" title={t('projects.card.forks')}>
            <GitFork className="w-4 h-4" />
            {formatNumber(project.forks_count)}
          </span>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
