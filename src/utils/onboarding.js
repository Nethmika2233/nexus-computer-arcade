const VISITED_KEY = 'nexus-visited-v1'

export function hasVisitedBefore() {
  return localStorage.getItem(VISITED_KEY) === 'true'
}

export function markVisited() {
  localStorage.setItem(VISITED_KEY, 'true')
}
