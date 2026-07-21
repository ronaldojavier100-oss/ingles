/* =========================================================
   Fluentia · Lógica de la aplicación
   ========================================================= */
(function(){
  "use strict";
  var M = window.FLUENTIA;
  var LEVEL_ORDER = ["A1","A2","B1","B2","C1","C2"];
  var STORE_KEY = "fluentia_state_v1";
  var XP_PER_CORRECT = 6, XP_LESSON_BONUS = 12, XP_EXAM_CORRECT = 3;

  /* ---------------- Estado ---------------- */
  var state;

  function defaultState(){
    return {
      name:"Estudiante", level:"A1", currentMonth:1, sound:true,
      xp:0, streak:0, lastActive:null,
      completed:{}, exams:{}, badges:[], errors:[],
      vocabReviewed:0, dialoguesDone:0, reminder:null, welcomed:false
    };
  }
  function seedDemo(s){
    // Datos de ejemplo para ver la app "viva" desde el primer momento
    var t = todayStr();
    s.completed["1-1-1"]={score:100,date:t};
    s.completed["1-1-2"]={score:88,date:t};
    s.completed["1-1-3"]={score:75,date:t};
    s.xp=96; s.streak=3; s.lastActive=t;
    s.vocabReviewed=24; s.dialoguesDone=2; s.currentMonth=1;
    s.badges=["first_class","streak3"];
    s.errors=[
      {type:"mcq", q:'«She ___ a teacher.»', options:["am","are","is","be"], answer:2, explain:"He/She/It → is."},
      {type:"translate", dir:"en", q:'Traduce: «Tengo 30 años.»', answer:["i'm 30 years old","i am 30 years old"], explain:"I'm 30 years old."}
    ];
  }
  function load(){
    try{ var raw = localStorage.getItem(STORE_KEY); if(raw){ state = JSON.parse(raw); return; } }catch(e){}
    state = defaultState(); seedDemo(state); save();
  }
  function save(){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }catch(e){} }

  /* ---------------- Utilidades ---------------- */
  function $(sel,root){ return (root||document).querySelector(sel); }
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
  function todayStr(d){ d=d||new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); }
  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }
  function norm(s){ return String(s||"").toLowerCase().trim().replace(/[.!?¡¿]/g,"").replace(/\s+/g," "); }

  function toast(msg, cls){
    var root = $("#toast-root");
    var t = document.createElement("div");
    t.className = "toast" + (cls?(" "+cls):"");
    t.innerHTML = msg;
    root.appendChild(t);
    setTimeout(function(){ t.style.transition="opacity .4s"; t.style.opacity="0"; setTimeout(function(){ t.remove(); },400); }, 2600);
  }
  function openModal(html){
    var root = $("#modal-root");
    root.innerHTML = '<div class="modal-bg" id="mbg"><div class="modal">'+html+'</div></div>';
    $("#mbg").addEventListener("click", function(e){ if(e.target.id==="mbg") closeModal(); });
    bindModalCommon();
  }
  function closeModal(){ $("#modal-root").innerHTML=""; }
  function speak(txt){
    try{ if(!state.sound || !window.speechSynthesis) return;
      var u = new SpeechSynthesisUtterance(txt); u.lang="en-US"; u.rate=0.92;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    }catch(e){}
  }

  /* ---------------- Acceso a datos ---------------- */
  function getMonth(id){ for(var i=0;i<M.months.length;i++) if(M.months[i].id===id) return M.months[i]; return null; }
  function lessonKey(m,w,d){ return m+"-"+w+"-"+d; }

  var _flat=null;
  function flatLessons(){
    if(_flat) return _flat;
    _flat=[];
    M.months.forEach(function(mo){
      mo.weeks.forEach(function(wk){
        for(var d=1; d<=wk.days.length; d++){ _flat.push({m:mo.id, w:wk.n, d:d, key:lessonKey(mo.id,wk.n,d)}); }
      });
    });
    return _flat;
  }
  function isDone(key){ return !!state.completed[key]; }
  function isUnlocked(m,w,d){
    var flat=flatLessons(), key=lessonKey(m,w,d);
    for(var i=0;i<flat.length;i++){ if(flat[i].key===key){ return i===0 || isDone(flat[i-1].key); } }
    return false;
  }
  function nextLesson(){
    var flat=flatLessons();
    for(var i=0;i<flat.length;i++){ if(!isDone(flat[i].key)) return flat[i]; }
    return null;
  }

  // Devuelve el día "completo" (genera contenido para meses lite)
  function getDayData(m,w,d){
    var mo=getMonth(m); if(!mo) return null;
    var wk=null; for(var i=0;i<mo.weeks.length;i++) if(mo.weeks[i].n===w) wk=mo.weeks[i];
    if(!wk) return null;
    var day=wk.days[d-1]; if(!day) return null;
    if(day.sections) return day; // completo (Mes 1)
    return normalizeLiteDay(mo, w, d, day);
  }

  function pickDistractors(bank, correctEs, n){
    var pool = bank.filter(function(x){ return x.es!==correctEs; });
    return shuffle(pool).slice(0,n).map(function(x){ return x.es; });
  }
  function mcqMeaning(item, bank){
    var opts = shuffle([item.es].concat(pickDistractors(bank, item.es, 3)));
    return { type:"mcq", q:'¿Qué significa "'+item.en+'"?', options:opts, answer:opts.indexOf(item.es), explain:'"'+item.en+'" = '+item.es+'.' };
  }
  function trES2EN(item){
    return { type:"translate", dir:"en", q:'Traduce al inglés: «'+item.es+'»', answer:[item.en.toLowerCase()], explain:'"'+item.es+'" = '+item.en+'.' };
  }
  function normalizeLiteDay(mo, w, d, day){
    var bank=mo.vocabBank, len=bank.length, off=((w-1)*5+(d-1))%len;
    var pick=[]; for(var i=0;i<5;i++) pick.push(bank[(off+i)%len]);
    var gnote = mo.grammar[((w-1)*5+(d-1))%mo.grammar.length];
    var sections=[
      {kind:"theory", title:"Meta de hoy", html:'<p>'+esc(day.goal)+'</p><p>Enfoque gramatical: <b>'+esc(gnote)+'</b>.</p><p>Estudia el vocabulario en voz alta, fíjate en la pronunciación y completa la práctica.</p>'},
      {kind:"vocab", title:"Vocabulario del día", items:pick},
      {kind:"tip", text:"Repaso espaciado: vuelve a estas palabras mañana y en 3 días para fijarlas en tu memoria."}
    ];
    var practice=[
      trES2EN(pick[0]),
      mcqMeaning(pick[1], bank),
      {type:"match", q:"Empareja inglés y español", pairs:[[pick[0].en,pick[0].es],[pick[2].en,pick[2].es],[pick[4].en,pick[4].es]]},
      trES2EN(pick[3]),
      mcqMeaning(pick[4], bank)
    ];
    return { title:day.title, goal:day.goal, sections:sections, practice:practice, review:pick.map(function(x){return x.en;}) };
  }

  /* ---------------- Progreso ---------------- */
  function lessonsInLevel(level){ var t=0; M.months.forEach(function(mo){ if(mo.level===level) mo.weeks.forEach(function(wk){ t+=wk.days.length; }); }); return t; }
  function doneInLevel(level){ var t=0; M.months.forEach(function(mo){ if(mo.level===level) mo.weeks.forEach(function(wk){ for(var d=1;d<=wk.days.length;d++) if(isDone(lessonKey(mo.id,wk.n,d))) t++; }); }); return t; }
  function monthTotals(mo){ var tot=0,dn=0; mo.weeks.forEach(function(wk){ for(var d=1;d<=wk.days.length;d++){ tot++; if(isDone(lessonKey(mo.id,wk.n,d))) dn++; } }); return {tot:tot,dn:dn}; }
  function weekTotals(mo,wk){ var tot=wk.days.length,dn=0; for(var d=1;d<=wk.days.length;d++) if(isDone(lessonKey(mo.id,wk.n,d))) dn++; return {tot:tot,dn:dn}; }
  function totalDone(){ return Object.keys(state.completed).length; }
  function totalLessons(){ return flatLessons().length; }
  function examCount(){ return Object.keys(state.exams).length; }
  function examAvg(){ var k=Object.keys(state.exams); if(!k.length) return 0; var s=0; k.forEach(function(x){ s+=state.exams[x].score; }); return Math.round(s/k.length); }
  function pct(a,b){ return b? Math.round(a/b*100):0; }

  /* ---------------- Racha, XP, medallas ---------------- */
  function touchStreak(){
    var t=todayStr();
    if(state.lastActive===t) return;
    var y=new Date(); y.setDate(y.getDate()-1);
    if(state.lastActive===todayStr(y)) state.streak+=1; else state.streak=1;
    state.lastActive=t;
  }
  function addXP(n){ state.xp+=n; }
  function hasBadge(id){ return state.badges.indexOf(id)>=0; }
  function awardBadge(id){
    if(hasBadge(id)) return;
    var b=null; for(var i=0;i<M.badges.length;i++) if(M.badges[i].id===id) b=M.badges[i];
    if(!b) return;
    state.badges.push(id);
    toast(b.emo+" ¡Medalla desbloqueada: <b>"+b.name+"</b>!", "badge-toast");
  }
  function checkBadges(ctx){
    ctx=ctx||{};
    if(totalDone()>=1) awardBadge("first_class");
    if(state.streak>=3) awardBadge("streak3");
    if(state.streak>=7) awardBadge("streak7");
    if(state.xp>=100) awardBadge("xp100");
    if(state.xp>=500) awardBadge("xp500");
    if(state.vocabReviewed>=50) awardBadge("vocab50");
    if(state.dialoguesDone>=5) awardBadge("talker");
    // Semana 1 completa (mes 1)
    var m1=getMonth(1); if(m1){ var wt=weekTotals(m1,m1.weeks[0]); if(wt.dn>=wt.tot) awardBadge("week1"); }
    // Mes completo
    M.months.forEach(function(mo){ var mt=monthTotals(mo); if(mt.dn>=mt.tot) awardBadge("month1"); });
    // Subir de nivel a A2
    if(doneInLevel("A1")>=lessonsInLevel("A1")) awardBadge("levelup");
    if(ctx.examPassed) awardBadge("first_exam");
    if(ctx.examPerfect) awardBadge("perfect");
  }
  function logErrors(mistakes){
    (mistakes||[]).forEach(function(ex){ state.errors.unshift(ex); });
    if(state.errors.length>30) state.errors=state.errors.slice(0,30);
  }

  function refreshTop(){
    $("#streakVal").textContent=state.streak;
    $("#xpVal").textContent=state.xp;
    $("#levelVal").textContent=state.level;
  }

  /* ---------------- Router ---------------- */
  var route="home", routeParam=null;
  function go(name, param){ route=name; routeParam=param||null; render(); window.scrollTo(0,0); }
  window.__fluentiaGo = go;

  function setNav(){
    var btns=document.querySelectorAll(".nav__btn");
    btns.forEach(function(b){ b.classList.toggle("active", b.getAttribute("data-route")===route); });
  }

  function render(){
    refreshTop(); setNav();
    var v=$("#view");
    if(route==="home") v.innerHTML=viewHome();
    else if(route==="route") v.innerHTML=viewRoute();
    else if(route==="month") v.innerHTML=viewMonth(routeParam);
    else if(route==="exams") v.innerHTML=viewExams();
    else if(route==="progress") v.innerHTML=viewProgress();
    else if(route==="profile") v.innerHTML=viewProfile();
    else v.innerHTML=viewHome();
    bindView();
  }

  /* ---------------- Vistas ---------------- */
  function levelPill(level){ return '<span class="pill pill--'+level.toLowerCase()+'">'+level+'</span>'; }

  function viewHome(){
    var h=new Date().getHours();
    var greet = h<12?"Buenos días":(h<19?"Buenas tardes":"Buenas noches");
    var nl=nextLesson();
    var nlHtml, ctaLabel="Empezar clase de hoy";
    if(nl){
      var mo=getMonth(nl.m), day=getDayData(nl.m,nl.w,nl.d);
      nlHtml='<div class="hero__hi">'+greet+', '+esc(state.name)+' 👋</div>'+
        '<div class="hero__title">Clase de hoy: '+esc(day.title)+'</div>'+
        '<button class="btn" data-open-lesson="'+nl.m+'-'+nl.w+'-'+nl.d+'">▶ '+ctaLabel+'</button>';
    } else {
      nlHtml='<div class="hero__hi">'+greet+', '+esc(state.name)+' 👋</div>'+
        '<div class="hero__title">¡Has completado toda la ruta! 🎉</div>'+
        '<button class="btn" data-go="progress">Ver mi progreso</button>';
    }
    var lvl=state.level, lp=pct(doneInLevel(lvl), lessonsInLevel(lvl));
    var dayGoal = 1; // 1 clase/día
    var doneToday = Object.keys(state.completed).filter(function(k){return state.completed[k].date===todayStr();}).length;
    var goalPct = Math.min(100, pct(doneToday, dayGoal));

    var upcoming="";
    var flat=flatLessons(), started=false, count=0;
    for(var i=0;i<flat.length && count<3;i++){
      if(!isDone(flat[i].key)){
        var it=flat[i], mo2=getMonth(it.m), dd=getDayData(it.m,it.w,it.d);
        var unlocked=isUnlocked(it.m,it.w,it.d);
        upcoming+='<div class="lesson-item'+(unlocked?"":" locked")+'" data-open-lesson="'+it.m+'-'+it.w+'-'+it.d+'">'+
          '<div class="lesson-badge">'+(unlocked?"▶":"🔒")+'</div>'+
          '<div class="lesson-info"><b>'+esc(dd.title)+'</b><span>'+levelBare(mo2.level)+' · Mes '+it.m+' · Sem '+it.w+' · Día '+it.d+'</span></div>'+
          '<div class="lesson-arrow">›</div></div>';
        count++;
      }
    }

    return ''+
    '<div class="hero">'+nlHtml+'</div>'+
    '<div class="grid3" style="margin-top:14px">'+
      statMini("🔥", state.streak, "días de racha")+
      statMini("⭐", state.xp, "puntos XP")+
      statMini("🎯", state.level, "tu nivel")+
    '</div>'+
    '<div class="card" style="margin-top:14px;display:flex;align-items:center;gap:16px">'+
      ring(goalPct, (doneToday)+"/"+dayGoal, "hoy")+
      '<div style="flex:1"><div class="h2" style="margin:0">Meta diaria</div>'+
      '<div class="muted small">'+(doneToday>=dayGoal?"¡Meta de hoy cumplida! 🎉":"Completa 1 clase para mantener tu racha")+'</div>'+
      '<div class="bar" style="margin-top:10px"><div class="bar__fill" style="width:'+goalPct+'%"></div></div></div>'+
    '</div>'+
    '<div class="section-title">Sigue aprendiendo</div>'+
    (upcoming||'<div class="card muted">No hay más clases pendientes.</div>')+
    '<div class="section-title">Tu nivel actual · '+levelPill(lvl)+'</div>'+
    '<div class="card"><div class="row" style="justify-content:space-between"><b>'+M.levels[lvl].name+'</b><span class="muted small">'+lp+'%</span></div>'+
      '<div class="bar" style="margin-top:8px"><div class="bar__fill" style="width:'+lp+'%"></div></div>'+
      '<div class="muted small" style="margin-top:8px">'+M.levels[lvl].desc+'</div>'+
      '<button class="btn btn--ghost btn--block btn--sm" style="margin-top:12px" data-go="route">🗺️ Ver toda la ruta</button>'+
    '</div>';
  }
  function levelBare(l){ return l; }
  function statMini(emo,n,l){ return '<div class="stat"><div class="n">'+emo+' '+n+'</div><div class="l">'+l+'</div></div>'; }
  function ring(p, big, small, accent){
    return '<div class="ring'+(accent?" ring--accent":"")+'" style="--p:'+p+'"><div class="ring__label">'+big+'<span>'+small+'</span></div></div>';
  }

  function viewRoute(){
    var chips="";
    LEVEL_ORDER.forEach(function(l){
      var p=pct(doneInLevel(l),lessonsInLevel(l));
      chips+='<span class="pill pill--'+l.toLowerCase()+'" style="padding:8px 12px;font-size:13px">'+l+' · '+p+'%</span> ';
    });
    var cards="";
    M.months.forEach(function(mo){
      var mt=monthTotals(mo), p=pct(mt.dn,mt.tot);
      var unlockedFirst=isUnlocked(mo.id,1,1);
      cards+='<div class="card" data-go-month="'+mo.id+'" style="cursor:pointer;margin-top:12px">'+
        '<div class="row" style="justify-content:space-between;align-items:center">'+
          '<div><div class="row" style="gap:8px;align-items:center">'+levelPill(mo.level)+'<b>Mes '+mo.id+'</b></div>'+
          '<div class="h2" style="margin:6px 0 2px">'+esc(mo.name)+'</div>'+
          '<div class="muted small">'+esc(mo.blurb)+'</div></div>'+
          ring(p, p+"%", "mes", true)+
        '</div>'+
        '<div class="bar" style="margin-top:12px"><div class="bar__fill'+(p>=100?" bar__fill--accent":"")+'" style="width:'+p+'%"></div></div>'+
        '<div class="muted small" style="margin-top:8px">'+mt.dn+'/'+mt.tot+' clases · '+esc(mo.stage)+'</div>'+
      '</div>';
    });
    return '<div class="h1">🗺️ Ruta de aprendizaje</div>'+
      '<div class="muted small" style="margin-bottom:12px">6 niveles · 12 meses · 48 semanas · clases diarias. Progresa de A1 a C2.</div>'+
      '<div class="row row--wrap" style="gap:6px">'+chips+'</div>'+
      cards;
  }

  function viewMonth(id){
    id=parseInt(id,10); var mo=getMonth(id); if(!mo) return '<div class="card">Mes no encontrado.</div>';
    var mt=monthTotals(mo), p=pct(mt.dn,mt.tot);
    var obj=mo.objectives.map(function(o){return '<li>'+esc(o)+'</li>';}).join("");
    var foc=mo.focus.map(function(f){return '<li>'+esc(f)+'</li>';}).join("");
    var weeks="";
    mo.weeks.forEach(function(wk){
      var wt=weekTotals(mo,wk), wp=pct(wt.dn,wt.tot);
      var days="";
      for(var d=1; d<=wk.days.length; d++){
        var dd=getDayData(mo.id,wk.n,d), key=lessonKey(mo.id,wk.n,d);
        var done=isDone(key), unlocked=isUnlocked(mo.id,wk.n,d);
        var badge = done? "✓" : (unlocked? d : "🔒");
        days+='<div class="lesson-item '+(done?"done":"")+' '+(unlocked?"":"locked")+'" data-open-lesson="'+mo.id+'-'+wk.n+'-'+d+'">'+
          '<div class="lesson-badge">'+badge+'</div>'+
          '<div class="lesson-info"><b>Día '+d+' · '+esc(dd.title)+'</b><span>'+esc(dd.goal)+'</span></div>'+
          '<div class="lesson-arrow">'+(done?'<span class="pill pill--done">'+state.completed[key].score+'%</span>':"›")+'</div></div>';
      }
      // examen semanal
      var exKey="ex-"+mo.id+"-w"+wk.n, exDone=state.exams[exKey], exUnlocked=(wt.dn>=wt.tot);
      days+='<div class="lesson-item '+(exUnlocked?"":"locked")+'" data-open-exam="'+mo.id+'|w'+wk.n+'" style="margin-top:10px;border-style:dashed">'+
        '<div class="lesson-badge">📝</div>'+
        '<div class="lesson-info"><b>Examen semanal</b><span>'+(exUnlocked?"Pon a prueba la semana "+wk.n:"Completa las clases de la semana")+'</span></div>'+
        '<div class="lesson-arrow">'+(exDone?'<span class="pill pill--done">'+exDone.score+'%</span>':"›")+'</div></div>';

      weeks+='<div class="week">'+
        '<div class="week__head" data-toggle-week="'+wk.n+'"><div><b>Semana '+wk.n+' · '+esc(wk.title)+'</b><br><span>'+wt.dn+'/'+wt.tot+' clases</span></div><span class="week__prog">'+wp+'%</span></div>'+
        '<div class="week__body" id="wk-'+wk.n+'" style="display:none">'+days+'</div>'+
      '</div>';
    });
    var exKeyM="ex-"+mo.id+"-m", exMDone=state.exams[exKeyM], exMUnlocked=(mt.dn>=mt.tot);
    var monthly='<div class="lesson-item '+(exMUnlocked?"":"locked")+'" data-open-exam="'+mo.id+'|m" style="border-style:dashed;border-color:var(--brand)">'+
        '<div class="lesson-badge">🏆</div>'+
        '<div class="lesson-info"><b>Examen mensual</b><span>'+(exMUnlocked?"Evaluación completa del mes":"Completa todas las clases del mes")+'</span></div>'+
        '<div class="lesson-arrow">'+(exMDone?'<span class="pill pill--done">'+exMDone.score+'%</span>':"›")+'</div></div>';

    return '<a class="back" data-go="route">‹ Ruta</a>'+
      '<div class="row" style="gap:8px;align-items:center">'+levelPill(mo.level)+'<span class="muted small">'+esc(mo.stage)+'</span></div>'+
      '<div class="h1">'+esc(mo.name)+'</div>'+
      '<div class="muted" style="margin-bottom:10px">'+esc(mo.blurb)+'</div>'+
      '<div class="card" style="display:flex;gap:16px;align-items:center">'+ring(p,p+"%","mes",true)+
        '<div style="flex:1"><b>Progreso del mes</b><div class="muted small">'+mt.dn+' de '+mt.tot+' clases</div>'+
        '<div class="bar" style="margin-top:8px"><div class="bar__fill'+(p>=100?" bar__fill--accent":"")+'" style="width:'+p+'%"></div></div></div></div>'+
      '<div class="section-title">🎯 Objetivos del mes</div><div class="card"><ul class="theory" style="margin:0;padding-left:18px;line-height:1.8">'+obj+'</ul></div>'+
      '<div class="section-title">📚 Contenidos y habilidades</div><div class="card"><ul class="theory" style="margin:0;padding-left:18px;line-height:1.8">'+foc+'</ul></div>'+
      '<div class="section-title">📅 Cronograma semanal</div>'+weeks+
      '<div class="section-title">Evaluación mensual</div>'+monthly;
  }

  function viewExams(){
    var cm=getMonth(state.currentMonth)||getMonth(1);
    var weekly="";
    cm.weeks.forEach(function(wk){
      var wt=weekTotals(cm,wk), unlocked=wt.dn>=wt.tot, key="ex-"+cm.id+"-w"+wk.n, done=state.exams[key];
      weekly+='<div class="lesson-item '+(unlocked?"":"locked")+'" data-open-exam="'+cm.id+'|w'+wk.n+'">'+
        '<div class="lesson-badge">📝</div><div class="lesson-info"><b>Examen · Semana '+wk.n+'</b><span>'+esc(wk.title)+'</span></div>'+
        '<div class="lesson-arrow">'+(done?'<span class="pill pill--done">'+done.score+'%</span>':(unlocked?"›":"🔒"))+'</div></div>';
    });
    var mt=monthTotals(cm), mUnlocked=mt.dn>=mt.tot, mKey="ex-"+cm.id+"-m", mDone=state.exams[mKey];
    var monthly='<div class="lesson-item '+(mUnlocked?"":"locked")+'" data-open-exam="'+cm.id+'|m" style="border-color:var(--brand)">'+
        '<div class="lesson-badge">🏆</div><div class="lesson-info"><b>Examen mensual</b><span>'+esc(cm.name)+'</span></div>'+
        '<div class="lesson-arrow">'+(mDone?'<span class="pill pill--done">'+mDone.score+'%</span>':(mUnlocked?"›":"🔒"))+'</div></div>';

    return '<div class="h1">📝 Exámenes</div>'+
      '<div class="muted small" style="margin-bottom:12px">Diagnóstico, pruebas semanales y mensuales con puntuación y recomendaciones automáticas.</div>'+
      '<div class="card" style="background:linear-gradient(150deg,#12b981,#3ddc9b);color:#fff;border:none">'+
        '<div class="h2" style="color:#fff">🧭 Prueba de diagnóstico</div>'+
        '<div class="small" style="opacity:.95;margin-bottom:12px">Descubre tu nivel ideal (A1–C2) en 10 preguntas y recibe una recomendación.</div>'+
        '<button class="btn" style="background:#fff;color:#0a7f57" data-diagnostic="1">Hacer prueba de nivel</button></div>'+
      '<div class="section-title">Exámenes del Mes '+cm.id+' · '+esc(cm.name)+'</div>'+
      weekly+ '<div style="height:10px"></div>'+ monthly+
      '<div class="muted small" style="margin-top:14px">Abre la <a data-go="route" href="#">Ruta</a> para ver los exámenes de otros meses.</div>';
  }

  function viewProgress(){
    var lvl=state.level;
    var overall=pct(totalDone(), totalLessons());
    var bars="";
    LEVEL_ORDER.forEach(function(l){
      var p=pct(doneInLevel(l),lessonsInLevel(l));
      bars+='<div style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><span>'+levelPill(l)+' '+M.levels[l].name+'</span><span class="muted small">'+p+'%</span></div>'+
        '<div class="bar" style="margin-top:6px"><div class="bar__fill'+(p>=100?" bar__fill--accent":"")+'" style="width:'+p+'%"></div></div></div>';
    });
    var badges="";
    M.badges.forEach(function(b){
      var got=hasBadge(b.id);
      badges+='<div class="badge '+(got?"":"locked")+'"><div class="emo">'+b.emo+'</div><b>'+b.name+'</b><span>'+b.desc+'</span></div>';
    });
    var errs="";
    if(state.errors.length){
      state.errors.slice(0,6).forEach(function(e){
        var ans = e.type==="mcq" ? (e.options?e.options[e.answer]:"") : (Array.isArray(e.answer)?e.answer[0]:e.answer);
        errs+='<div class="vocab-row"><div style="flex:1"><b class="small">'+esc(e.q)+'</b><br><span class="vocab-es">✅ '+esc(ans)+'</span></div></div>';
      });
    } else { errs='<div class="muted small">Sin errores registrados todavía. ¡Bien hecho!</div>'; }

    return '<div class="h1">📊 Mi progreso</div>'+
      '<div class="card" style="display:flex;gap:16px;align-items:center">'+ring(overall, overall+"%","total")+
        '<div style="flex:1"><b>Avance global</b><div class="muted small">'+totalDone()+' de '+totalLessons()+' clases completadas</div>'+
        '<div class="bar" style="margin-top:8px"><div class="bar__fill" style="width:'+overall+'%"></div></div></div></div>'+
      '<div class="grid3" style="margin-top:14px">'+
        statMini("🔥",state.streak,"racha (días)")+statMini("⭐",state.xp,"XP")+statMini("🎓",totalDone(),"clases")+
        statMini("📚",state.vocabReviewed,"palabras")+statMini("📝",examCount(),"exámenes")+statMini("📈",examAvg()+"%","media exám.")+
      '</div>'+
      '<div class="section-title">Progreso por nivel</div><div class="card">'+bars+'</div>'+
      '<div class="section-title">🏅 Medallas ('+state.badges.length+'/'+M.badges.length+')</div><div class="badge-grid">'+badges+'</div>'+
      '<div class="section-title">🔁 Errores frecuentes</div><div class="card">'+errs+
        (state.errors.length?'<button class="btn btn--warn btn--block" style="margin-top:12px" data-review-errors="1">Repasar temas difíciles ('+state.errors.length+')</button>':"")+
      '</div>';
  }

  function viewProfile(){
    return '<div class="h1">👤 Perfil</div>'+
      '<div class="card"><label class="ex-prompt">Tu nombre</label>'+
        '<input class="txt-input" id="nameInput" value="'+esc(state.name)+'" style="margin-top:8px"/>'+
        '<button class="btn btn--sm btn--block" style="margin-top:10px" data-save-name="1">Guardar nombre</button></div>'+
      '<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b>Nivel actual</b>'+levelPill(state.level)+'</div>'+
        '<div class="muted small" style="margin:6px 0 10px">'+M.levels[state.level].name+' — '+M.levels[state.level].desc+'</div>'+
        '<div class="row row--wrap" style="gap:6px" id="lvlPicker">'+
          LEVEL_ORDER.map(function(l){return '<button class="btn btn--ghost btn--sm" data-set-level="'+l+'">'+l+'</button>';}).join("")+
        '</div>'+
        '<button class="btn btn--ghost btn--block btn--sm" style="margin-top:10px" data-diagnostic="1">🧭 Hacer prueba de diagnóstico</button></div>'+
      '<div class="card"><b>⏰ Recordatorio diario</b>'+
        '<div class="muted small" style="margin:4px 0 10px">Elige una hora para estudiar cada día.</div>'+
        '<input class="txt-input" id="reminderInput" type="time" value="'+esc(state.reminder||"19:00")+'"/>'+
        '<button class="btn btn--sm btn--block" style="margin-top:10px" data-save-reminder="1">Activar recordatorio</button>'+
        (state.reminder?'<div class="feedback ok" style="margin-top:10px">Recordatorio activo a las '+esc(state.reminder)+' 🔔</div>':"")+
      '</div>'+
      '<div class="card"><b>📲 Instalar la app</b>'+
        '<div class="muted small" style="margin:4px 0 10px">Instala Fluentia en tu dispositivo para abrirla como una app y usarla sin conexión.</div>'+
        '<button class="btn btn--block" data-install="1">Instalar Fluentia</button></div>'+
      '<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b>🔊 Pronunciación (audio)</b>'+
        '<button class="btn btn--ghost btn--sm" data-toggle-sound="1">'+(state.sound?"Activado ✅":"Desactivado")+'</button></div>'+
        '<div class="muted small" style="margin-top:6px">Toca el botón 🔊 en el vocabulario para escuchar la palabra.</div></div>'+
      '<div class="card"><b>ℹ️ Sobre Fluentia</b><div class="muted small" style="margin-top:6px">App de aprendizaje de inglés A1–C2 para estudiar por tu cuenta. Todo tu progreso se guarda en este dispositivo.</div>'+
        '<button class="btn btn--ghost btn--block btn--sm" style="margin-top:12px;color:var(--danger)" data-reset="1">Reiniciar todo mi progreso</button></div>';
  }

  /* ---------------- Lección (clase) ---------------- */
  function renderSection(s){
    if(s.kind==="theory") return '<div class="card theory"><div class="section-title" style="margin-top:0">'+esc(s.title)+'</div>'+s.html+'</div>';
    if(s.kind==="vocab"){
      var rows=s.items.map(function(it){
        return '<div class="vocab-row"><div><div class="vocab-en">'+esc(it.en)+'</div><div class="vocab-ipa">'+esc(it.ipa||"")+'</div><div class="vocab-es">'+esc(it.es)+'</div></div>'+
          '<button class="speak-btn" data-speak="'+esc(it.en)+'">🔊</button></div>';
      }).join("");
      return '<div class="card"><div class="section-title" style="margin-top:0">🗂️ '+esc(s.title)+'</div>'+rows+'</div>';
    }
    if(s.kind==="dialogue"){
      var lines=s.lines.map(function(l){
        return '<div class="dline"><span class="who">'+esc(l.who)+':</span><div class="say"><b>'+esc(l.en)+' <button class="speak-btn" style="padding:2px 6px;font-size:12px" data-speak="'+esc(l.en)+'">🔊</button></b><span>'+esc(l.es)+'</span></div></div>';
      }).join("");
      return '<div class="card"><div class="section-title" style="margin-top:0">💬 '+esc(s.title)+'</div><div class="dialogue">'+lines+'</div></div>';
    }
    if(s.kind==="tip") return '<div class="example-box" style="margin-top:14px">💡 <em>'+esc(s.text)+'</em></div>';
    return "";
  }

  function openLesson(m,w,d){
    if(!isUnlocked(m,w,d)){ toast("🔒 Completa la clase anterior primero"); return; }
    var mo=getMonth(m), day=getDayData(m,w,d);
    state.currentMonth=m;
    var secs=day.sections.map(renderSection).join("");
    var v=$("#view");
    v.innerHTML=
      '<a class="back" data-back-month="'+m+'">‹ Mes '+m+'</a>'+
      '<div class="row" style="gap:8px;align-items:center">'+levelPill(mo.level)+'<span class="muted small">Semana '+w+' · Día '+d+'</span></div>'+
      '<div class="h1">'+esc(day.title)+'</div>'+
      '<div class="card" style="background:#f4f2ff;border-color:#ddd6ff"><b>🎯 Meta:</b> '+esc(day.goal)+'</div>'+
      secs+
      '<div class="card center" style="margin-top:16px"><b>Práctica</b><div class="muted small" style="margin:4px 0 12px">'+day.practice.length+' ejercicios · teoría + práctica</div>'+
        '<button class="btn btn--block" data-start-practice="'+m+'-'+w+'-'+d+'">✏️ Empezar práctica</button></div>';
    bindView();
    window.scrollTo(0,0);
  }

  function startPractice(m,w,d){
    var day=getDayData(m,w,d), mo=getMonth(m);
    var vocabCount=0, hasDialogue=false;
    day.sections.forEach(function(s){ if(s.kind==="vocab") vocabCount+=s.items.length; if(s.kind==="dialogue") hasDialogue=true; });
    runPlayer(day.practice, {mode:"lesson", title:day.title}, function(correct,total,mistakes){
      // marcar completada
      var key=lessonKey(m,w,d), score=pct(correct,total);
      var already=isDone(key);
      state.completed[key]={score:score, date:todayStr()};
      touchStreak();
      addXP(correct*XP_PER_CORRECT + XP_LESSON_BONUS);
      if(!already){ state.vocabReviewed+=vocabCount; if(hasDialogue) state.dialoguesDone+=1; }
      logErrors(mistakes);
      checkBadges();
      save();
      showLessonResult(m,w,d,correct,total);
    });
  }

  function showLessonResult(m,w,d,correct,total){
    var score=pct(correct,total);
    var emo = score>=80?"🎉":(score>=50?"👍":"💪");
    var msg = score>=80?"¡Excelente trabajo!":(score>=50?"¡Bien hecho!":"Sigue practicando, ¡vas por buen camino!");
    var nl=nextLesson();
    var nextBtn = nl ? '<button class="btn btn--block" style="margin-top:10px" data-open-lesson="'+nl.m+'-'+nl.w+'-'+nl.d+'">Siguiente clase ▶</button>' : "";
    openModal('<div class="big-emo">'+emo+'</div><div class="h2 center">'+msg+'</div>'+
      '<div class="center muted">Clase completada</div>'+
      '<div class="center" style="font-size:40px;font-weight:800;margin:10px 0;color:var(--brand-ink)">'+score+'%</div>'+
      '<div class="center small muted">+'+(correct*XP_PER_CORRECT+XP_LESSON_BONUS)+' XP · '+correct+'/'+total+' correctas</div>'+
      nextBtn+
      '<button class="btn btn--ghost btn--block" style="margin-top:10px" data-close-to-month="'+m+'">Volver al mes</button>');
  }

  /* ---------------- Exámenes ---------------- */
  function monthAllExercises(mo){
    var all=[];
    mo.weeks.forEach(function(wk){ for(var d=1;d<=wk.days.length;d++){ var day=getDayData(mo.id,wk.n,d); (day.practice||[]).forEach(function(ex){ all.push(ex); }); } });
    return all;
  }
  function weekExercises(mo,wn){
    var wk=null; mo.weeks.forEach(function(x){ if(x.n===wn) wk=x; });
    var all=[]; if(wk){ for(var d=1;d<=wk.days.length;d++){ var day=getDayData(mo.id,wk.n?wk.n:wn,d); (day.practice||[]).forEach(function(ex){ all.push(ex); }); } }
    return all;
  }
  function examPool(pool, n){
    // prioriza mcq/translate/fill; mezcla
    var pref=pool.filter(function(e){ return e.type==="mcq"||e.type==="translate"||e.type==="fill"; });
    var rest=pool.filter(function(e){ return e.type==="match"||e.type==="order"; });
    var mix=shuffle(pref).concat(shuffle(rest));
    return mix.slice(0, Math.min(n, mix.length));
  }

  function openExam(spec){
    // spec: "monthId|w2" o "monthId|m"
    var parts=spec.split("|"), mid=parseInt(parts[0],10), which=parts[1];
    var mo=getMonth(mid); state.currentMonth=mid;
    var isMonthly = which==="m";
    var exercises, title, key, need;
    if(isMonthly){
      var mt=monthTotals(mo); if(mt.dn<mt.tot){ toast("🔒 Completa todas las clases del mes"); return; }
      exercises=examPool(monthAllExercises(mo), 12); title="Examen mensual · "+mo.name; key="ex-"+mid+"-m";
    } else {
      var wn=parseInt(which.slice(1),10);
      var wk=null; mo.weeks.forEach(function(x){ if(x.n===wn) wk=x; });
      var wt=weekTotals(mo,wk); if(wt.dn<wt.tot){ toast("🔒 Completa las clases de la semana"); return; }
      exercises=examPool(weekExercises(mo,wn), 8); title="Examen · Semana "+wn; key="ex-"+mid+"-w"+wn;
    }
    if(!exercises.length){ toast("No hay preguntas disponibles."); return; }
    var v=$("#view");
    v.innerHTML='<a class="back" data-back-month="'+mid+'">‹ Mes '+mid+'</a>'+
      '<div class="card center" style="background:linear-gradient(150deg,#6d5efc,#8b7dff);color:#fff;border:none">'+
      '<div class="big-emo">📝</div><div class="h2" style="color:#fff">'+esc(title)+'</div>'+
      '<div class="small" style="opacity:.95;margin-bottom:12px">'+exercises.length+' preguntas · necesitas 60% para aprobar</div>'+
      '<button class="btn" style="background:#fff;color:var(--brand-ink)" id="startExamBtn">Comenzar examen</button></div>';
    bindView();
    $("#startExamBtn").addEventListener("click", function(){
      runPlayer(exercises, {mode:"exam", title:title}, function(correct,total,mistakes){
        var score=pct(correct,total), passed=score>=60, perfect=score===100;
        state.exams[key]={score:score, date:todayStr()};
        touchStreak(); addXP(correct*XP_EXAM_CORRECT + (passed?15:0));
        logErrors(mistakes); checkBadges({examPassed:passed, examPerfect:perfect}); save();
        showExamResult(mid, score, correct, total, mistakes, passed);
      });
    });
    window.scrollTo(0,0);
  }

  function recommendation(score){
    if(score>=90) return "¡Excelente! Dominas este contenido. Estás listo/a para avanzar al siguiente mes.";
    if(score>=70) return "Muy bien. Repasa los fallos marcados y continúa con confianza.";
    if(score>=60) return "Aprobado. Refuerza el vocabulario y la gramática de este mes antes de seguir.";
    return "Necesitas repasar. Vuelve a las clases de este mes y practica los errores frecuentes antes de continuar.";
  }
  function showExamResult(mid, score, correct, total, mistakes, passed){
    var emo = score>=90?"🏆":(passed?"✅":"📉");
    var topics="";
    if(mistakes.length){
      topics='<div class="section-title">Temas a repasar</div>'+mistakes.slice(0,5).map(function(e){return '<div class="vocab-es small">• '+esc(e.q)+'</div>';}).join("");
    }
    openModal('<div class="big-emo">'+emo+'</div>'+
      '<div class="center" style="font-size:42px;font-weight:800;color:'+(passed?"var(--accent)":"var(--danger)")+'">'+score+'%</div>'+
      '<div class="center muted">'+correct+'/'+total+' correctas · '+(passed?"APROBADO":"NO APROBADO")+'</div>'+
      '<div class="feedback '+(passed?"ok":"no")+'" style="margin-top:12px">'+recommendation(score)+'</div>'+
      topics+
      (mistakes.length?'<button class="btn btn--warn btn--block" style="margin-top:12px" data-review-list="1">Repasar errores</button>':"")+
      '<button class="btn btn--ghost btn--block" style="margin-top:10px" data-close-to-month="'+mid+'">Volver al mes</button>');
    window.__lastMistakes = mistakes;
  }

  /* ---------------- Diagnóstico ---------------- */
  function runDiagnostic(){
    var qs=M.diagnostic.map(function(q){ return {type:"mcq", q:q.q, options:q.options, answer:q.answer, _level:q.level, explain:""}; });
    var v=$("#view");
    v.innerHTML='<div class="card center" style="background:linear-gradient(150deg,#12b981,#3ddc9b);color:#fff;border:none">'+
      '<div class="big-emo">🧭</div><div class="h2" style="color:#fff">Prueba de diagnóstico</div>'+
      '<div class="small" style="opacity:.95;margin-bottom:12px">10 preguntas de dificultad creciente. Responde sin ayuda.</div>'+
      '<button class="btn" style="background:#fff;color:#0a7f57" id="startDiag">Empezar</button></div>';
    $("#startDiag").addEventListener("click", function(){
      runPlayer(qs, {mode:"exam", title:"Diagnóstico", noExplain:false}, function(correct,total,mistakes){
        // calcular nivel: nivel donde empieza a fallar
        var byLevel={}; LEVEL_ORDER.forEach(function(l){byLevel[l]={c:0,t:0};});
        // reconstruir aciertos por nivel: recorrer qs y comparar con mistakes (por q)
        var missed={}; mistakes.forEach(function(m){ missed[m.q]=true; });
        qs.forEach(function(q){ var L=q._level; byLevel[L].t++; if(!missed[q.q]) byLevel[L].c++; });
        var rec="A1";
        for(var i=0;i<LEVEL_ORDER.length;i++){ var L=LEVEL_ORDER[i], d=byLevel[L];
          if(d.t>0 && d.c/d.t>=0.5){ rec = (i+1<LEVEL_ORDER.length)?LEVEL_ORDER[i+1]:LEVEL_ORDER[i]; } else { break; }
        }
        state.level=rec; state.currentMonth=firstMonthOfLevel(rec); save(); refreshTop();
        openModal('<div class="big-emo">🎯</div><div class="h2 center">Tu nivel recomendado</div>'+
          '<div class="center" style="font-size:44px;font-weight:800;color:var(--brand-ink)">'+rec+'</div>'+
          '<div class="center muted">'+M.levels[rec].name+'</div>'+
          '<div class="feedback ok" style="margin-top:12px">'+M.levels[rec].desc+' Empezarás en el Mes '+state.currentMonth+'.</div>'+
          '<button class="btn btn--block" style="margin-top:12px" data-go-month="'+state.currentMonth+'" data-close="1">Ver mi ruta</button>'+
          '<button class="btn btn--ghost btn--block" style="margin-top:10px" data-close="1" data-go="home">Ir al inicio</button>');
      });
    });
    window.scrollTo(0,0);
  }
  function firstMonthOfLevel(level){ for(var i=0;i<M.months.length;i++) if(M.months[i].level===level) return M.months[i].id; return 1; }

  /* ---------------- Motor de ejercicios (player) ---------------- */
  function runPlayer(exercises, opts, onDone){
    opts=opts||{};
    var idx=0, correctCount=0, mistakes=[];
    var v=$("#view");

    function render(){
      var ex=exercises[idx];
      var dots="";
      for(var i=0;i<exercises.length;i++){ dots+='<i class="'+(i<idx?"done":(i===idx?"on":""))+'"></i>'; }
      var body=exerciseBody(ex);
      v.innerHTML='<div class="lesson-hd"><a class="back" id="quitPlayer">‹ Salir</a>'+
        '<div class="row" style="justify-content:space-between;align-items:center"><b>'+esc(opts.title||"Práctica")+'</b><span class="muted small">'+(idx+1)+'/'+exercises.length+'</span></div>'+
        '<div class="step-dots">'+dots+'</div></div>'+
        '<div class="card">'+body+'</div>'+
        '<div id="fb"></div>'+
        '<div id="playerFooter" style="margin-top:14px"></div>';
      bindExercise(ex);
      $("#quitPlayer").addEventListener("click", function(){
        openModal('<div class="h2 center">¿Salir de la práctica?</div><div class="center muted small">Perderás el progreso de esta sesión.</div>'+
          '<button class="btn btn--block" style="margin-top:14px" data-close="1">Continuar practicando</button>'+
          '<button class="btn btn--ghost btn--block" style="margin-top:10px" id="confirmQuit">Salir</button>');
        $("#confirmQuit").addEventListener("click", function(){ closeModal(); go(route==="exams"?"exams":(opts.mode==="exam"?"exams":"home")); });
      });
      window.scrollTo(0,0);
    }

    function exerciseBody(ex){
      if(ex.type==="mcq"){
        var o=ex.options.map(function(op,i){ return '<button class="opt" data-opt="'+i+'">'+esc(op)+'<span class="mark"></span></button>'; }).join("");
        return '<div class="ex-prompt">Elige la opción correcta</div><div class="ex-q">'+esc(ex.q)+'</div>'+o;
      }
      if(ex.type==="translate"){
        return '<div class="ex-prompt">Traducción</div><div class="ex-q">'+esc(ex.q)+'</div><input class="txt-input" id="answerInput" placeholder="Escribe tu respuesta..." autocomplete="off"/>';
      }
      if(ex.type==="fill"){
        return '<div class="ex-prompt">Completa el hueco</div><div class="ex-q">'+esc(ex.q)+'</div><input class="txt-input" id="answerInput" placeholder="'+(ex.hint?esc(ex.hint):"Escribe la palabra...")+'" autocomplete="off"/>';
      }
      if(ex.type==="order"){
        var chips=shuffle(ex.words).map(function(wd,i){ return '<button class="btn btn--ghost btn--sm" data-word="'+esc(wd)+'" style="margin:4px">'+esc(wd)+'</button>'; }).join("");
        return '<div class="ex-prompt">Ordena la frase</div><div class="ex-q">'+esc(ex.q)+'</div>'+
          '<div id="orderTarget" class="txt-input" style="min-height:52px;background:#f7f8ff"></div>'+
          '<div class="divider"></div><div id="orderBank">'+chips+'</div>'+
          '<button class="btn btn--ghost btn--sm" id="orderReset" style="margin-top:8px">↺ Reiniciar</button>';
      }
      if(ex.type==="match"){
        var left=ex.pairs.map(function(p){return p[0];});
        var right=shuffle(ex.pairs.map(function(p){return p[1];}));
        var lc=left.map(function(x){return '<button class="match-item" data-mleft="'+esc(x)+'">'+esc(x)+'</button>';}).join("");
        var rc=right.map(function(x){return '<button class="match-item" data-mright="'+esc(x)+'">'+esc(x)+'</button>';}).join("");
        return '<div class="ex-prompt">Empareja las parejas</div><div class="ex-q">'+esc(ex.q)+'</div>'+
          '<div class="match-wrap"><div class="match-col">'+lc+'</div><div class="match-col">'+rc+'</div></div>';
      }
      return "";
    }

    var answered=false, chosen=null, matchState=null, orderState=null;

    function bindExercise(ex){
      answered=false; chosen=null; orderState=[]; matchState={done:0, total:(ex.type==="match"?ex.pairs.length:0), wrong:false, selLeft:null};
      footerButton("Comprobar", checkNow, ex.type==="match");

      if(ex.type==="mcq"){
        v.querySelectorAll("[data-opt]").forEach(function(b){
          b.addEventListener("click", function(){ if(answered) return; chosen=parseInt(b.getAttribute("data-opt"),10);
            v.querySelectorAll(".opt").forEach(function(x){x.classList.remove("sel");}); b.classList.add("sel"); });
        });
      } else if(ex.type==="translate"||ex.type==="fill"){
        var inp=$("#answerInput"); inp.focus();
        inp.addEventListener("keydown", function(e){ if(e.key==="Enter"){ if(!answered) checkNow(); else nextEx(); } });
      } else if(ex.type==="order"){
        v.querySelectorAll("[data-word]").forEach(function(b){
          b.addEventListener("click", function(){ if(answered) return; orderState.push(b.getAttribute("data-word")); b.disabled=true; b.style.opacity=".35"; drawOrder(); });
        });
        $("#orderReset").addEventListener("click", function(){ if(answered) return; orderState=[]; v.querySelectorAll("[data-word]").forEach(function(x){x.disabled=false;x.style.opacity="1";}); drawOrder(); });
      } else if(ex.type==="match"){
        v.querySelectorAll("[data-mleft]").forEach(function(b){
          b.addEventListener("click", function(){ if(b.classList.contains("done")) return;
            v.querySelectorAll("[data-mleft]").forEach(function(x){x.classList.remove("sel");}); b.classList.add("sel"); matchState.selLeft=b; });
        });
        v.querySelectorAll("[data-mright]").forEach(function(b){
          b.addEventListener("click", function(){ if(b.classList.contains("done")||!matchState.selLeft) return;
            var lft=matchState.selLeft.getAttribute("data-mleft"), rgt=b.getAttribute("data-mright");
            var ok=false; ex.pairs.forEach(function(p){ if(p[0]===lft && p[1]===rgt) ok=true; });
            if(ok){ matchState.selLeft.classList.add("done"); b.classList.add("done"); matchState.selLeft.classList.remove("sel"); matchState.selLeft=null; matchState.done++;
              speak(lft);
              if(matchState.done>=matchState.total){ answered=true; correctCount++; footerButton("Continuar", nextEx); showFeedback(true, "¡Todas correctas! 🎯"); }
            } else { b.classList.add("wrong"); setTimeout(function(){ b.classList.remove("wrong"); },500); matchState.wrong=true; }
          });
        });
      }
    }
    function drawOrder(){ $("#orderTarget").textContent = orderState.join(" "); }

    function footerButton(label, fn, disabled){
      var f=$("#playerFooter");
      f.innerHTML='<button class="btn btn--block" id="playerBtn"'+(disabled?" disabled":"")+'>'+label+'</button>';
      $("#playerBtn").addEventListener("click", fn);
    }
    function showFeedback(ok, extra){
      var ex=exercises[idx];
      var expl = ex.explain ? (" "+ex.explain) : "";
      $("#fb").innerHTML='<div class="feedback '+(ok?"ok":"no")+'">'+(ok?"✅ ¡Correcto!":"❌ Incorrecto.")+(extra?(" "+extra):"")+esc(expl)+'</div>';
    }

    function checkNow(){
      var ex=exercises[idx]; if(answered) return;
      var ok=false, correctText="";
      if(ex.type==="mcq"){
        if(chosen===null){ toast("Elige una opción"); return; }
        ok = chosen===ex.answer;
        v.querySelectorAll(".opt").forEach(function(b,i){ if(i===ex.answer) b.classList.add("correct"); if(i===chosen && !ok) b.classList.add("wrong"); b.style.pointerEvents="none"; });
      } else if(ex.type==="translate"||ex.type==="fill"){
        var val=norm($("#answerInput").value); if(!val){ toast("Escribe tu respuesta"); return; }
        var accepted = Array.isArray(ex.answer)?ex.answer:[ex.answer];
        ok = accepted.some(function(a){ return norm(a)===val; });
        correctText = accepted[0];
        $("#answerInput").disabled=true; $("#answerInput").style.borderColor = ok?"var(--accent)":"var(--danger)";
        if(!ok) $("#fb").setAttribute("data-ct", correctText);
      } else if(ex.type==="order"){
        var val2=norm(orderState.join(" ")); if(!val2){ toast("Ordena la frase"); return; }
        ok = val2===norm(ex.answer); correctText=ex.answer;
        v.querySelectorAll("[data-word]").forEach(function(x){x.disabled=true;});
      }
      answered=true;
      if(ok){ correctCount++; showFeedback(true); if(ex.type==="translate"||ex.type==="fill") speak(correctText); }
      else { mistakes.push(ex); var ct=""; if(ex.type!=="mcq") ct=' La respuesta correcta es: "'+correctText+'".'; 
        $("#fb").innerHTML='<div class="feedback no">❌ Incorrecto.'+esc(ct)+(ex.explain?(" "+esc(ex.explain)):"")+'</div>';
      }
      footerButton(idx+1>=exercises.length? "Ver resultados" : "Continuar", nextEx);
    }
    function nextEx(){ idx++; if(idx>=exercises.length){ onDone(correctCount, exercises.length, mistakes); } else render(); }

    render();
  }

  /* ---------------- Repasar errores ---------------- */
  function reviewErrors(list){
    var arr = (list && list.length) ? list.slice() : state.errors.slice();
    if(!arr.length){ toast("No hay errores para repasar 🎉"); return; }
    closeModal();
    runPlayer(shuffle(arr).slice(0,10), {mode:"exam", title:"Repaso de errores"}, function(correct,total,mistakes){
      touchStreak(); addXP(correct*XP_PER_CORRECT); logErrors(mistakes); checkBadges(); save();
      openModal('<div class="big-emo">🔁</div><div class="h2 center">Repaso completado</div>'+
        '<div class="center" style="font-size:38px;font-weight:800;color:var(--brand-ink)">'+pct(correct,total)+'%</div>'+
        '<div class="center small muted">'+correct+'/'+total+' correctas</div>'+
        '<button class="btn btn--block" style="margin-top:12px" data-close="1" data-go="progress">Volver al progreso</button>');
    });
  }

  /* ---------------- Binding de eventos por vista ---------------- */
  function bindView(){
    var v=$("#view");
    v.querySelectorAll("[data-go]").forEach(function(el){ el.addEventListener("click", function(e){ e.preventDefault(); go(el.getAttribute("data-go")); }); });
    v.querySelectorAll("[data-go-month]").forEach(function(el){ el.addEventListener("click", function(){ go("month", el.getAttribute("data-go-month")); }); });
    v.querySelectorAll("[data-back-month]").forEach(function(el){ el.addEventListener("click", function(){ go("month", el.getAttribute("data-back-month")); }); });
    v.querySelectorAll("[data-open-lesson]").forEach(function(el){ el.addEventListener("click", function(){ var p=el.getAttribute("data-open-lesson").split("-"); openLesson(+p[0],+p[1],+p[2]); }); });
    v.querySelectorAll("[data-start-practice]").forEach(function(el){ el.addEventListener("click", function(){ var p=el.getAttribute("data-start-practice").split("-"); startPractice(+p[0],+p[1],+p[2]); }); });
    v.querySelectorAll("[data-open-exam]").forEach(function(el){ el.addEventListener("click", function(){ openExam(el.getAttribute("data-open-exam")); }); });
    v.querySelectorAll("[data-diagnostic]").forEach(function(el){ el.addEventListener("click", function(){ runDiagnostic(); }); });
    v.querySelectorAll("[data-speak]").forEach(function(el){ el.addEventListener("click", function(){ speak(el.getAttribute("data-speak")); }); });
    v.querySelectorAll("[data-toggle-week]").forEach(function(el){ el.addEventListener("click", function(){ var b=$("#wk-"+el.getAttribute("data-toggle-week")); if(b) b.style.display = b.style.display==="none"?"block":"none"; }); });
    v.querySelectorAll("[data-review-errors]").forEach(function(el){ el.addEventListener("click", function(){ reviewErrors(null); }); });

    // Perfil
    var sn=v.querySelector("[data-save-name]"); if(sn) sn.addEventListener("click", function(){ var n=$("#nameInput").value.trim()||"Estudiante"; state.name=n; save(); toast("Nombre guardado ✅"); });
    v.querySelectorAll("[data-set-level]").forEach(function(el){ el.addEventListener("click", function(){ state.level=el.getAttribute("data-set-level"); state.currentMonth=firstMonthOfLevel(state.level); save(); refreshTop(); toast("Nivel: "+state.level); render(); }); });
    var sr=v.querySelector("[data-save-reminder]"); if(sr) sr.addEventListener("click", function(){ state.reminder=$("#reminderInput").value; save(); scheduleReminder(); toast("Recordatorio activado a las "+state.reminder+" 🔔"); render(); });
    var ts=v.querySelector("[data-toggle-sound]"); if(ts) ts.addEventListener("click", function(){ state.sound=!state.sound; save(); render(); });
    var ib=v.querySelector("[data-install]"); if(ib) ib.addEventListener("click", installApp);
    var rs=v.querySelector("[data-reset]"); if(rs) rs.addEventListener("click", function(){ openModal('<div class="h2 center">¿Reiniciar todo?</div><div class="center muted small">Se borrará tu progreso, XP, rachas y medallas.</div><button class="btn btn--block" style="margin-top:14px;background:var(--danger)" id="doReset">Sí, reiniciar</button><button class="btn btn--ghost btn--block" style="margin-top:10px" data-close="1">Cancelar</button>'); var dr=$("#doReset"); if(dr) dr.addEventListener("click", function(){ state=defaultState(); save(); closeModal(); refreshTop(); go("home"); toast("Progreso reiniciado"); }); });

    bindModalCommon();
  }
  function bindModalCommon(){
    var root=$("#modal-root");
    root.querySelectorAll("[data-close],[data-open-lesson],[data-close-to-month],[data-go-month],[data-go],[data-review-list]").forEach(function(el){
      if(el.__bound) return; el.__bound=true;
      el.addEventListener("click", function(){
        var ol=el.getAttribute("data-open-lesson"), ctm=el.getAttribute("data-close-to-month"),
            gm=el.getAttribute("data-go-month"), g=el.getAttribute("data-go"), rv=el.getAttribute("data-review-list");
        if(rv){ reviewErrors(window.__lastMistakes||null); return; }
        closeModal();
        if(ol){ var p=ol.split("-"); openLesson(+p[0],+p[1],+p[2]); return; }
        if(ctm){ go("month",ctm); return; }
        if(gm){ go("month",gm); return; }
        if(g){ go(g); return; }
      });
    });
  }

  function scheduleReminder(){
    if(!state.reminder || !("Notification" in window)) return;
    try{
      if(Notification.permission==="default") Notification.requestPermission();
      var parts=state.reminder.split(":"), now=new Date(), tgt=new Date();
      tgt.setHours(+parts[0], +parts[1], 0, 0);
      if(tgt<=now) return; // solo hoy si aún no pasó
      setTimeout(function(){ try{ if(Notification.permission==="granted") new Notification("Fluentia 🦉", {body:"¡Es hora de tu clase de inglés de hoy!"}); }catch(e){} }, tgt-now);
    }catch(e){}
  }

  /* ---------------- Instalación PWA ---------------- */
  function installApp(){
    var dp = window.__deferredPrompt;
    if(dp && dp.prompt){
      dp.prompt();
      if(dp.userChoice && dp.userChoice.then){
        dp.userChoice.then(function(c){ if(c && c.outcome==="accepted") toast("¡Instalando Fluentia! 🎉"); window.__deferredPrompt=null; });
      }
    } else {
      openModal('<div class="big-emo">📲</div><div class="h2 center">Instalar Fluentia</div>'+
        '<div class="small muted" style="margin-top:10px;line-height:1.7">Si no aparece el diálogo automático, instálala manualmente:<br><br>'+
        '<b>Android (Chrome):</b> menú ⋮ → «Instalar aplicación».<br><br>'+
        '<b>iPhone (Safari):</b> botón Compartir → «Añadir a pantalla de inicio».<br><br>'+
        '<b>PC (Chrome/Edge):</b> icono de instalar ⊕ en la barra de direcciones.</div>'+
        '<button class="btn btn--block" style="margin-top:14px" data-close="1">Entendido</button>');
    }
  }
  window.__fluentiaInstallable = function(){ if(route==="profile") render(); };

  /* ---------------- Bienvenida ---------------- */
  function welcome(){
    openModal('<div class="big-emo">🦉</div><div class="h2 center">¡Bienvenido/a a Fluentia!</div>'+
      '<div class="center muted small" style="margin-bottom:12px">Tu app para aprender inglés de A1 a C2, con clases diarias, exámenes, rachas y medallas. Ya cargamos datos de ejemplo para que la explores.</div>'+
      '<input class="txt-input" id="welcomeName" placeholder="¿Cómo te llamas?" style="margin-bottom:10px"/>'+
      '<button class="btn btn--block" id="wStart">Empezar a aprender</button>'+
      '<button class="btn btn--ghost btn--block" style="margin-top:10px" id="wDiag">Primero, prueba de nivel 🧭</button>');
    $("#wStart").addEventListener("click", function(){ var n=$("#welcomeName").value.trim(); if(n) state.name=n; state.welcomed=true; save(); closeModal(); go("home"); });
    $("#wDiag").addEventListener("click", function(){ var n=$("#welcomeName").value.trim(); if(n) state.name=n; state.welcomed=true; save(); closeModal(); go("exams"); runDiagnostic(); });
  }

  /* ---------------- Init ---------------- */
  function init(){
    load();
    document.querySelectorAll(".nav__btn").forEach(function(b){ b.addEventListener("click", function(){ go(b.getAttribute("data-route")); }); });
    refreshTop();
    setTimeout(function(){
      var sp=$("#splash"); sp.style.opacity="0"; setTimeout(function(){ sp.classList.add("hidden"); },500);
      $("#root").classList.remove("hidden");
      go("home");
      if(!state.welcomed) welcome();
      scheduleReminder();
    }, 1300);
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
