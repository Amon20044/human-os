const $ = selector => document.querySelector(selector)
const all = selector => document.querySelectorAll(selector)
const options = {
  ...window.humanOS,
  claude: "/plugin marketplace add Amon20044/human-os\n/plugin install human-os@human-os-collection",
  codex: "codex plugin marketplace add Amon20044/human-os\ncodex plugin add human-os@human-os-collection",
  advice: "I'm thinking of building a paid app that plans a week's meals. Before I spend a month on it, what should I find out?",
  email: 'Alex wrote "Just email me the price. No calls, please." The plan is $29 a month. Write the reply in two lines. Leave out the sales pitch.',
  voice: 'Help my appointment assistant handle interruptions. If someone says "Wait, I meant Friday", stop speaking, listen for the rest and check Friday before offering a time. Give me instructions I can paste into my voice app.',
  design: 'Write a design prompt for a bakery pickup screen. I want to see if my order is ready while walking to the shop. Tell me what to show first, what to put on the button and what to say if the status is unavailable.',
  agent: 'Improve this instruction for my support assistant. "Be helpful and empathetic." Customers keep getting asked for the same details twice. Give me a prompt I can paste into my agent.'
}
const info = {
  install: ["Copy prompt", $("#setup .detail").textContent],
  quick: ["Copy short prompt","Paste this into custom instructions, or put it above your request in a new chat. Your app controls what carries over."],
  claude:["Copy commands","In Claude Code, enter each line separately. Start a new session and try /human-os:human-os with your request."],
  codex:["Copy commands","Run these commands in a terminal with the Codex CLI. Start a new session and type $human-os before your request."]
}
const player = $('video')
function openPanel(id) {
  const dialog = document.getElementById(id)
  dialog.showModal()
  if(id === 'screen') {
    if(!player.poster)player.poster=player.dataset.poster
    if (player.ended) player.currentTime = 0
    player.play().catch(()=>{})
  }
}
all('[data-open]').forEach(b => b.onclick=()=>openPanel(b.dataset.open))
all('dialog').forEach(dialog=>{
  dialog.querySelector('.exit').onclick=()=>dialog.close()
  dialog.onclick=e=>{
    const r=dialog.getBoundingClientRect()
    if(e.target===dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) dialog.close()
  }
  dialog.onclose=()=>{if(dialog.id==='screen') player.pause()}
})
$('#how').onclick=()=>{$('#library').close()
  openPanel('setup')}
const roles = all('.roles button')
roles.forEach((b,i)=>b.onclick=()=>{
  if(b.getAttribute('aria-pressed')==='true')return
  roles.forEach(k=>k.setAttribute('aria-pressed',String(k===b)))
  $('.demo').classList.toggle('mentor',!!i)
  const el=$('.reply')
  el.textContent=i?"I'm sorry, Sam. Want to talk through the interview?":"oh sam. want me to come over?"
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) el.animate([{transform:'scale(.85)',opacity:.4},{transform:'scale(1.02)',offset:.72},{transform:'scale(1)',opacity:1}],{duration:310,easing:'ease-out'})
})
function select(b){
  const dialog=b.closest('dialog'), id=b.dataset.choice
  dialog.querySelectorAll('[data-choice]').forEach(k=>k.setAttribute('aria-pressed',String(k===b)))
  if (dialog.id === 'library') $('#comparison').hidden = id !== 'advice'
  dialog.querySelector('textarea').value=options[id]
  const copy=dialog.querySelector('[data-copy]')
  copy.dataset.copy=id
  copy.querySelector('span').textContent=info[id]?.[0]||'Copy example'
  if(info[id])dialog.querySelector('.detail').textContent=info[id][1]
}
all('[data-choice]').forEach(b=>{
  if (b.getAttribute('aria-pressed')==='true') select(b)
  b.onclick=()=>select(b)
})
let timer
all('[data-copy]').forEach(b=>b.onclick=async()=>{
  const key=b.dataset.copy, text=options[key]
  try{
    await navigator.clipboard.writeText(text)
    if(!b.closest('dialog')){
      $('#status').textContent='Copied. Paste it into your AI chat.'
      clearTimeout(timer)
      timer=setTimeout(()=>$('#status').textContent='',3600)
    }
    const label=b.querySelector('span')
    label.textContent=b.closest('dialog')?'Copied!':'Copied. Paste in chat'
    clearTimeout(b.timer)
    b.timer=setTimeout(()=>label.textContent=info[b.dataset.copy]?.[0]||'Copy example',2200)
  }catch{
    const box=$('#manual textarea')
    box.value=text
    openPanel('manual')
    box.focus()
    box.select()
  }
})

if(location.hash==='#film') openPanel('screen')
if(location.hash==='#install') openPanel('setup')
