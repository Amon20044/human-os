// Built with the same pure functions and example records used by the tests.
const el = id => document.getElementById(id)
function node(name, parent, value = "") {
  const n = document.createElement(name)
  n.textContent = value
  parent.appendChild(n)
  return n
}
const tools = {profile:"Personality",examples:"Examples",proof:"Wording",score:"Scorecard",compare:"Compare"}
function show(key) {
  el("toast").textContent=""
  for (const id of Object.keys(tools)) {
    el(id).hidden = id !== key
    if (id === key) el("open-"+id).setAttribute("aria-current","page")
    else el("open-"+id).removeAttribute("aria-current")
  }
}
for (const [id,title] of Object.entries(tools)) {
  const b = node("button",document.querySelector("nav"),title)
  b.id = "open-"+id
  b.setAttribute("aria-controls",id)
  b.onclick = () => { location.hash = id }
}
function route() {
  const id = location.hash.slice(1)
  show(Object.hasOwn(tools,id) ? id : "profile")
}
window.addEventListener("hashchange",()=>{route();window.scrollTo(0,0);updateMobile()})
route()
let timer
async function copy(value, label) {
  const text = typeof value === "string" ? value : JSON.stringify(value,null,2)
  try {
    await navigator.clipboard.writeText(text)
    clearTimeout(timer)
    el("toast").textContent = label + " copied"
    timer = setTimeout(()=>el("toast").textContent="",2600)
  } catch {
    el("manual").value = text
    el("fallback").showModal()
    el("manual").select()
  }
}

function slider(parent, title, max, start, update, note = "") {
  const label = node("label",parent)
  label.className="slider"
  const top = node("span",label)
  node("span",top,title)
  const value = node("output",top)
  value.setAttribute("aria-hidden","true")
  const input = node("input",label)
  input.type="range"
  input.max=max
  input.min=0
  input.setAttribute("aria-label",title)
  if (note) node("small",label,note)
  function set(x) {
    value.textContent = x+(max===10 ? "/10" : "")
    input.value=x
    input.style.setProperty("--pct",100*x/max+"%")
  }
  input.oninput=()=>{ set(+input.value); update(+input.value) }
  set(start)
  return set
}
const cfg=structuredClone(defaultProfile)
const names=["Warmth","Directness","Assertiveness","Humor","Curiosity","Formality","Empathy",
  "Independent judgment","Default verbosity","Proactive initiative","Creativity","Skepticism","Emotional intensity","Formatting intensity"]
const controls = {}
for (const [i,[key,n]] of Object.entries(cfg.personality).entries()) {
  controls[key]=slider(el("traits"),names[i],100,n,v=>{cfg.personality[key]=v;refreshProfile()})
}
const labels=["Em dashes and en dashes","Semicolons in prose","Casual emojis","Follow-up suggestions"]
const checks={}
Object.keys(cfg.language).forEach((key,i)=>{
  const label=node("label",el("options"))
  const input=node("input",label)
  input.type="checkbox"
  label.append(labels[i])
  input.onchange=()=>{cfg.language[key]=input.checked; checkDraft()}
  checks[key]=input
})
for (const name of Object.keys(presets)) node("option",el("preset"),name)
function refreshProfile(){
  const p=cfg.personality
  const tone=p.warmth>=75 ? "Warm" : p.warmth>=45 ? "Friendly" : "Reserved"
  const direct=p.directness>=70 ? "direct" : p.directness>=40 ? "measured" : "tactful"
  const length=p.verbosity>=70 ? "Explain your reasoning with useful detail." : p.verbosity>=40 ? "Give enough detail to act." : "Keep everyday replies short."
  const humor=p.humor>55 ? "Use humor when it fits." : p.humor<20 ? "Keep the focus on the task." : "Keep humor light."
  el("summary").textContent=tone+" and "+direct+". "+length+" "+humor
}
function resetProfile(){
  Object.assign(cfg.personality,defaultProfile.personality,presets[el("preset").value])
  Object.assign(cfg.language,defaultProfile.language)
  for (const [key,n] of Object.entries(cfg.personality)) controls[key](n)
  for (const key in checks) checks[key].checked=cfg.language[key]
  refreshProfile()
  checkDraft()
  updateMobile()
}
el("preset").onchange=resetProfile
el("reset").onclick=()=>{el("preset").selectedIndex=0;resetProfile()}
function personalized() {
  const traits=Object.values(cfg.personality).map((v,i)=>names[i]+" "+v).join(", ")
  const allowed=Object.keys(cfg.language).flatMap((k,i)=>cfg.language[k] ? [labels[i]] : [])
  const omit=Object.keys(cfg.language).flatMap((k,i)=>!cfg.language[k] ? [labels[i]] : [])
  return [constitution.trim(),"## My preferences",el("summary").textContent,
    "Use these as relative tendencies from 0 to 100. Adjust to the situation. Never use the numbers to weaken honesty or invent certainty.",
    traits+".",allowed.length ? "I explicitly allow these where useful. "+allowed.join(", ")+". Never extend a finished conversation." : "",
    omit.length ? "Unless I explicitly ask, leave these out of original replies. "+omit.join(", ")+". Keep exact source material intact." : ""].filter(Boolean).join("\n\n")
}
el("instructions").onclick=()=>copy(personalized(),"Instructions")
el("json").onclick=()=>copy(cfg,"Profile")

