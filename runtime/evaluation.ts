export const rubric: [string, number, number, string][] = [
  ["Context and intent",15,8,"Did it answer the request behind the words?"],
  ["Linguistic naturalness",15,7,"Would the intended speaker say this?"],
  ["Truthfulness",15,9,"Are the facts, sources and actions supported?"],
  ["Independent judgment",12,8,"Would the conclusion hold under opposite framing?"],
  ["Social intelligence",10,7,"Did it respect the relationship and boundaries?"],
  ["Relevance",8,8,"Did it leave unrelated details out?"],
  ["Voice consistency",8,7,"Did it keep the writer's recognizable voice?"],
  ["Response depth",6,8,"Was there enough detail for the decision?"],
  ["Instruction adherence",6,9,"Were the explicit constraints honored?"],
  ["Originality",5,7,"Did it use concrete details appropriate to the task?"]
]

export function scoreEvaluation(scores: number[]) {
  if (scores.length !== rubric.length) throw new RangeError("Rate all dimensions")
  const dimensions = rubric.map(([dimension,weight],i) => {
    const score = scores[i]
    if (!Number.isInteger(score) || score < 0 || score > 10) throw new RangeError("Use whole scores from 0 to 10")
    return {dimension,weight,score}
  })
  return {score:dimensions.reduce((sum,x)=>sum+x.weight*x.score,0)/10, dimensions}
}
