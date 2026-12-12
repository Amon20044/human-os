// Rebuild with Node 24, no package installation or remote requests.
import { readFileSync, writeFileSync, readdirSync } from "node:fs"
import { stripTypeScriptTypes } from "node:module"
import { fileURLToPath } from "node:url"
process.chdir(fileURLToPath(new URL(".", import.meta.url)))
const read = name => readFileSync(name, "utf8")
const pairs = readdirSync("../evals").filter(n=>n.endsWith(".jsonl")).sort().flatMap(file =>
  read("../evals/"+file).trim().split("\n").map((row,i)=>({id:file+":"+(i+1),...JSON.parse(row)})))
const data = {
  defaultProfile:JSON.parse(read("../profiles/default.json")),
  presets:JSON.parse(read("../profiles/presets.json")),
  constitution:read("../prompts/constitution.md"),
  pairs
}
const source = ["context-router","response-planner","prose-validator","evaluation"].map(file=>
  stripTypeScriptTypes(read("../runtime/"+file+".ts")).replace(/^import .*$/gm,"").replace(/^export /gm,"").replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,"\n\n").trim())
const bundle = ['"use strict"',"const {defaultProfile,presets,constitution,pairs} = "+JSON.stringify(data),
  ...source,read("app.js")].join("\n\n").replace(/<\/script/gi,"<\\/script")
const html = read("template.html.in").replaceAll("<!-- MARK -->",()=>read("../assets/mark.svg").trim())
  .replace("/* STYLES */",()=>read("styles.css")).replace("/* BUNDLE */",()=>bundle)
if (process.argv.includes("--check")) {
  if (read("human-os.html") !== html) throw Error("Rebuild the offline studio.")
} else writeFileSync("human-os.html",html)
