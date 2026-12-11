'use strict';
// Static GitHub Pages adapter. No private credentials bundled.
window.FLTransport = (()=>{
 const cfg=window.FL_CONFIG||{}, base=String(cfg.supabaseUrl||'').replace(/\/$/,''), key=String(cfg.publishableKey||'');
 const configured=cfg.cloudEnabled===true && /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(base) && /^sb_publishable_[A-Za-z0-9_-]+$/.test(key);
 const prefix='forestlab4:'+new URL('.',location.href).pathname+':';
 const get=k=>{try{return sessionStorage.getItem(prefix+k)}catch{return null}};
 const put=(k,v)=>{try{sessionStorage.setItem(prefix+k,v)}catch{throw Error('Browser-Speicher nicht verfügbar. Bitte einen normalen Browser-Tab verwenden.')}};
 const remove=k=>{try{sessionStorage.removeItem(prefix+k)}catch{}};
 let mode=get('mode'),token=get('token');
 const blank=()=>({schema:1,name:'Mein Testwaldgebiet',demo:true,areas:[],trees:[],events:[],site:{L:'',T:'',R:'',F:'',N:'',notes:''},center:null});
 function requireCloud(){if(!configured)throw Error('Cloud-Testbetrieb wurde nicht eingerichtet. Nutze die Demo.');}
 async function request(path,{method='GET',body,bearer,prefer}={}){
  requireCloud();let headers={apikey:key,'Content-Type':'application/json'};if(bearer)headers.Authorization='Bearer '+bearer;if(prefer)headers.Prefer=prefer;
  let r;try{r=await fetch(base+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'})}catch{throw Error('Cloud nicht erreichbar. Internetverbindung und Konfiguration prüfen.')}
  let j=null;try{j=await r.json()}catch{}if(!r.ok){const e=Error(j?.msg||j?.message||j?.error_description||'Cloud-Anfrage fehlgeschlagen ('+r.status+').');e.status=r.status;throw e}return j;
 }
 function beginDemo(){remove('token');token=null;mode='demo';put('mode',mode)}
 async function register({name,email,password}){requireCloud();const redirect=new URL('index.html',location.href);redirect.search='';redirect.hash='';return request('/auth/v1/signup?redirect_to='+encodeURIComponent(redirect.href),{method:'POST',body:{email,password,data:{display_name:name}}})}
 async function authenticate(email,password){const r=await request('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});if(!r?.access_token||!r.user?.email_confirmed_at)throw Error('Bitte E-Mail bestätigen und erneut anmelden.');return r.access_token;}
 async function login({email,password}){token=await authenticate(email,password);mode='cloud';put('token',token);put('mode',mode)}
 async function user(){if(mode!=='cloud'||!token)throw Error('Anmeldung erforderlich.');return request('/auth/v1/user',{bearer:token})}
 async function load(){
  if(mode==='demo'){let data=null;try{data=JSON.parse(get('project')||'null')}catch{}return {demoMode:true,account:{name:'Demo-Förster',email:'Kein E-Mail-Konto'},project:data?.project||null,revision:data?.revision||0}}
  const u=await user();if(!u?.email_confirmed_at)throw Error('E-Mail nicht bestätigt.');
  let rows=await request('/rest/v1/forest_projects?select=project,revision&user_id=eq.'+encodeURIComponent(u.id),{bearer:token});
  if(!Array.isArray(rows))throw Error('Ungültige Projektdaten.');
  if(!rows.length){try{rows=await request('/rest/v1/forest_projects',{method:'POST',bearer:token,prefer:'return=representation',body:{user_id:u.id,project:blank(),revision:0}})}catch(e){if(e.status!==409)throw e;rows=await request('/rest/v1/forest_projects?select=project,revision&user_id=eq.'+encodeURIComponent(u.id),{bearer:token})}}
  if(!rows?.length)throw Error('Projekt konnte nicht angelegt werden.');
  return {demoMode:false,account:{name:String(u.user_metadata?.display_name||'Testkonto'),email:String(u.email||'')},project:rows[0].project,revision:rows[0].revision};
 }
 async function api(path,body){
  if(path==='save'){
   if(mode==='demo'){let revision=body.revision+1;put('project',JSON.stringify({project:body.project,revision}));return {revision}}
   let u=await user(),rows=await request('/rest/v1/forest_projects?user_id=eq.'+encodeURIComponent(u.id)+'&revision=eq.'+encodeURIComponent(body.revision),{method:'PATCH',bearer:token,prefer:'return=representation',body:{project:body.project,revision:body.revision+1}});if(rows?.length!==1)throw Error('Projekt wurde anderweitig geändert. Exportiere deine Daten und lade neu.');return {revision:rows[0].revision};
  }
  if(path==='logout'){if(mode==='cloud'&&token){try{await request('/auth/v1/logout?scope=local',{method:'POST',bearer:token})}finally{remove('token');remove('mode');token=null;mode=null}}else{remove('mode');mode=null}return {ok:true}}
  if(path==='delete'){
   if(mode==='demo'){remove('project');remove('mode');mode=null;return {ok:true}}
   let u=await user(),fresh=await authenticate(u.email,body.password);await request('/rest/v1/rpc/delete_own_forest_account',{method:'POST',bearer:fresh,body:{}});remove('token');remove('mode');token=null;mode=null;return {ok:true};
  }throw Error('Unbekannte Aktion.');
 }
 function clearAuth(){remove('token');remove('mode');mode=null;token=null}
 return {configured,beginDemo,register,login,load,api,clearAuth};
})();
