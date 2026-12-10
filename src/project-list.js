export const FEATURED_COUNT = 4;
export const FILTERS = ['all', 'backend', 'fullstack', 'freelance'];

// A lista já vem ordenada por relevância; recolhida, mostra só os destaques.
export function visibleProjects(projects, { expanded = false, filter = 'all' } = {}) {
  if (!expanded) return projects.slice(0, FEATURED_COUNT);
  return projects.filter((project) => filter === 'all' || project.category === filter);
}

export function monthLabel(year, month, language) {
  return new Intl.DateTimeFormat(language === 'pt' ? 'pt-BR' : 'en', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}
