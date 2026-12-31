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
  if (element?.matches('h2,[data-symbol]')) element.scrollIntoView({ block: 'start' })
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
  for (const row of article.querySelectorAll('[data-symbol]')) {
    entries.push({
      page,
      title: row.dataset.symbol,
      id: row.id,
      body: [...row.cells]
        .map((cell) => cell.textContent.trim())
        .join(' — ')
        .replace(/\s+/g, ' '),
      symbol: true,
    })
  }
  for (const heading of article.querySelectorAll('h2')) {
    let node = heading.nextElementSibling
    const parts = []
    while (node && !node.matches('h2,nav')) {
      if (!node.matches('.symbol-index')) parts.push(node.textContent.trim())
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
  const words = term
    .replace(/[(){}:$,]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  results.replaceChildren()
  const ranked = topics
    .map((item) => {
      const heading = item.title.toLowerCase()
      const label = item.page.toLowerCase()
      const body = item.body.toLowerCase()
      const text = [heading, label, body].join(' ')
      if (!term) return { item, score: articles.some((a) => a.id === item.id) ? 1 : 0 }
      if (!words.every((word) => text.includes(word))) return { item, score: 0 }
      const exact = item.symbol && words[0]?.replace(/^\./, '') === heading.replace(/^\./, '')
      const score =
        (exact ? 180 : 0) +
        (item.symbol && heading.includes(words[0]) ? 28 : 0) +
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
  if (
    ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') ||
    (e.key === '/' && !e.target.closest('input,select,textarea'))
  ) {
    e.preventDefault()
    openSearch()
  }
  if (e.key === 'Escape' && contents.classList.contains('open')) {
    menu(false)
    browse.focus()
  }
})

function setupPlayground() {
  const lab = document.querySelector('#lab')
  const example = document.querySelector('#style-lab .listing code')
  const sample = lab.querySelector('#try-button')
  const tally = lab.querySelector('#tap-count')
  const contrast = lab.querySelector('#contrast')
  const warning = lab.querySelector('.fit-warning')
  const generate = ({ label, ink, fill, size, weight, width, height, radius }) => `import LumaUI

struct ContentView: View {
  @State private var taps = 0

  var body: some View {
    VStack(spacing: 18) {
      Text("Taps: \\(taps)")
        .font(.headline)
        .foregroundColor(.white)
      Button(${JSON.stringify(label)}) { taps += 1 }
        .font(.system(size: ${size}, weight: .${weight}))
        .frame(width: ${width}, height: ${height})
        .foregroundColor(Color(hex: "${ink}"))
        .background(Color(hex: "${fill}"))
        .cornerRadius(${radius})
    }
    .screenBackground(Color(hex: "#101114"))
    .preferredColorScheme(.dark)
  }
}`
  const brightness = (hex) => {
    const [r, g, b] = hex
      .slice(1)
      .match(/../g)
      .map((pair) => {
        const v = parseInt(pair, 16) / 255
        return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
      })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  let taps = 0
  function refresh() {
    const spec = Object.fromEntries(new FormData(lab))
    spec.label = spec.label.trim() || 'Add one'
    for (const key of ['fill', 'ink']) spec[key] = spec[key].toUpperCase()
    for (const input of lab.querySelectorAll('input[type=color],input[type=range]')) {
      if (input.nextElementSibling !== document.activeElement)
        input.nextElementSibling.value = spec[input.name]
    }
    const { ink, fill, weight, size, width, height, radius } = spec
    sample.textContent = spec.label
    sample.style.color = ink
    sample.style.backgroundColor = fill
    sample.style.fontWeight = { regular: 400, medium: 500, semibold: 600, bold: 700 }[weight]
    sample.style.fontSize = size + 'px'
    sample.style.width = width + 'px'
    sample.style.height = height + 'px'
    sample.style.borderRadius = radius + 'px'
    const a = brightness(fill),
      b = brightness(ink)
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
    contrast.value = 'Contrast ' + ratio.toFixed(2) + ':1'
    const notes = []
    if ([...lab.querySelectorAll('.mix input[type=text]')].some((h) => !h.value || !h.validity.valid))
      notes.push('Enter six hex digits, such as #C4FA56. The last valid color stays in use.')
    if (ratio < 4.5)
      notes.push('Try a lighter label or darker fill, or reverse the pair, to increase contrast.')
    if (sample.scrollWidth > sample.clientWidth)
      notes.push('The label may clip. Shorten it, increase the width or reduce the font size.')
    warning.textContent = notes.join(' ')
    warning.hidden = !notes.length
    example.textContent = generate(spec)
    highlightLuma(example)
  }
  lab.hidden = false
  sample.onclick = () => {
    tally.value = 'Taps: ' + ++taps
  }
  for (const hex of lab.querySelectorAll('.mix input[type=text]')) {
    const picker = hex.previousElementSibling
    hex.oninput = () => {
      if (hex.value && hex.validity.valid) picker.value = '#' + hex.value.replace('#', '')
    }
    hex.onblur = () => {
      hex.value = picker.value.toUpperCase()
      refresh()
    }
    hex.onfocus = () => hex.select()
  }
  lab.oninput = refresh
  lab.onsubmit = (e) => e.preventDefault()
  lab.onreset = () => {
    taps = 0
    tally.value = 'Taps: 0'
    requestAnimationFrame(refresh)
  }
  new ResizeObserver(() => {
    if (lab.clientWidth) refresh()
  }).observe(lab.querySelector('.swatch'))
  refresh()
}
setupPlayground()