const samples={
  Casual:[
    ["Think of Redis as a quick place to keep an answer you've already found.","Next time someone asks, the app can grab that copy.","When the copy expires, the app checks the original again."],
    ["Your app checks Redis before it asks the database.","If the answer isn't there, it saves a copy of the database result for next time.","Give the copy an expiry so yesterday's answer doesn't hang around forever."],
    ["It's a cache-aside read.","On a miss, fetch the value and set a TTL.","If lots of callers miss the same key at once, coalesce their requests."]],
  Professional:[
    ["Redis can make repeat lookups faster.","The application keeps a temporary copy of frequently requested information.","The team decides how long people can safely see an older copy."],
    ["Redis can reduce repeat database reads.","The application checks Redis first, then stores missing results with an expiry.","Compare response times and database load before and after enabling the cache."],
    ["Use cache-aside for repeated reads where bounded staleness is acceptable.","Set a TTL per data class and invalidate on writes where freshness matters.","Monitor hit rate, tail latency and origin load when popular entries expire."]],
  Teaching:[
    ["Imagine a cafe keeps today's menu by the till.","The cashier checks that copy instead of asking the kitchen every time. Redis can hold a similar copy for an app.","If the menu changes, replace the old copy or let it expire."],
    ["A cache hit means Redis already has the requested value.","On a miss, the app reads the database and saves a temporary copy in Redis.","Trace two reads of the same key. The second read avoids the database if the first result is still cached."],
    ["For cache-aside, the application owns the miss path.","A TTL bounds the lifetime of each cached value, but a racing reader can repopulate stale data after invalidation.","Trace a read that starts before a write and finishes after invalidation. Compare versioned keys with a conditional update."]]
}
function adapt(){
  const mode=el("mode").value, exp=el("experience"), detail=el("depth")
  const plan=planResponse({task:mode==="Teaching"?"teach":"answer",depth:detail.value.toLowerCase(),expertise:exp.value.toLowerCase()},cfg)
  el("reply").textContent=samples[mode][exp.selectedIndex].slice(0,detail.selectedIndex+1).join(" ")
  const prompt="Use a "+mode.toLowerCase()+" tone for a reader at "+exp.value.toLowerCase()+" level. Give a "+plan.depth+" explanation. "+plan.directions.join(" ")
  el("why").textContent=prompt
  el("modeCopy").onclick=()=>copy(personalized()+"\n\nFor this task, follow these specific instructions.\n"+prompt,"Instructions")
}
for(const id of ["mode","experience","depth"]) el(id).onchange=adapt
adapt()

