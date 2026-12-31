const articles = [...document.querySelectorAll('#reader article')]
const contents = document.querySelector('#contents')
const topicLinks = [...contents.querySelectorAll('a[href^="#"]')]
const toc = document.querySelector('.toc')
const browse = document.querySelector('.mobile-nav button')
const finder = document.querySelector('#search-docs')
const query = finder.querySelector('input')
const results = finder.querySelector('.results')
const lookup = document.querySelector('.lookup')
let current = articles[0]
let headings = []
let previousSection

function menu(open) {
  browse.setAttribute('aria-expanded', String(open))
  contents.classList.toggle('open', open)
}
browse.onclick = () => menu(!contents.classList.contains('open'))
document.addEventListener('pointerdown', (e) => {
  if (!contents.contains(e.target) && !browse.contains(e.target)) menu(false)
})

function outline() {
  const line = headings.filter((el) => el.getBoundingClientRect().top < 156).at(-1) || headings[0]
  if (line === previousSection) return
  for (const link of toc.querySelectorAll('a')) {
    if (link.hash === '#' + line?.id) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
  previousSection = line
}
function route() {
  if (location.hash === '#reader') return document.querySelector('#reader').focus()
  const element = document.getElementById(location.hash.slice(1))
  const next = element?.closest('article') || articles[0]
  menu(false)
  for (const article of articles) article.hidden = article !== next
  current = next
  document.title = next.querySelector('h1').textContent + ' · Vanta docs'
  for (const link of topicLinks) {
    if (link.hash === '#' + next.id) {
      link.setAttribute('aria-current', 'page')
      const r = link.getBoundingClientRect()
      const panel = contents.getBoundingClientRect()
      if (r.top < panel.top || r.bottom > panel.bottom)
        contents.scrollTop += r.top - panel.top - panel.height / 3
    } else link.removeAttribute('aria-current')
  }
  headings = [...next.querySelectorAll('h2')]
  const title = document.createElement('strong')
  title.textContent = 'On this page'
  toc.replaceChildren(title)
  for (const heading of headings) {
    const link = document.createElement('a')
    link.href = '#' + heading.id
    link.textContent = heading.textContent
    toc.append(link)
  }
  if (location.hash) next.focus({ preventScroll: true })
  if (element?.tagName === 'H2') element.scrollIntoView({ block: 'start' })
  else window.scrollTo(0, 0)
  previousSection = undefined
  outline()
}
window.addEventListener('hashchange', route)
window.addEventListener('scroll', outline, { passive: true })
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]')
  if (link && link.hash === location.hash) {
    e.preventDefault()
    route()
  }
})
route()

// Build a local index from the same text that's available without JavaScript.
const topics = articles.flatMap((article) => {
  const page = article.dataset.title
  const title = article.querySelector('h1').textContent
  const entries = [{ page, title, id: article.id, body: article.querySelector('.lead').textContent }]
  for (const heading of article.querySelectorAll('h2')) {
    let node = heading.nextElementSibling
    const parts = []
    while (node && !node.matches('h2,nav')) {
      parts.push(node.innerText || node.textContent)
      node = node.nextElementSibling
    }
    entries.push({
      page,
      title: heading.textContent,
      id: heading.id,
      body: parts.join(' ').replace(/\s+/g, ' '),
    })
  }
  return entries
})
let matches = []
let activeResult = 0
function highlight(index) {
  if (!matches.length) return
  activeResult = (index + matches.length) % matches.length
  matches.forEach((item, i) => item.classList.toggle('chosen', i === activeResult))
  matches[activeResult].scrollIntoView({ block: 'nearest' })
}
function search() {
  const term = query.value.toLowerCase().trim()
  const words = term.split(/\s+/)
  results.replaceChildren()
  const ranked = topics
    .map((item) => {
      const heading = item.title.toLowerCase()
      const label = item.page.toLowerCase()
      const body = item.body.toLowerCase()
      const text = [heading, label, body].join(' ')
      if (!term) return { item, score: articles.some((a) => a.id === item.id) ? 1 : 0 }
      if (!words.every((word) => text.includes(word))) return { item, score: 0 }
      const score =
        (heading.includes(term) ? 60 : 0) +
        (label === term ? 30 : 0) +
        (body.includes(term) ? 12 : 0) +
        words.filter((w) => heading.includes(w)).length * 6 +
        1
      return { item, score }
    })
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
    .slice(0, 14)
  matches = ranked.map(({ item }) => {
    const entry = document.createElement('a')
    entry.href = '#' + item.id
    const title = document.createElement('strong')
    title.textContent = item.title
    const excerpt = document.createElement('span')
    const offset = Math.max(0, item.body.toLowerCase().indexOf(words[0]) - 38)
    excerpt.textContent = item.page + ' · ' + (offset ? '…' : '') + item.body.slice(offset, offset + 140)
    entry.append(title, excerpt)
    entry.onclick = () => finder.close()
    results.append(entry)
    return entry
  })
  if (!matches.length) {
    const empty = document.createElement('p')
    empty.textContent = 'No matches. Try “binding”, “breakpoint” or “signing”.'
    results.append(empty)
  }
  highlight(0)
}
function openSearch() {
  menu(false)
  finder.showModal()
  query.value = ''
  query.focus()
  search()
}
lookup.onclick = openSearch
finder.querySelector('button').onclick = () => finder.close()
finder.addEventListener('click', (e) => {
  const r = finder.getBoundingClientRect()
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) finder.close()
})
query.oninput = search
query.onkeydown = (e) => {
  if (e.isComposing) return
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    highlight(activeResult + (e.key === 'ArrowDown' ? 1 : -1))
  }
  if (e.key === 'Enter' && matches.length) {
    e.preventDefault()
    matches[activeResult].click()
  }
}
document.addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]')) return
  if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || e.key === '/') {
    e.preventDefault()
    openSearch()
  }
  if (e.key === 'Escape' && contents.classList.contains('open')) {
    menu(false)
    browse.focus()
  }
})
