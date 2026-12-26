// Downloads the libraries into the app so it works offline. Run once.
import fs from "node:fs";
let html=fs.readFileSync("www/index.html","utf8");
fs.mkdirSync("www/lib",{recursive:true});
const c="https://cdnjs.cloudflare.com/ajax/libs/";
for(const p of ["chess.js/0.10.3/chess.min.js","three.js/r128/three.min.js","stockfish.js/10.0.2/stockfish.js"]){
  const name=p.split("/").pop(), r=await fetch(c+p);
  if(!r.ok)throw new Error("Download failed: "+p);
  fs.writeFileSync("www/lib/"+name,await r.text());
  html=html.replace('src="'+c+p+'"','src="lib/'+name+'"');
}
html=html.replace(/engine=new Worker\(URL.*\);/,'engine=new Worker("lib/stockfish.js");');
fs.writeFileSync("www/index.html",html);