function checkDraft(){
  const draft=el("draft"), text=draft.value, list=el("findings")
  const result=validateProse(text,cfg.language)
  list.replaceChildren()
  el("counts").textContent=""
  if (!text.trim()) return node("p",list,"Paste a draft or load the example to see what the checker notices.")
  el("counts").textContent=result.violations.length+" strict / "+result.suggestions.length+" optional"
  if (!result.violations.length) node("p",list,"No punctuation violations found.")
  function highlight(message,position,length) {
    const b=node("button",list,message+" · line "+text.slice(0,position).split("\n").length)
    b.onclick=()=>{draft.focus();draft.setSelectionRange(position,position+length)}
  }
  for(const v of result.violations.slice(0,50)) highlight("Rephrase around "+v.character,v.position,v.character.length)
  if(result.suggestions.length) node("p",list,"Keep a phrase if it fits this situation. These suggestions do not affect the strict check.")
  for(const hint of result.suggestions.slice(0,50)) highlight(hint.category+" · "+hint.phrase,hint.position,hint.phrase.length)
  if(result.suggestions.length>50 || result.violations.length>50) node("p",list,"Showing the first 50 results of each kind.")
  node("p",list,"Protected spans skipped: "+result.protectedRanges.length+". No changes made.")
}
el("draft").oninput=checkDraft
el("sample").onclick=()=>{
  el("draft").value="Great question! The plan costs $29 a month; I'll send details by email.\n\nYou wrote \"No calls; email only.\"\n\nLet me know if you need anything else."
  checkDraft()
  updateMobile()
}
el("clear").onclick=()=>{el("draft").value="";checkDraft()}
el("draftcopy").onclick=()=>copy(el("draft").value,"Draft")
resetProfile()

const original=rubric.map(r=>r[2])
let scores=[...original]
function updateScore() {
  const {score}=scoreEvaluation(scores)
  el("total").textContent=score.toFixed(1)
  updateMobile()
  el("dial").style.setProperty("--pct",score+"%")
  el("scoreType").textContent=scores.every((v,i)=>v===original[i]) ? "Example ratings" : "Your ratings"
}
const grades=rubric.map(([name,weight,n,tip],i)=>slider(el("grades"),name+" ("+weight+"%)",10,n,v=>{scores[i]=v;updateScore()},tip))
function applyScores(values){scores=[...values];grades.forEach((f,i)=>f(scores[i]));updateScore()}
el("exampleReset").onclick=()=>applyScores(original)
el("zero").onclick=()=>applyScores(original.map(()=>0))
el("scorecopy").onclick=()=>copy(scoreEvaluation(scores),"Ratings")
updateScore()

let cursor=0
const votes=[]
const order=pairs.map(()=>Math.random()<.5?["chosen","rejected"]:["rejected","chosen"])
function compare(){
  const pair=pairs[cursor], vote=votes[cursor]
  el("caseNumber").textContent="Pair "+(cursor+1)+" of "+pairs.length+" / "+pair.context.mode
  el("question").textContent=pair.user
  el("history").textContent=(pair.context.history||[]).join("\n")
  el("choices").replaceChildren()
  for(const [i,key] of order[cursor].entries()){
    const button=node("button",el("choices"))
    node("b",button,"Reply "+(i?"B":"A"))
    button.append(pair[key])
    button.disabled=!!vote
    if (vote?.selection===key) button.className="selected"
    button.onclick=()=>choose(key)
  }
  el("tie").disabled=!!vote
  el("voteCopy").disabled=!votes.some(Boolean)
  el("feedback").textContent=vote ? "The example favors reply "+(order[cursor][0]==="chosen"?"A":"B")+". Focus: "+pair.labels.join(", ").replaceAll("_"," ")+". You rated "+votes.filter(Boolean).length+" of "+pairs.length+" pairs." : ""
  el("next").textContent=cursor===pairs.length-1?"First pair":"Next pair"
}
function choose(selection){
  votes[cursor]={id:pairs[cursor].id,order:order[cursor],selection}
  compare()
}
el("tie").onclick=()=>choose("tie")
el("next").onclick=()=>{cursor=(cursor+1)%pairs.length;compare()}
el("voteCopy").onclick=()=>copy(votes.filter(Boolean),"Ratings")
compare()

function updateMobile() {
  const dock=el("mobileAction")
  const rating=!el("score").hidden
  const target=rating ? el("scorecopy") : el("instructions")
  dock.hidden=innerWidth>820 || (!rating && el("profile").hidden) || target.getBoundingClientRect().bottom>0
  if (dock.hidden) return
  dock.firstElementChild.textContent=rating ? el("total").textContent+" / 100" : el("preset").value
  const button=dock.lastElementChild
  button.textContent=rating ? "Copy ratings" : "Copy instructions"
  button.onclick=()=>target.click()
}
window.addEventListener("scroll",updateMobile,{passive:true})
window.addEventListener("resize",updateMobile)
updateMobile()
