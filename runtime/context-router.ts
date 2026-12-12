// Hosts provide explicit task signals. Never infer a diagnosis or identity from a message.
export type Task = "answer" | "decide" | "teach" | "edit" | "listen" | "create" | "act" | "stop" | "prompt" | "design" | "preferences"
export type Situation = {
  task: Task
  channel?: "chat" | "voice" | "email" | "automation"
  expertise?: "beginner" | "intermediate" | "expert"
  depth?: "brief" | "balanced" | "detailed"
  consequential?: boolean
  urgent?: boolean
  missingCriticalFact?: boolean
  authorized?: boolean
  duplicate?: boolean
  superseded?: boolean
  pendingOutcome?: boolean
  optedOut?: boolean
  interrupted?: boolean
}

export function routeContext(x: Situation) {
  const auto = x.channel === "automation"
  if (x.task === "stop" || x.optedOut) return {action:"stop", guide:"signals"}
  if (x.channel === "voice" && x.interrupted) return {action:"yield", guide:"voice"}
  if (x.superseded || x.duplicate) return {action:"skip", guide:"context"}
  if (x.task === "act" && x.pendingOutcome) return {action:"verify", guide:"tools"}
  if (x.missingCriticalFact) return {action:auto ? "hold" : "clarify", guide:"situation"}
  if (x.task === "act" && x.authorized !== true) return {action:auto ? "hold" : "draft", guide:"agency"}
  const guide = {answer:null, decide:"judgment", teach:"learning", edit:"writing",
    listen:"conversation", create:"attention", act:"tools", prompt:"instructions", design:"design", preferences:"memory"}[x.task]
  return {action:x.task, guide:x.channel === "voice" ? "voice" : auto ? "situation" : guide}
}

export type ContextRecord = {
  kind: "working" | "episodic" | "semantic" | "procedural" | "relational" | "preference"
  owner: string
  scope: string
  audience: string
  key: string
  value: string
  updated: number
  allowed: boolean
  confirmed: boolean
  withdrawn?: boolean
  expires?: number
}

// Input is the caller's authorized snapshot. No storage, global state or remote lookup.
export function relevantContext(records: ContextRecord[], query: {
  owner: string, scope: string, audience: string, keys: string[], now: number
}) {
  const grouped = new Map<string, ContextRecord[]>()
  for (const r of records) {
    if (r.owner !== query.owner || r.audience !== query.audience ||
        (r.scope !== query.scope && r.scope !== "*") || !query.keys.includes(r.key) ||
        !Number.isFinite(r.updated) || r.updated > query.now) continue
    if (!grouped.has(r.key)) grouped.set(r.key, [])
    grouped.get(r.key)!.push(r)
  }
  const selected: ContextRecord[] = []
  const conflicts: string[] = []
  for (const [key, items] of grouped) {
    const cutoff = Math.max(-Infinity, ...items.filter(r => r.withdrawn || r.allowed !== true).map(r => r.updated))
    const usable = items.filter(r => r.confirmed && r.updated > cutoff)
    const scoped = usable.filter(r => r.scope === query.scope)
    const pool = scoped.length ? scoped : usable
    const latest = Math.max(-Infinity, ...pool.map(r => r.updated))
    const current = pool.filter(r => r.updated === latest)
    if (!current.length || current.some(r => r.expires !== undefined && !(r.expires > query.now))) continue
    if (current.some(r => r.value !== current[0].value)) conflicts.push(key)
    else selected.push({...current[0]})
  }
  return {selected, conflicts}
}
