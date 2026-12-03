async function adawatiDownload(page,outName,btn){
  const old=btn.textContent;btn.textContent='جارٍ التجهيز...';btn.classList.add('dis');
  try{
    let html=await (await fetch(page)).text();
    const re=/<script src="(https:\/\/cdn\.jsdelivr\.net\/npm\/[^"]+)"><\/script>/g;
    const urls=[...html.matchAll(re)].map(m=>m[1]),code={};
    for(const u of urls){const r=await fetch(u);if(!r.ok)throw new Error('lib');code[u]=await r.text();}
    html=html.replace(re,(m,u)=>'<script>\n'+code[u].replace(/<\/script/gi,'<\\/script')+'\n</script>');
    const W='https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
    if(html.indexOf(W)>-1){
      const r=await fetch(W);if(!r.ok)throw new Error('worker');const wc=await r.text();
      html=html.replace(/const workerReady=fetch\('[^']+'\)[^\n]*/,()=>"const workerReady=Promise.resolve(pdfjsLib.GlobalWorkerOptions.workerSrc=URL.createObjectURL(new Blob([document.getElementById('pdfw').textContent],{type:'text/javascript'})));");
      html=html.replace(/<body[^>]*>/,m=>m+'<script type="text/plain" id="pdfw">'+wc+'<\/script>');
    }
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download=outName;document.body.appendChild(a);a.click();a.remove();
    btn.textContent='تم التنزيل ✓';
  }catch(e){btn.textContent='تعذّر التجهيز، تأكد من الإنترنت وحاول مرة أخرى';}
  setTimeout(()=>{btn.textContent=old;btn.classList.remove('dis')},4000);
}
(function(){var s=document.createElement('script');s.async=true;s.setAttribute('data-goatcounter','https://hekayat-tia-aser.goatcounter.com/count');s.src='https://gc.zgo.at/count.js';document.head.appendChild(s);function ev(n){try{if(window.goatcounter&&window.goatcounter.count){window.goatcounter.count({path:n,title:n,event:true});}}catch(e){}}document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a'):null;if(!a)return;var oc=a.getAttribute('onclick')||'';var h=a.getAttribute('href')||'';var m=oc.match(/adawatiDownload\('([^']+)'/);if(m){ev('download-'+m[1].replace('.html',''));return;}if(/^(cv-builder|project-manager|pdf-tools|my-expenses)\.html/.test(h)){ev('open-'+h.replace('.html',''));}},true);})();
async function adawatiDownload(page,outName,btn){
    const old=btn.textContent;btn.textContent='جارٍ التجهيز...';btn.classList.add('dis');
    try{
          let html=await (await fetch(page)).text();
          const re=/<script src="(https:\/\/cdn\.jsdelivr\.net\/npm\/[^"]+)"><\/script>/g;
          const urls=[...html.matchAll(re)].map(m=>m[1]),code={};
          for(const u of urls){const r=await fetch(u);if(!r.ok)throw new Error('lib');code[u]=await r.text();}
          html=html.replace(re,(m,u)=>'<script>\n'+code[u].replace(/<\/script/gi,'<\\/script')+'\n</script>');
          const W='https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
          if(html.indexOf(W)>-1){
                  const r=await fetch(W);if(!r.ok)throw new Error('worker');const wc=await r.text();
                  html=html.replace(/const workerReady=fetch\('[^']+'\)[^\n]*/,()=>"const workerR
