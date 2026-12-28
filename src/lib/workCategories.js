// Keep the service ID on the project. Names and available categories follow the live catalogue.
export function groupWork(works, services, filter = '') {
  const names = new Map(services.map(service => [service.id, service.title]))
  names.set('other', 'Other projects')
  const counts = new Map()
  const projects = works.map(work => {
    const category = names.has(work.product) ? work.product : 'other'
    counts.set(category, (counts.get(category) || 0) + 1)
    return { work, category, label: names.get(category) }
  })
  const categories = [...counts].map(([id, count]) => ({ id, count, title: names.get(id) }))
  const active = counts.has(filter) ? filter : ''
  const visible = active ? projects.filter(item => item.category === active) : projects
  return { categories, active, visible }
}
