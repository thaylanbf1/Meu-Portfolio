import { Loader } from "lucide-react"
import ProjectCard from "./ProjectCard"
import { useState, useMemo } from "react"
import useGithubRepos from "../../hooks/useGithubRepos"
import Reveal from "../ui/Reveal"
import { useTranslation } from 'react-i18next'

const PAGE_SIZE = 6

const SORT_OPTIONS = {
  stars: { labelKey: "projects.sort.stars", compare: (a, b) => b.stargazers_count - a.stargazers_count },
  recent: { labelKey: "projects.sort.recent", compare: (a, b) => new Date(b.pushed_at) - new Date(a.pushed_at) },
  forks: { labelKey: "projects.sort.forks", compare: (a, b) => b.forks_count - a.forks_count },
  name: { labelKey: "projects.sort.name", compare: (a, b) => a.name.localeCompare(b.name) },
}

const selectClass =
  "bg-violet/20 border border-purple/50 text-white rounded-full px-4 py-2 text-sm font-medium focus:outline-none focus:border-purple"

const primaryButton =
  "px-6 py-2.5 rounded-full text-sm font-semibold bg-linear-to-r from-violet to-blue hover:scale-105 transition-transform"

const secondaryButton =
  "px-6 py-2.5 rounded-full text-sm font-semibold bg-violet/20 border border-purple/50 hover:border-purple transition-colors"

const ProjectSection = ({username = 'thaylanbf1'}) => {
  const { t } = useTranslation()
  const { repos, loading, error, retry } = useGithubRepos(username)
  const [sortBy, setSortBy] = useState("stars")
  const [language, setLanguage] = useState("all")
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  // Filtro e ordenação em memória: não geram novas requisições à API
  const languages = useMemo(
    () => [...new Set(repos.map((repo) => repo.language).filter(Boolean))].sort(),
    [repos]
  )

  const filtered = useMemo(() => {
    const list = language === "all" ? repos : repos.filter((repo) => repo.language === language)
    return [...list].sort(SORT_OPTIONS[sortBy].compare)
  }, [repos, sortBy, language])

  const projects = filtered.slice(0, visibleCount)

  const handleSortChange = (event) => {
    setSortBy(event.target.value)
    setVisibleCount(PAGE_SIZE)
  }

  const handleLanguageChange = (event) => {
    setLanguage(event.target.value)
    setVisibleCount(PAGE_SIZE)
  }

  return (
    <section id="projetos" className="min-h-screen py-24 px-6 md:px-16 relative z-10">
      <div className="max-w-7xl mx-auto w-full">
        {/* Título */}
        <Reveal className="mb-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-3 bg-linear-to-r from-violet to-blue bg-clip-text text-transparent w-fit">
            {t('projects.title')}
          </h2>
          <p className="text-lg text-white/70">{t('projects.subtitle')}</p>
        </Reveal>

        {/* Estado de carregamento */}
        {loading && (
          <div className="flex justify-center items-center min-h-96">
            <div className="text-center">
              <Loader className="w-12 h-12 text-purple animate-spin mx-auto mb-4" />
              <p className="text-white/70 text-lg">{t('projects.loading')}</p>
            </div>
          </div>
        )}

        {/* Estado de erro */}
        {!loading && error && (
          <div className="flex justify-center py-16">
            <div className="max-w-xl w-full rounded-2xl bg-violet/10 border border-purple/30 p-8 text-center">
              <h3 className="text-xl md:text-2xl font-semibold mb-3">{t('projects.error.title')}</h3>
              <p className="text-white/70 mb-6">
                {t('projects.error.description')}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button onClick={retry} className={primaryButton}>{t('projects.error.retry')}</button>
                <a
                  href={`https://github.com/${username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={secondaryButton}
                >
                  {t('projects.error.openGithub')}
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Grid de projetos */}
        {!loading && !error && (
          <>
            {repos.length > 0 && (
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-white/70 text-sm">
                  {t('projects.showing', { shown: projects.length, count: filtered.length })}
                </p>
                <div className="flex flex-wrap gap-3">
                  <select value={sortBy} onChange={handleSortChange} className={selectClass} aria-label={t('projects.sort.label')}>
                    {Object.entries(SORT_OPTIONS).map(([value, { labelKey }]) => (
                      <option key={value} value={value} className="bg-purple-dark">{t(labelKey)}</option>
                    ))}
                  </select>
                  <select value={language} onChange={handleLanguageChange} className={selectClass} aria-label={t('projects.filter.label')}>
                    <option value="all" className="bg-purple-dark">{t('projects.filter.all')}</option>
                    {languages.map((lang) => (
                      <option key={lang} value={lang} className="bg-purple-dark">{lang}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {projects.length > 0 ? (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                  {projects.map((project, index) => (
                    <Reveal key={project.id} delay={(index % 3) * 100} className="h-full">
                      <ProjectCard project={project} />
                    </Reveal>
                  ))}
                </div>
                {(visibleCount < filtered.length || visibleCount > PAGE_SIZE) && (
                  <div className="flex flex-wrap justify-center gap-4">
                    {visibleCount < filtered.length && (
                      <button
                        onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                        className={primaryButton}
                      >
                        {t('projects.showMore', { count: filtered.length - visibleCount })}
                      </button>
                    )}
                    {visibleCount > PAGE_SIZE && (
                      <button
                        onClick={() => setVisibleCount(PAGE_SIZE)}
                        className={secondaryButton}
                      >
                        {t('projects.showLess')}
                      </button>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-white/70 text-lg">
                  {t('projects.empty')}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default ProjectSection
