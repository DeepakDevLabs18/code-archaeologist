const tool={
 sample:'// orders.js\nimport { charge } from "./billing"\nfunction checkout(order) {\n  validate(order)\n  return charge(order)\n}\nfunction validate(order) { if(!order) throw Error() }\n// billing.js\nexport function charge(order) { return gateway(order) }',
 run(text){
  const declarations=[],imports=[],calls=[]
  let current,depth=0
  const lines=text.replace(/\/\*[\s\S]*?\*\//g,s=>s.replace(/[^\n]/g,' ')).split('\n')
  lines.forEach((line,i)=>{
   const code=line.trim()
   if(!code||/^(\/\/|#)/.test(code))return
   if(/^(import |from |using |package )/.test(code))imports.push(code)
   const clean=line.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/.*|#.*/g,' ')
   const indent=clean.search(/\S/)
   if(current?.py&&indent>=0&&indent<=current.indent)current=null
   const found=clean.match(/^\s*(?:(?:export|default|public|private|static|protected|async|final|internal|override)\s+)*(?:(def|class|function)\s+|(?:const|var|let)\s+(?=\w+\s*=\s*(?:async\s*)?\()|(?!return\b|throw\b|new\b|await\b)[\w<>\[\].?]+\s+(?=\w+\s*\())(\w+)/)
   if(found){
    current={name:found[2],line:i+1,py:found[1]==='def'||clean.trim().endsWith(':'),indent,depth}
    declarations.push(current)
   }
   if(current){
    const body=found?clean.slice(found[0].length).replace(/^\s*\(/,' '):clean
    for(const call of body.matchAll(/\b(\w+)\s*\(/g)){
     if(!/^(if|while|for|switch|catch|with|return|function)$/.test(call[1]))calls.push([current.name,call[1],i+1])
    }
   }
   depth+=(clean.match(/{/g)||[]).length-(clean.match(/}/g)||[]).length
   if(current&&!current.py&&depth<=current.depth&&/[};]/.test(clean))current=null
  })
  const names=new Set(declarations.map(d=>d.name))
  const incoming=new Set(calls.map(x=>x[1]))
  return {lines:lines.length,imports:[...new Set(imports)],definitions:declarations.map(d=>d.name+' · L'+d.line),
   possibleEntryPoints:[...names].filter(n=>!incoming.has(n)),
   localCalls:calls.filter(c=>names.has(c[1])).map(([a,b,i])=>a+' → '+b+' · L'+i),
   unresolvedCalls:[...new Set(calls.map(c=>c[1]).filter(n=>!names.has(n)))]}
 }
}
