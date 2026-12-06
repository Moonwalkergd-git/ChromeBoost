(() => {
  function webglInfo(){
    try{
      const canvas=document.createElement("canvas");
      const gl=canvas.getContext("webgl2")||canvas.getContext("webgl");
      if(!gl)return {value:"Unavailable",detail:"WebGL context could not be created"};
      const version=gl.getParameter(gl.VERSION);
      const rendererExt=gl.getExtension("WEBGL_debug_renderer_info");
      const renderer=rendererExt?gl.getParameter(rendererExt.UNMASKED_RENDERER_WEBGL):"Hidden by browser";
      const result={value:"Available",detail:version};
      if(renderer && renderer!=="Hidden by browser")result.renderer=renderer;
      const lose=gl.getExtension("WEBGL_lose_context");if(lose)lose.loseContext();
      return result;
    }catch{return {value:"Unavailable",detail:"Browser blocked the WebGL check"};}
  }
  async function run(){
    const nav=navigator, screenInfo=`${screen.width} × ${screen.height}`;
    const ua=nav.userAgent||"Unknown";
    const memory=typeof nav.deviceMemory==="number"?`${nav.deviceMemory} GB (approximate browser hint)`:"Not exposed by this browser";
    const cores=typeof nav.hardwareConcurrency==="number"?`${nav.hardwareConcurrency} logical cores (browser hint)`:"Not exposed by this browser";
    let storage="Not available";
    try{if(nav.storage&&nav.storage.estimate){const e=await nav.storage.estimate();storage=e.quota?`${(e.quota/1024/1024/1024).toFixed(1)} GB estimated origin quota`:"Estimate unavailable";}}catch{}
    const connection=nav.connection||nav.mozConnection||nav.webkitConnection;
    const network=connection?`${connection.effectiveType||"Unknown"}${connection.downlink?` · ${connection.downlink} Mbps estimate`:""}`:"Network details not exposed";
    const gl=webglInfo();
    return [
      ["Browser",ua],
      ["Screen",screenInfo],
      ["Device memory",memory],
      ["Logical processors",cores],
      ["WebGL",`${gl.value} · ${gl.detail}`],
      ["Graphics renderer",gl.renderer||"Hidden by browser for privacy"],
      ["Storage estimate",storage],
      ["Network",network],
      ["Online status",nav.onLine?"Online":"Offline"]
    ];
  }
  window.CBDiagnostics={run,webglInfo};
})();
