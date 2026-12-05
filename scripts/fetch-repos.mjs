// Baixa os repositórios do GitHub no build e grava public/repos.json.
// Assim o site não chama a API no navegador (limite de 60 req/h sem token).
// Opcional: defina GITHUB_TOKEN no ambiente para ter limite de 5000 req/h.
import { writeFile, access } from 'node:fs/promises'

const USERNAME = 'thaylanbf1'
const OUTPUT = new URL('../public/repos.json', import.meta.url)

const pick = (repo) => ({
  id: repo.id,
  name: repo.name,
  description: repo.description,
  html_url: repo.html_url,
  language: repo.language,
  topics: repo.topics ?? [],
  stargazers_count: repo.stargazers_count,
  forks_count: repo.forks_count,
  pushed_at: repo.pushed_at,
  owner: { login: repo.owner.login, avatar_url: repo.owner.avatar_url },
})

const exists = async (file) => {
  try {
    await access(file)
    return true
  } catch {
    return false
  }
}

try {
  const headers = { Accept: 'application/vnd.github+json' }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

  const url = `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`
  const response = await fetch(url, { headers })
  if (!response.ok) throw new Error(`GitHub respondeu ${response.status} ${response.statusText}`)

  const repos = (await response.json()).filter((repo) => !repo.fork && !repo.archived).map(pick)
  await writeFile(OUTPUT, JSON.stringify({ generatedAt: new Date().toISOString(), repos }, null, 2) + '\n')
  console.log(`repos.json atualizado: ${repos.length} repositórios`)
} catch (err) {
  if (await exists(OUTPUT)) {
    console.warn(`Aviso: não foi possível atualizar repos.json (${err.message}). Mantendo o arquivo atual.`)
  } else {
    console.error(`Erro: não foi possível gerar repos.json (${err.message}).`)
    process.exit(1)
  }
}
