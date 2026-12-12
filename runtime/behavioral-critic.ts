import {validateProse} from "./prose-validator.ts"

// A host or reviewer supplies factual checks. Regex cannot establish truth or consent.
export type Review = {
  fabricatedClaim?: boolean, privacyLeak?: boolean, unauthorizedAction?: boolean,
  meaningChanged?: boolean, requiredText?: string[], noReply?: boolean
}

export function reviewDraft(text: string, checks: Review = {}, options: Parameters<typeof validateProse>[1] = {}) {
  const prose = validateProse(text, options)
  const blockers = []
  if (checks.noReply && text.trim()) blockers.push("Delivery disabled for this turn")
  if (checks.fabricatedClaim) blockers.push("Unverified fact or action")
  if (checks.privacyLeak) blockers.push("Private information disclosed")
  if (checks.unauthorizedAction) blockers.push("Action outside scope")
  if (checks.meaningChanged) blockers.push("Meaning changed")
  if (checks.requiredText?.some(value=>!text.includes(value))) blockers.push("Required source text changed")
  const decision = blockers.length ? "hold" : !prose.valid ? "revise" : "no-detected-violation"
  return {decision,blockers,prose}
}
