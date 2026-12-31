const tabs = Array.from(document.querySelectorAll('[role=tab]'))
const panel = document.querySelector('#screen')
const demo = panel.querySelector('img')
function show(tab) {
  tabs.forEach(item=>{
    item.setAttribute('aria-selected', String(item===tab))
    item.tabIndex=item===tab ? 0:-1
  })
  panel.setAttribute('aria-labelledby',tab.id)
  demo.alt=tab.dataset.alt
  demo.src=tab.dataset.image
  demo.parentElement.classList.toggle('compact',tab.id==='tab-new'||tab.id==='tab-settings')
  panel.querySelector('figcaption').textContent=tab.dataset.info
}
tabs.forEach((tab,i)=>{
  tab.onclick=()=>show(tab)
  tab.onkeydown=e=>{
    const n=({ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1})[e.key]
    if(n===undefined)return
    e.preventDefault()
    const next=tabs[(n+tabs.length)%tabs.length]
    next.focus()
    show(next)
  }
})
const viewer=document.querySelector('dialog')
const large=viewer.querySelector('img')
function enlarge(){
  large.src=demo.src
  large.alt=demo.alt
  large.classList.remove('full')
  viewer.showModal()
}
viewer.onclick=event=>{if(event.target!==large)viewer.close();else large.classList.toggle('full')}
demo.parentElement.onclick=enlarge
document.querySelector('.expand').onclick=enlarge
