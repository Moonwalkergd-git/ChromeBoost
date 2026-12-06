(() => {
  const KEY = "chromeboost.profiles.v1";
  const defaults = [
    {id:"gd",name:"Geometry Dash",kind:"Game profile",url:"",icon:"◆",notes:"Save the version you use and keep its game settings here."},
    {id:"roblox",name:"Roblox",kind:"Game profile",url:"",icon:"◇",notes:"Browser or installed Android version, depending on your device."},
    {id:"minecraft",name:"Minecraft",kind:"Game profile",url:"",icon:"▦",notes:"Profile and recommendations; native game control is not available to the PWA."},
    {id:"browser",name:"Browser games",kind:"Browser games",url:"",icon:"◎",notes:"Add a browser game URL to launch it from ChromeBoost."},
    {id:"other",name:"Other games",kind:"Custom profile",url:"",icon:"+",notes:"Create custom profiles for your other games."}
  ];
  function load(){try{const saved=JSON.parse(localStorage.getItem(KEY));return Array.isArray(saved)?saved:defaults.map(x=>({...x}));}catch{return defaults.map(x=>({...x}));}}
  function save(items){localStorage.setItem(KEY,JSON.stringify(items));}
  window.CBProfiles={defaults,load,save};
})();
