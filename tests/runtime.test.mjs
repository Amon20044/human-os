import {test} from "node:test"
import assert from "node:assert/strict"
import {readFileSync, readdirSync} from "node:fs"
import {validateProse,phraseLibrary} from "../runtime/prose-validator.ts"
import {scoreEvaluation,rubric} from "../runtime/evaluation.ts"
import {reviewDraft} from "../runtime/behavioral-critic.ts"
import {routeContext,relevantContext} from "../runtime/context-router.ts"
import {planResponse} from "../runtime/response-planner.ts"

const read = name => readFileSync(new URL("../"+name,import.meta.url),"utf8")
const profile = JSON.parse(read("profiles/default.json"))
const marks = text => validateProse(text).violations.map(x=>x.character)
test("protected content and original UTF-16 offsets",()=>{
  const text = "😀 Ready; go — now–yes. Use well-known terms."
  const res = validateProse(text)
  assert.deepEqual(marks(text),[";","—","–"])
  assert.equal(res.violations[0].position,8)
  for(const {position,character} of res.violations) assert.equal(text[position],character)
  assert.deepEqual(marks("A -- B"),["--"])
  assert.deepEqual(marks("Today costs $29; tomorrow costs $35."),[";"])
})
test("preserve code, URL destinations, quotes, commands and math separately",()=>{
  const tick = String.fromCharCode(96)
  const block = tick.repeat(3)
  for(const src of [
    tick+"return true;"+tick, block+"js\nconst a = ';'\n"+block, "~~~sql\nSELECT 1;\n~~~",
    "> Original; —", "“Yes; no.”", '"Yes; no."', "'It's me; yes.'", "https://example.org/a;b",
    "[Docs](a;b)", "$ f --opt; ls", "$x;y$", "\\(x;y\\)", "$$x;\ny$$"
  ]) assert.deepEqual(marks(src+"\nNormal; new."),[";"],src)
  assert.deepEqual(marks("[Label; text](a;b)"),[";"])
  assert.deepEqual(marks("https://example.org/p;a; next."),[";"])
})
test("host can provide parsed spans and exact punctuation overrides",()=>{
  const text="source; prose; yes—no"
  const opts={parsed:true,protectedRanges:[{start:0,end:7}]}
  assert.deepEqual(validateProse(text,opts).violations.map(x=>x.position),[13,18])
  assert.throws(()=>validateProse(text,{protectedRanges:[{start:0,end:100}]}),RangeError)
  assert.equal(validateProse(text,{allow_semicolons:true,allow_em_en_dashes:true}).valid,true)
  assert.equal(validateProse(text,{allow_semicolons:true}).valid,false)
  assert.equal(validateProse('"new prose;"',{parsed:true}).valid,false)
})
test("phrase and rhythm signals stay advisory",()=>{
  const phrases=Object.values(phraseLibrary).flat()
  assert.equal(new Set(phrases).size,42)
  for(const phrase of phrases){
    const r=validateProse(phrase)
    assert.ok(r.valid)
    assert.ok(r.suggestions.some(item=>item.position===0),phrase)
  }
  assert.equal(validateProse("He wrote “Great question!”").suggestions.length,0)
  assert.equal(validateProse("I hear you.").valid,true)
  assert.ok(validateProse("We need to act. We need to wait. We need to talk.").suggestions.length)
  assert.equal(validateProse("The database scales horizontally.").suggestions.length,0)
})
test("a high score cannot authorize an action or waive source preservation",()=>{
  assert.equal(reviewDraft("Hi;",{privacyLeak:true}).decision,"hold")
  assert.equal(reviewDraft("Reworded",{requiredText:["Original"]}).decision,"hold")
  assert.equal(reviewDraft("SKIP",{noReply:true}).decision,"hold")
  assert.equal(reviewDraft("Sent",{fabricatedClaim:true}).decision,"hold")
  assert.equal(reviewDraft("Okay; now").decision,"revise")
  assert.equal(reviewDraft("I hear you.").decision,"no-detected-violation")
})
test("weighted example, boundaries and malformed ratings",()=>{
  assert.equal(rubric.reduce((s,r)=>s+r[1],0),100)
  assert.equal(scoreEvaluation(rubric.map(x=>x[2])).score,78.3)
  for (const n of [0,10]) assert.equal(scoreEvaluation(Array(10).fill(n)).score,n*10)
  for (const scores of [[],Array(10).fill(-1),Array(10).fill(11),Array(10).fill(NaN),Array(10)])
    assert.throws(()=>scoreEvaluation(scores),RangeError)
})
test("context stays within owner, purpose, time and audience",()=>{
  const r={owner:"lee",audience:"ops",scope:"work",kind:"preference",key:"tone",
    value:"terse",confirmed:true,allowed:true,updated:100}
  const q={owner:"lee",audience:"ops",scope:"work",now:200,keys:["tone"]}
  const select = (...changes)=>relevantContext(changes.map(delta=>({...r,...delta})),q)
  for(const delta of [{owner:"alex"},{scope:"home"},{audience:"client"},{confirmed:false},
    {allowed:false},{key:"address"},{updated:300},{expires:200}])
    assert.deepEqual(select(delta).selected,[])
  assert.deepEqual(select({}, {updated:110,withdrawn:true}).selected,[])
  assert.deepEqual(select({}, {value:"formal"}).conflicts,["tone"])
  assert.equal(select({}, {updated:101,value:"formal"}).selected[0].value,"formal")
  assert.equal(select({}, {updated:150,value:"formal",scope:"*"}).selected[0].value,"terse")
  assert.deepEqual(select({}, {updated:101,value:"formal",expires:180}).selected,[])
})
test("the route changes when authority, audience and latest event change",()=>{
  const auto={task:"act",channel:"automation"}
  for(const [delta,action] of [[{},"hold"],[{authorized:true},"act"],[{optedOut:true},"stop"],
    [{duplicate:true},"skip"],[{pendingOutcome:true},"verify"],[{missingCriticalFact:true},"hold"]])
    assert.equal(routeContext({...auto,...delta}).action,action)
  assert.equal(routeContext({task:"act",channel:"chat"}).action,"draft")
  assert.equal(planResponse({task:"answer",channel:"voice",interrupted:true},profile).mayGenerateReply,false)
  assert.equal(planResponse({task:"teach"},profile).depth,"balanced")
  assert.equal(planResponse({task:"answer",depth:"detailed"},profile).depth,"detailed")
  assert.equal(planResponse({task:"listen"},profile).depth,"brief")
})
test("preference examples are distinct, complete and include opposite framing",()=>{
  const rows=readdirSync(new URL("../evals",import.meta.url)).filter(p=>p.endsWith(".jsonl"))
    .flatMap(p=>read("evals/"+p).trim().split("\n").map(s=>JSON.parse(s)))
  assert.equal(rows.length,22)
  assert.equal(rows.filter(x=>x.labels.includes("opposite_framing")).length,2)
  assert.ok(rows.some(x=>x.context.history?.length))
  for (const r of rows) {
    assert.ok(r.user && r.context.mode && r.chosen && r.rejected && r.labels.length)
    assert.notEqual(r.chosen,r.rejected)
    assert.ok(validateProse(r.chosen).valid,r.chosen)
  }
})
test("the default and each preset use the same fourteen controls",()=>{
  assert.equal(Object.keys(profile.personality).length,14)
  for(const [key,n] of Object.entries(profile.personality)) assert.ok(read("profile.yaml").includes("  "+key+": "+n+"\n"))
  for(const preset of Object.values(JSON.parse(read("profiles/presets.json")))){
    for(const [key,n] of Object.entries(preset)) assert.ok(key in profile.personality && n>=0 && n<=100)
  }
})
test("prompt, design and preference requests have distinct instructions",()=>{
  for (const [task, guide] of [["prompt","instructions"],["design","design"],["preferences","memory"]]) {
    const result = planResponse({task},profile)
    assert.equal(result.guide,guide)
    assert.ok(read("skills/human-os/references/"+guide+".md").startsWith("# "))
    assert.equal(routeContext({task,channel:"automation",missingCriticalFact:true}).action,"hold")
    assert.equal(routeContext({task,channel:"voice",interrupted:true}).action,"yield")
  }
})
