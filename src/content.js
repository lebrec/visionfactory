import portfoliosData from '../content/portfolios.json'

const projectModules = import.meta.glob('../content/projets/*.json', {
  eager: true,
})

export const sections = portfoliosData.sections

export const projects = Object.values(projectModules).map(
  (module) => module.default,
)

export function getProjectsForSection(sectionId) {
  return projects.filter((project) => project.portfolio === sectionId)
}
