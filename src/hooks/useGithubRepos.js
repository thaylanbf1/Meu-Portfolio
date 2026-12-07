import { useState, useEffect, useCallback } from 'react'

// Os repositórios são gerados no build (scripts/fetch-repos.mjs) em public/repos.json.
// A promise fica no módulo para que todas as seções compartilhem uma única requisição.
let reposPromise = null

const loadRepos = () => {
  if (!reposPromise) {
    reposPromise = fetch(`${import.meta.env.BASE_URL}repos.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`Erro ${response.status}: ${response.statusText}`)
        return response.json()
      })
      .then((data) => data.repos ?? [])
      .catch((err) => {
        reposPromise = null // permite nova tentativa depois
        throw err
      })
  }
  return reposPromise
}

const useGithubRepos = () => {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true

    loadRepos()
      .then((data) => {
        if (!active) return
        setRepos(data)
        setError(null)
      })
      .catch((err) => {
        if (!active) return
        setRepos([])
        setError(err.message)
        console.error('Erro ao carregar repositórios:', err)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [attempt])

  // Refaz a requisição depois de um erro
  const retry = useCallback(() => {
    setLoading(true)
    setError(null)
    setAttempt((value) => value + 1)
  }, [])

  return { repos, loading, error, retry }
}

export default useGithubRepos
