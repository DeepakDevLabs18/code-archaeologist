import assert from 'node:assert/strict'
import fs from 'node:fs'
function load(name){
 const source=fs.readFileSync(new URL('./tool.js',import.meta.url),'utf8')
 return Function(source+';return tool')()
}
async function sample(name){
 const t=load(name)
 return t.run(t.sample,[],[])
}
const code=await sample('code-archaeologist')
assert.equal(code.localCalls.length,2)
assert.deepEqual(code.possibleEntryPoints,['checkout'])
console.log('code-archaeologist tests passed')
