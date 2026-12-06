(() => {
  const $=s=>document.querySelector(s);
  const $$=s=>[...document.querySelectorAll(s)];
  let profiles=CBProfiles.load(), toastTimer;
  const titles={home:"Overview",games:"Game profiles",diagnostics:"Diagnostics",optimize:"Optimizations",settings:"Settings"};
  function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2400);}
  function navigate(page){if(!titles[page])return;$$(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${page}`));$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("#page-title").textContent=titles[page];location.hash=page;}
  function gameCard(g){const card=document.createElement("article");card.className="game-card";const icon=document.createElement("div");icon.className="game-icon";icon.textContent=g.icon||"◇";const info=document.createElement("div");info.style.minWidth="0";const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.textContent=g.url?g.url:g.notes||g.kind;info.append(h,p);card.append(icon,info);if(g.url){const a=document.createElement("button");a.className="mini-button";a.textContent="Open";a.addEventListener("click",()=>window.open(g.url,"_blank","noopener,noreferrer"));card.append(a);}return card;}
  function renderGames(){$("#home-games").replaceChildren(...profiles.slice(0,4).map(gameCard));$("#games-list").replaceChildren(...profiles.map(gameCard));const select=$("#launch-game");select.replaceChildren();profiles.filter(p=>p.url).forEach(p=>{const o=document.createElement("option");o.value=p.id;o.textContent=p.name;select.append(o);});$("#launch-selected").disabled=!select.options.length;}
  function renderSnapshot(){const ua=navigator.userAgent;$("#browser-value").textContent=/Chrome\/([\d.]+)/.test(ua)?`Chrome ${RegExp.$1.split(".")[0]}`:"Browser";$("#browser-detail").textContent=navigator.platform||"Platform hidden";$("#screen-value").textContent=`${screen.width} × ${screen.height}`;const gl=CBDiagnostics.webglInfo();$("#webgl-value").textContent=gl.value;$("#webgl-detail").textContent=gl.detail;}
  async function runDiagnostics(){const button=$("#run-diagnostics");button.disabled=true;button.textContent="Checking…";const rows=await CBDiagnostics.run();const list=$("#diagnostic-results");list.replaceChildren();rows.forEach(([label,value])=>{const row=document.createElement("div");row.className="diagnostic-item";const strong=document.createElement("strong");strong.textContent=label;const span=document.createElement("span");span.textContent=value;row.append(strong,span);list.append(row);});$("#diagnostic-time").textContent=`Last checked ${new Date().toLocaleString()}`;button.disabled=false;button.textContent="Run checks";}
  function applyTheme(value){const actual=value==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):value;document.documentElement.dataset.theme=actual;localStorage.setItem("chromeboost.theme",value);$("#theme-select").value=value;}
  function init(){
    $$(".nav-link").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
    $$("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
    const hash=location.hash.slice(1);navigate(titles[hash]?hash:"home");
    renderGames();renderSnapshot();
    $("#connection-label").textContent="App ready";
    if("serviceWorker" in navigator && location.protocol!=="file:")navigator.serviceWorker.register("./sw.js").catch(()=>{});
    $("#run-diagnostics").addEventListener("click",runDiagnostics);
    $("#add-game-form").addEventListener("submit",e=>{e.preventDefault();const name=$("#game-name").value.trim(),url=$("#game-url").value.trim();try{const parsed=new URL(url);if(!["http:","https:"].includes(parsed.protocol))throw 0;profiles.push({id:`custom-${Date.now()}`,name,kind:"Custom browser game",url:parsed.href,icon:"＋",notes:"Custom browser game"});CBProfiles.save(profiles);renderGames();e.target.reset();toast("Game profile saved.");}catch{toast("Enter a valid http or https URL.");}});
    $("#launch-selected").addEventListener("click",()=>{const p=profiles.find(x=>x.id===$("#launch-game").value);if(p?.url)window.open(p.url,"_blank","noopener,noreferrer");});
    $("#tab-check").addEventListener("click",()=>{$("#tab-result").textContent="A regular webpage cannot inspect your other tabs. Install the optional Chrome extension to enable tab review.";});
    $("#low-resource").addEventListener("change",e=>{document.body.classList.toggle("reduce-motion",e.target.checked);localStorage.setItem("chromeboost.lowResource",String(e.target.checked));toast(e.target.checked?"Lightweight mode enabled.":"Lightweight mode disabled.");});
    $("#motion-toggle").addEventListener("change",e=>{document.body.classList.toggle("reduce-motion",e.target.checked);localStorage.setItem("chromeboost.reduceMotion",String(e.target.checked));});
    $("#theme-select").addEventListener("change",e=>applyTheme(e.target.value));
    $("#theme-toggle").addEventListener("click",()=>applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));
    const theme=localStorage.getItem("chromeboost.theme")||"system";applyTheme(theme);
    $("#low-resource").checked=localStorage.getItem("chromeboost.lowResource")==="true";
    $("#motion-toggle").checked=localStorage.getItem("chromeboost.reduceMotion")==="true";
    document.body.classList.toggle("reduce-motion",$("#low-resource").checked||$("#motion-toggle").checked);
    $("#clear-data").addEventListener("click",()=>{if(confirm("Clear saved game profiles and ChromeBoost preferences on this device?")){Object.keys(localStorage).filter(k=>k.startsWith("chromeboost.")).forEach(k=>localStorage.removeItem(k));profiles=CBProfiles.defaults.map(x=>({...x}));CBProfiles.save(profiles);renderGames();applyTheme("system");toast("Local ChromeBoost data cleared.");}});
  }
  document.addEventListener("DOMContentLoaded",init);
})();
