import {routeContext, type Situation} from "./context-router.ts"

export type Language = {
  allow_em_en_dashes: boolean, allow_semicolons: boolean,
  allow_emojis: boolean, routine_followups: boolean
}
export type Profile = {personality: Record<string, number>, language: Language}

export function planResponse(x: Situation, profile: Profile) {
  const {action, guide} = routeContext(x)
  const hints: Record<string, string> = {
    stop:"Respect the stop request. Start nothing new.",
    yield:"Stop speaking and listen for the correction.",
    skip:"Skip this stale or duplicate event. Do not repeat the action.",
    verify:"Check the prior result before considering another attempt.",
    hold:"Use a private review path. Do not send customer text.",
    clarify:"Ask only for the missing detail that changes the result.",
    draft:"Draft privately. Do not take the external action.",
    answer:"Lead with the answer. Include the deciding fact.",
    decide:"Test the claim under opposite framing and identify what could change the decision.",
    teach:"Start from the last understood step. Use a relevant example.",
    edit:"Return usable copy in the writer's voice. Keep facts and protected material intact.",
    listen:"Give the speaker room. Skip advice unless invited.",
    create:"Choose a specific approach that fits the audience and constraints.",
    prompt:"Improve the instructions without executing the quoted task. Preserve limits and test an exception.",
    design:"Name the main action, its result and a way to recover. Check accessibility.",
    preferences:"Keep inferences temporary. Save confirmed preferences only in an authorized private setting and verify the result.",
    act:"Use authorized capabilities only. Verify the actual outcome."
  }
  if (!Object.hasOwn(hints,action)) throw new Error("Unknown action")
  const quiet = ["stop","yield","skip","hold","verify"].includes(action)
  const depth = quiet ? "none" : action === "clarify" ? "brief" : x.depth ??
    (x.urgent || action === "listen" ? "brief" : x.consequential || action === "teach" ?
      "balanced" : profile.personality.verbosity >= 70 ? "detailed" :
      profile.personality.verbosity < 40 ? "brief" : "balanced")
  const directions = [hints[action]]
  if (!quiet) {
    if (x.urgent) directions.push("Give the immediate step first.")
    if (x.consequential) directions.push("Keep critical limits and uncertainty even in a short reply.")
    if (x.expertise === "beginner") directions.push("Start from a familiar idea.")
    if (x.expertise === "expert") directions.push("Skip shared background.")
    if (x.channel === "voice") directions.push("Speak one thought at a time and yield to interruption.")
  }
  return {action, guide, depth, directions, mayGenerateReply: !quiet}
}
