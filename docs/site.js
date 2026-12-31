// Highlight only whole tokens in the static examples. Copy the source exactly as written.
const token =
  /\/\/.*|"(?:[^"\\]|\\.)*"|@\w+|\b(?:import|private|public|struct|let|var|some|func|in|if|else|return|guard|switch|case|default|for)\b|\b(?:true|false|nil|\d+(?:\.\d+)?)\b|\b[A-Z]\w*/g
function highlightLuma(block) {
  const source = block.textContent
  block.replaceChildren()
  source.split('\n').forEach((text, i) => {
    const row = document.createElement('span')
    row.className = 'line'
    if (text.includes('count += 1')) row.classList.add('active')
    let start = 0
    for (const match of text.matchAll(token)) {
      const value = match[0]
      const node = document.createElement('span')
      node.className = value.startsWith('//')
        ? 'comment'
        : value[0] === '@'
          ? 'attribute'
          : /^[A-Z]/.test(value)
            ? 'type'
            : /^["\d]|^true$|^false$|^nil$/.test(value)
              ? 'literal'
              : 'keyword'
      node.textContent = value
      row.append(text.slice(start, match.index), node)
      start = match.index + value.length
    }
    row.append(text.slice(start))
    if (i) block.append('\n')
    block.append(row)
  })
}
document.querySelectorAll('pre .luma').forEach(highlightLuma)
for (const button of document.querySelectorAll('[data-copy]')) {
  const code = button.parentElement.parentElement.querySelector('pre code')
  const original = button.innerHTML
  const label = button.getAttribute('aria-label')
  let timer
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.textContent)
      button.innerHTML =
        '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5L20 6"/></svg>'
      button.setAttribute('aria-label', 'Copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(code)
      const selection = getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      button.setAttribute('aria-label', 'Code selected for copying')
    }
    clearTimeout(timer)
    timer = setTimeout(() => {
      button.innerHTML = original
      button.setAttribute('aria-label', label)
    }, 1600)
  }
}
const count = document.querySelector('#tally')
if (count) {
  const action = document.querySelector('.source .active')
  document.querySelector('.increment').onclick = () => {
    count.value = String(Number(count.value) + 1)
    action.classList.remove('pulse')
    requestAnimationFrame(() => action.classList.add('pulse'))
  }
}
const tabs = Array.from(document.querySelectorAll('.views [role=tab]'))
const panel = document.querySelector('#screen')
function display(tab) {
  for (const item of tabs) {
    item.setAttribute('aria-selected', String(item === tab))
    item.tabIndex = item === tab ? 0 : -1
  }
  panel.setAttribute('aria-labelledby', tab.id)
  const demo = panel.querySelector('#demo')
  demo.alt = tab.dataset.alt
  demo.src = tab.dataset.image
  panel.querySelector('figcaption > span').textContent = tab.dataset.info
  panel.querySelector('.guide').href = 'docs/#' + tab.dataset.link
  const link = panel.querySelector('.sample-download')
  link.hidden = !tab.dataset.sample
  if (tab.dataset.sample) {
    link.href = tab.dataset.sample
    link.querySelector('span').textContent = 'Download ' + tab.dataset.sample
  }
}
tabs.forEach((tab, i) => {
  tab.onclick = () => display(tab)
  tab.onkeydown = (e) => {
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]
    if (n === undefined) return
    e.preventDefault()
    const next = tabs[(n + tabs.length) % tabs.length]
    next.focus()
    display(next)
  }
})
const viewer = document.querySelector('#viewer')
const canvas = viewer.querySelector('.viewer-canvas')
const large = canvas.querySelector('img')
function enlarge(image) {
  large.src = image.src
  large.alt = image.alt
  large.classList.remove('full')
  viewer.querySelector('#viewer-title').textContent = image.alt
  viewer.showModal()
  canvas.scrollTo(0, 0)
}
for (const trigger of document.querySelectorAll('[data-enlarge]')) {
  trigger.onclick = () => enlarge(trigger.querySelector('img'))
}
if (panel) document.querySelector('.expand').onclick = () => enlarge(panel.querySelector('img'))
viewer.querySelector('.viewer-close').onclick = () => viewer.close()
canvas.onclick = (event) => {
  if (event.target !== large) return viewer.close()
  const area = large.getBoundingClientRect()
  const x = (event.clientX - area.left) / area.width
  const y = (event.clientY - area.top) / area.height
  if (large.classList.toggle('full')) {
    canvas.scrollLeft = x * large.clientWidth - canvas.clientWidth / 2
    canvas.scrollTop = y * large.clientHeight - canvas.clientHeight / 2
  } else canvas.scrollTo(0, 0)
}
