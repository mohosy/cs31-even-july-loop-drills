const ui=document.getElementById('ui'); const out=document.getElementById('out');
ui.innerHTML='<input id="n" type="number" value="5" min="1" max="15" /><button id="run">Run Loop</button>';
function run(){const n=Number(document.getElementById('n').value||1);let s=0, lines=[];for(let i=1;i<=n;i++){s+=i;lines.push(`i=${i}, sum=${s}`);}out.textContent=lines.join('\n');}
ui.onclick=e=>{if(e.target.id==='run')run()};run();
