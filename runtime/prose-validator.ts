import type {Language} from "./response-planner.ts"

export const phraseLibrary = {
  "Introductions": ["Great question!", "Absolutely!", "Certainly!", "I'd be happy to help.",
    "That's a fascinating question.", "Let's dive in.", "Let's break it down.",
    "In today's fast-paced world.", "Here's where things get interesting."],
  "Artificial honesty": ["Honestly?", "Let me be brutally honest.", "Here's my honest take.",
    "The uncomfortable truth is...", "Let that sink in.", "Read that again.", "Here's the kicker."],
  "Flattery": ["You're absolutely right.", "You nailed it.", "That's a brilliant observation.",
    "You're thinking like a senior engineer.", "Most people don't realize this.",
    "You're already ahead of 99% of people."],
  "Filler and transitions": ["It's important to note that...", "It goes without saying...",
    "With that being said...", "At its core...", "When it comes to...",
    "In the grand scheme of things...", "As we navigate..."],
  "Forced emotional language": ["Your feelings are valid.", "I hear you.", "Give yourself grace.",
    "You are not broken.", "That takes courage.", "I'm proud of you.", "You're carrying a lot right now."],
  "Closings": ["I hope this helps!", "Let me know if you need anything else.",
    "Would you like me to elaborate?", "The choice is yours.",
    "Ultimately, it all comes down to...", "You've got this!"]
}

export type Range = {start: number, end: number}
type Options = Partial<Language> & {protectedRanges?: Range[], parsed?: boolean}

// Offsets are UTF-16 indices into the original string. No replacement or normalization.
export function sourceRanges(text: string, options: Options = {}) {
  const spans: Range[] = []
  function add(start: number, end: number) {
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 ||
        start >= end || end > text.length) throw new RangeError("Invalid source span")
    spans.push({start,end})
  }
  for (const {start,end} of options.protectedRanges ?? []) add(start,end)
  if (!options.parsed) {
    let fence: {start:number, marker:string} | undefined
    for (const match of text.matchAll(/^.*$/gm)) {
      const line = match[0]
      if (!line) continue
      const marker = line.match(/^ {0,3}(\x60{3,}|~{3,})/)?.[1]
      if (fence) {
        if (marker?.startsWith(fence.marker) && line.trim() === marker) {
          add(fence.start,match.index! + line.length)
          fence = undefined
        }
      } else if (marker) fence = {start:match.index!,marker}
      else if (/^(?: {0,3}>|\t| {4}| {0,3}\$ )/.test(line)) add(match.index!,match.index!+line.length)
    }
    if (fence) add(fence.start,text.length)
    const rules = [
      /(?<!\x60)(\x60+)(?!\x60)[^\n]*?\1(?!\x60)/gu,
      /\$\$[\s\S]*?\$\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/gu,
      /(?<![\\$])\$(?![\s$])[^$\n]*?(?<!\s)\$(?![\d$])/gu,
      /https?:\/\/[^\s<>"\x60]+|mailto:[^\s<>"]+|\]\((?:[^()\n]|\([^()\n]*\))*\)/giu,
      /"[^"\n]*"|“[^”\n]*”|«[^»\n]*»|‘[^’\n]*’|(?<![\p{L}\p{N}])'(?:[^'\n]|(?<=\p{L})'(?=\p{L}))*'(?![\p{L}\p{N}])/gu
    ]
    for (const rule of rules) {
      for (const m of text.matchAll(rule)) {
        let end = m.index! + m[0].length
        if (/^(?:https?:|mailto:)/i.test(m[0])) end -= m[0].match(/[.,;!?]+$/)?.[0].length ?? 0
        add(m.index!,end)
      }
    }
  }
  const merged: Range[] = []
  for (const span of spans.sort((a,b)=>a.start-b.start)) {
    const prior = merged.at(-1)
    if (prior && span.start <= prior.end) prior.end = Math.max(prior.end,span.end)
    else merged.push(span)
  }
  return merged
}

export function validateProse(text: string, options: Options = {}) {
  const ranges = sourceRanges(text,options)
  const violations: {character:string, position:number}[] = []
  const suggestions: {category:string, phrase:string, position:number}[] = []
  const words: {lead:string,position:number}[] = []
  let start = 0
  for (const span of [...ranges, {start:text.length,end:text.length}]) {
    const part = text.slice(start,span.start)
    for (const m of part.matchAll(/[\u2013\u2014\u003B]|(?<!\S)--(?!\S)/gu)) {
      if (m[0] === ";" ? options.allow_semicolons === true :
          m[0] !== "--" && options.allow_em_en_dashes === true) continue
      violations.push({character:m[0],position:start+m.index!})
    }
    const plain = part.replace(/[’‘]/g,"'")
    for (const [category,phrases] of Object.entries(phraseLibrary)) {
      for (const phrase of phrases) {
        const stem = phrase.replace(/[.!?]+$/,"").replace(/[.*+?^$()|[\]{}\\]/g,"\\$&")
        const pattern = new RegExp("\\b"+stem+"(?=$|[\\s.!?,:])","giu")
        for (const m of plain.matchAll(pattern)) {
          const position = start+m.index!
          suggestions.push({category,phrase:text.slice(position,position+m[0].length),position})
        }
      }
    }
    for (const m of part.matchAll(/[^.!?\n]+/gu)) {
      const tokens = m[0].trim().split(/\s+/u)
      if (tokens.length >= 4) words.push({lead:tokens.slice(0,3).join(" ").toLowerCase(),position:start+m.index!+m[0].search(/\S/u)})
    }
    if ((part.match(/\*\*[^*\n]+\*\*/g) ?? []).length >= 5)
      suggestions.push({category:"Frequent bold text",phrase:"Check emphasis",position:start+part.indexOf("**")})
    start = span.end
  }
  const seen = new Map<string,number>()
  for (const {lead,position} of words) {
    const count = (seen.get(lead) ?? 0)+1
    seen.set(lead,count)
    if (count === 3) suggestions.push({category:"Repeated opening",phrase:lead,position})
  }
  suggestions.sort((a,b)=>a.position-b.position)
  return {valid:!violations.length,violations,suggestions,protectedRanges:ranges}
}
