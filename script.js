(function(){
  "use strict";
 
  /* ============ Utilidades matemáticas / generación algorítmica ============ */
  function randInt(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }
  function shuffle(arr){
    const a = arr.slice();
    for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
    return a;
  }
  function sumSeries(from,to,fn){ let s=0; for(let i=from;i<=to;i++) s+=fn(i); return s; }
  function prodSeries(from,to,fn){ let p=1; for(let i=from;i<=to;i++) p*=fn(i); return p; }
 
  /* ============ Generadores de retos: SUMATORIA ============ */
  function genSumProblem(level){
    const templates = {
      1: () => { // Σ i, y Σ constante
        const n = randInt(4,7);
        const kind = Math.random()<0.5 ? 'lin' : 'const';
        if(kind==='const'){
          const c = randInt(2,6);
          const ans = sumSeries(1,n,()=>c);
          return {
            display: `<span class="mono">Σ<sub>i=1</sub><sup>${n}</sup> ${c}</span>`,
            sub: `Suma la constante ${c}, ${n} veces.`,
            answer: ans,
            explain: `Σ<sub>i=1</sub><sup>${n}</sup> ${c} = ${c}·${n} = <b>${ans}</b>. Sumar una constante n veces equivale a multiplicarla por n.`
          };
        } else {
          const ans = sumSeries(1,n,i=>i);
          return {
            display: `<span class="mono">Σ<sub>i=1</sub><sup>${n}</sup> i</span>`,
            sub: `Suma de los primeros ${n} números naturales.`,
            answer: ans,
            explain: `Usando la fórmula de Gauss: Σi = n(n+1)/2 = ${n}(${n}+1)/2 = <b>${ans}</b>.`
          };
        }
      },
      2: () => { // Σ (a*i + b)
        const n = randInt(4,6);
        const a = randInt(2,4);
        const b = randInt(-3,3);
        const bTxt = b===0 ? '' : (b>0 ? ` + ${b}` : ` - ${Math.abs(b)}`);
        const ans = sumSeries(1,n,i=>a*i+b);
        return {
          display: `<span class="mono">Σ<sub>i=1</sub><sup>${n}</sup> (${a}i${bTxt})</span>`,
          sub: `Sumatoria lineal con coeficiente ${a}.`,
          answer: ans,
          explain: `Σ(${a}i${bTxt}) = ${a}·Σi ${b!==0?(b>0?'+ '+b+'·n':'- '+Math.abs(b)+'·n'):''} = ${a}·${sumSeries(1,n,i=>i)} ${b!==0?(b>0?'+':'-')+' '+Math.abs(b)+'·'+n:''} = <b>${ans}</b>.`
        };
      },
      3: () => { // Σ i^2
        const n = randInt(3,5);
        const ans = sumSeries(1,n,i=>i*i);
        return {
          display: `<span class="mono">Σ<sub>i=1</sub><sup>${n}</sup> i²</span>`,
          sub: `Suma de los primeros ${n} cuadrados perfectos.`,
          answer: ans,
          explain: `Σi² = n(n+1)(2n+1)/6 = ${n}(${n+1})(${2*n+1})/6 = <b>${ans}</b>.`
        };
      }
    };
    return templates[level]();
  }
 
  /* ============ Generadores de retos: PRODUCTORIA ============ */
  function genProdProblem(level){
    const templates = {
      1: () => { // n!
        const n = randInt(3,5);
        const ans = prodSeries(1,n,i=>i);
        return {
          display: `<span class="mono">Π<sub>i=1</sub><sup>${n}</sup> i</span>`,
          sub: `Producto de los primeros ${n} números naturales (¡es un factorial!).`,
          answer: ans,
          explain: `Π<sub>i=1</sub><sup>${n}</sup> i = ${n}! = ${Array.from({length:n},(_,k)=>k+1).join('·')} = <b>${ans}</b>.`
        };
      },
      2: () => { // Π c  = c^n
        const n = randInt(3,6);
        const c = randInt(2,3);
        const ans = prodSeries(1,n,()=>c);
        return {
          display: `<span class="mono">Π<sub>i=1</sub><sup>${n}</sup> ${c}</span>`,
          sub: `Multiplica la constante ${c}, ${n} veces.`,
          answer: ans,
          explain: `Π<sub>i=1</sub><sup>${n}</sup> ${c} = ${c}<sup>${n}</sup> = <b>${ans}</b>. Multiplicar una constante n veces equivale a elevarla a la potencia n.`
        };
      },
      3: () => { // Π (i+1)
        const n = randInt(3,5);
        const ans = prodSeries(1,n,i=>i+1);
        return {
          display: `<span class="mono">Π<sub>i=1</sub><sup>${n}</sup> (i+1)</span>`,
          sub: `Producto desplazado: cada factor es i+1.`,
          answer: ans,
          explain: `Los factores son ${Array.from({length:n},(_,k)=>k+2).join('·')} = <b>${ans}</b>. Nota que esto equivale a (n+1)!/1!.`
        };
      }
    };
    return templates[level]();
  }
 
  /* ============ Retos de INDUCCIÓN (predefinidos) ============ */
  const inductionProblems = [
    {
      title:"P(n): 1 + 2 + 3 + ... + n = n(n+1)/2",
      baseN:1,
      baseLHS:"1", baseRHS:"1(1+1)/2 = 1",
      baseOk:true,
      hypText:"Suponga que P(k) es verdadera: 1+2+...+k = k(k+1)/2",
      goalText:"Debemos demostrar P(k+1): 1+2+...+k+(k+1) = (k+1)(k+2)/2",
      options:[
        {text:"k(k+1)/2 + (k+1) = (k+1)[k/2 + 1] = (k+1)(k+2)/2", correct:true,
         why:"Se suma el nuevo término (k+1) a la hipótesis y se factoriza (k+1), obteniendo exactamente la fórmula para n=k+1."},
        {text:"k(k+1)/2 + (k+1) = k(k+2)/2", correct:false,
         why:"No se puede eliminar el (k+1) sumado; falta ese término en el resultado final."},
        {text:"k(k+1)/2 + (k+1) = (k+1)(k+1)/2", correct:false,
         why:"El segundo factor debe ser (k+2), no (k+1) — revisa la factorización."},
        {text:"k(k+1)/2 + (k+1) = k(k+1)(k+2)/2", correct:false,
         why:"Se introdujo un factor k de más; la expresión no simplifica a eso."}
      ]
    },
    {
      title:"P(n): 1 + 3 + 5 + ... + (2n−1) = n²",
      baseN:1,
      baseLHS:"1", baseRHS:"1² = 1",
      baseOk:true,
      hypText:"Suponga que P(k) es verdadera: 1+3+...+(2k−1) = k²",
      goalText:"Debemos demostrar P(k+1): 1+3+...+(2k−1)+(2k+1) = (k+1)²",
      options:[
        {text:"k² + (2k+1) = k² + 2k + 1 = (k+1)²", correct:true,
         why:"El término (k+1)-ésimo de la sucesión es 2(k+1)−1 = 2k+1. Al sumarlo se obtiene el trinomio cuadrado perfecto (k+1)²."},
        {text:"k² + (2k+1) = k² + 2k − 1", correct:false,
         why:"Error de signo: +2k+1 no da −1 al final."},
        {text:"k² + (2k−1) = (k+1)²", correct:false,
         why:"Ese es el término k-ésimo, no el (k+1)-ésimo; falta actualizar el término nuevo."},
        {text:"k² + 2(k+1) = (k+1)²", correct:false,
         why:"El término correcto de la sucesión es 2k+1, no 2(k+1) = 2k+2."}
      ]
    },
    {
      title:"P(n): 2⁰ + 2¹ + ... + 2ⁿ = 2ⁿ⁺¹ − 1",
      baseN:0,
      baseLHS:"2⁰ = 1", baseRHS:"2¹ − 1 = 1",
      baseOk:true,
      hypText:"Suponga que P(k) es verdadera: 2⁰+...+2^k = 2^(k+1) − 1",
      goalText:"Debemos demostrar P(k+1): 2⁰+...+2^k+2^(k+1) = 2^(k+2) − 1",
      options:[
        {text:"(2^(k+1) − 1) + 2^(k+1) = 2·2^(k+1) − 1 = 2^(k+2) − 1", correct:true,
         why:"Se suma el nuevo término 2^(k+1) a la hipótesis; al combinar potencias iguales se duplica y se obtiene 2^(k+2) − 1."},
        {text:"(2^(k+1) − 1) + 2^(k+1) = 2^(2k+2) − 1", correct:false,
         why:"Sumar potencias iguales no multiplica los exponentes; 2^(k+1)+2^(k+1) = 2·2^(k+1), no 2^(2k+2)."},
        {text:"(2^(k+1) − 1) + 2^(k+2) = 2^(k+2) − 1", correct:false,
         why:"El término que corresponde sumar es 2^(k+1) (el siguiente de la serie), no 2^(k+2)."},
        {text:"(2^(k+1) − 1) + 2^(k+1) = 2^(k+1) − 1", correct:false,
         why:"Se perdió el término sumado; el resultado no puede quedar igual a la hipótesis."}
      ]
    }
  ];
 
  /* ============ Estado del juego ============ */
  const state = {
    score:0, lives:3, streak:0, bestStreak:0,
    correctCount:0, totalCount:0,
    stage:1, // 1 sumatoria, 2 productoria, 3 induccion
    qIndex:0, // dentro de la etapa
    sumTotal:5, prodTotal:5, indTotal:inductionProblems.length,
    current:null,
    indStep:1, // 1 base, 2 inductivo
    timer:null, timeLeft:25, timeMax:25,
    locked:false
  };
 
  /* ============ Referencias DOM ============ */
  const el = id => document.getElementById(id);
  const menuScreen = el('menuScreen'), gameScreen = el('gameScreen'), resultsScreen = el('resultsScreen');
  const scoreVal = el('scoreVal'), streakVal = el('streakVal'), heartsWrap = el('hearts');
  const chainFill = el('chainFill');
  const stageTag = el('stageTag'), questionMeta = el('questionMeta');
  const formulaBox = el('formulaBox'), formulaSub = el('formulaSub');
  const answerArea = el('answerArea'), feedback = el('feedback');
  const nextBtnRow = el('nextBtnRow'), nextBtn = el('nextBtn');
  const stepPillWrap = el('stepPillWrap'), pill1 = el('pill1'), pill2 = el('pill2');
  const timerBar = el('timerBar'), timerNum = el('timerNum');
  const CIRC = 150.8;
 
  /* ============ Confetti helper (librería externa) ============ */
  function burst(color){
    if(typeof confetti !== 'function') return;
    confetti({
      particleCount: 60, spread: 65, startVelocity: 32, gravity: 1.1,
      scalar: 0.8, ticks: 90, origin: {x:0.5, y:0.45},
      colors: color || ['#e8a33d','#ffc15e','#3fd9c7']
    });
  }
 
  /* ============ Timer ============ */
  function startTimer(seconds, onExpire){
    clearInterval(state.timer);
    state.timeLeft = seconds; state.timeMax = seconds;
    timerNum.textContent = seconds;
    timerBar.style.strokeDashoffset = 0;
    state.timer = setInterval(()=>{
      state.timeLeft--;
      timerNum.textContent = Math.max(state.timeLeft,0);
      const frac = 1 - (state.timeLeft/state.timeMax);
      timerBar.style.strokeDashoffset = (CIRC*frac).toFixed(1);
      if(state.timeLeft<=0){
        clearInterval(state.timer);
        onExpire();
      }
    },1000);
  }
  function stopTimer(){ clearInterval(state.timer); }
 
  /* ============ HUD ============ */
  function updateHUD(){
    scoreVal.textContent = state.score;
    streakVal.textContent = 'x' + Math.min(1 + Math.floor(state.streak/3), 4);
    const hearts = heartsWrap.querySelectorAll('span');
    hearts.forEach((h,i)=>{ h.classList.toggle('dead', i >= state.lives); });
  }
  function currentMultiplier(){ return Math.min(1 + Math.floor(state.streak/3), 4); }
 
  function updateChain(){
    const totalSteps = state.sumTotal + state.prodTotal + (state.indTotal*2);
    let doneSteps = 0;
    if(state.stage===1) doneSteps = state.qIndex;
    else if(state.stage===2) doneSteps = state.sumTotal + state.qIndex;
    else if(state.stage===3) doneSteps = state.sumTotal + state.prodTotal + ((state.qIndex)*2 + (state.indStep-1));
    else doneSteps = totalSteps;
    const pct = Math.min(100, (doneSteps/totalSteps)*100);
    chainFill.style.width = pct+'%';
    el('lbl-sum').classList.toggle('active', state.stage===1);
    el('lbl-prod').classList.toggle('active', state.stage===2);
    el('lbl-ind').classList.toggle('active', state.stage===3);
  }
 
  /* ============ Flujo de pantallas ============ */
  function showScreen(name){
    menuScreen.classList.toggle('hidden', name!=='menu');
    gameScreen.classList.toggle('hidden', name!=='game');
    resultsScreen.classList.toggle('hidden', name!=='results');
  }
 
  function resetGame(){
    state.score=0; state.lives=3; state.streak=0; state.bestStreak=0;
    state.correctCount=0; state.totalCount=0;
    state.stage=1; state.qIndex=0; state.indStep=1; state.locked=false;
    updateHUD(); updateChain();
  }
 
  el('startBtn').addEventListener('click', ()=>{ resetGame(); showScreen('game'); loadQuestion(); });
  el('retryBtn').addEventListener('click', ()=>{ resetGame(); showScreen('game'); loadQuestion(); });
  el('menuBtn').addEventListener('click', ()=>{ showScreen('menu'); });
 
  /* ============ Carga de preguntas ============ */
  function loadQuestion(){
    feedback.classList.remove('show','ok','bad');
    nextBtnRow.classList.add('hidden');
    state.locked = false;
    updateChain();
 
    if(state.stage===1){
      stageTag.textContent = 'ETAPA 01 · SUMATORIA';
      stepPillWrap.classList.add('hidden');
      questionMeta.textContent = `Reto ${state.qIndex+1} de ${state.sumTotal}`;
      const level = state.qIndex < 2 ? 1 : (state.qIndex < 4 ? 2 : 3);
      state.current = genSumProblem(level);
      renderNumericQuestion();
    } else if(state.stage===2){
      stageTag.textContent = 'ETAPA 02 · PRODUCTORIA';
      stepPillWrap.classList.add('hidden');
      questionMeta.textContent = `Reto ${state.qIndex+1} de ${state.prodTotal}`;
      const level = state.qIndex < 2 ? 1 : (state.qIndex < 4 ? 2 : 3);
      state.current = genProdProblem(level);
      renderNumericQuestion();
    } else if(state.stage===3){
      stageTag.textContent = 'ETAPA 03 · INDUCCIÓN MATEMÁTICA';
      stepPillWrap.classList.remove('hidden');
      questionMeta.textContent = `Proposición ${state.qIndex+1} de ${state.indTotal}`;
      state.current = inductionProblems[state.qIndex];
      if(state.indStep===1) renderInductionBase();
      else renderInductionStep();
    } else {
      finishGame();
    }
  }
 
  /* ---- Render: pregunta numérica (sumatoria / productoria) ---- */
  function renderNumericQuestion(){
    formulaBox.innerHTML = state.current.display;
    formulaSub.textContent = state.current.sub;
    answerArea.innerHTML = `
      <div class="answer-row">
        <input type="number" id="answerInput" class="mono" placeholder="?" autocomplete="off">
        <button class="btn" id="checkBtn">Golpear el yunque</button>
      </div>`;
    const input = el('answerInput');
    const checkBtn = el('checkBtn');
    setTimeout(()=>input.focus(), 50);
    input.addEventListener('keydown', e=>{ if(e.key==='Enter') checkNumeric(); });
    checkBtn.addEventListener('click', checkNumeric);
    startTimer(120, ()=> handleTimeout());
  }
 
  function checkNumeric(){
    if(state.locked) return;
    const input = el('answerInput');
    const val = parseFloat(input.value);
    stopTimer();
    state.locked = true;
    const isCorrect = (val === state.current.answer);
    state.totalCount++;
    if(isCorrect) registerCorrect(); else registerWrong();
    showFeedback(isCorrect, state.current.explain);
    input.disabled = true;
    el('checkBtn').disabled = true;
  }
 
  function handleTimeout(){
    if(state.locked) return;
    state.locked = true;
    state.totalCount++;
    registerWrong();
    const inp = el('answerInput');
    if(inp) inp.disabled = true;
    const btn = el('checkBtn');
    if(btn) btn.disabled = true;
    showFeedback(false, (state.current.explain || 'Se acabó el tiempo.'), true);
  }
 
  /* ---- Render: inducción, paso 1 (caso base) ---- */
  function renderInductionBase(){
    pill1.className = 'active'; pill2.className='';
    formulaBox.innerHTML = `<span class="mono" style="font-size:18px;">${state.current.title}</span>`;
    formulaSub.textContent = `Verifica el caso base, n = ${state.current.baseN}`;
    answerArea.innerHTML = `
      <div style="background:#101218;border:1px solid var(--iron-line);border-radius:10px;padding:16px;margin-bottom:14px;font-family:'JetBrains Mono',monospace;text-align:center;font-size:15px;">
        Lado izquierdo: ${state.current.baseLHS} &nbsp;&nbsp;|&nbsp;&nbsp; Lado derecho: ${state.current.baseRHS}
      </div>
      <div class="answer-row">
        <button class="btn" id="baseYes">✔ Se cumple la base</button>
        <button class="btn secondary" id="baseNo">✘ No se cumple</button>
      </div>`;
    el('baseYes').addEventListener('click', ()=> checkBase(true));
    el('baseNo').addEventListener('click', ()=> checkBase(false));
    startTimer(120, ()=> handleIndTimeout());
  }
 
  function checkBase(said){
    if(state.locked) return;
    stopTimer();
    state.locked = true;
    const isCorrect = (said === state.current.baseOk);
    state.totalCount++;
    if(isCorrect) registerCorrect(90); else registerWrong();
    showFeedback(isCorrect, `Para n=${state.current.baseN}: ${state.current.baseLHS} y ${state.current.baseRHS}. La base ${state.current.baseOk? 'sí' : 'no'} se cumple — es el punto de partida de la inducción.`);
    document.querySelectorAll('#answerArea button').forEach(b=>b.disabled=true);
  }
 
  /* ---- Render: inducción, paso 2 (paso inductivo) ---- */
  function renderInductionStep(){
    pill1.className='done'; pill2.className='active';
    formulaBox.innerHTML = `<span class="mono" style="font-size:16px;">${state.current.hypText}</span>`;
    formulaSub.textContent = state.current.goalText;
    const opts = shuffle(state.current.options.map((o,i)=>({...o, idx:i})));
    answerArea.innerHTML = `<div class="options-grid" id="optsGrid"></div>`;
    const grid = el('optsGrid');
    opts.forEach(o=>{
      const b = document.createElement('button');
      b.className='opt-btn';
      b.innerHTML = o.text;
      b.addEventListener('click', ()=> checkInductiveStep(o, b));
      grid.appendChild(b);
    });
    startTimer(120, ()=> handleIndTimeout());
  }
 
  function checkInductiveStep(opt, btnEl){
    if(state.locked) return;
    stopTimer();
    state.locked = true;
    state.totalCount++;
    const isCorrect = opt.correct;
    if(isCorrect) registerCorrect(150); else registerWrong();
    document.querySelectorAll('.opt-btn').forEach(b=>{
      b.disabled = true;
      if(b===btnEl) b.classList.add(isCorrect ? 'correct' : 'wrong');
    });
    if(!isCorrect){
      const correctBtn = [...document.querySelectorAll('.opt-btn')].find(b=>b.innerHTML===state.current.options.find(o=>o.correct).text);
      if(correctBtn) correctBtn.classList.add('correct');
    }
    showFeedback(isCorrect, opt.why);
  }
 
  function handleIndTimeout(){
    if(state.locked) return;
    state.locked = true;
    state.totalCount++;
    registerWrong();
    document.querySelectorAll('#answerArea button').forEach(b=>b.disabled=true);
    showFeedback(false, 'Se enfrió el metal antes de completar el sello.', true);
  }
 
  /* ============ Registro de resultados ============ */
  function registerCorrect(base){
    const pts = (base || 100) * currentMultiplier();
    state.score += pts;
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.correctCount++;
    updateHUD();
    burst();
  }
  function registerWrong(){
    state.streak = 0;
    state.lives = Math.max(0, state.lives-1);
    updateHUD();
  }
 
  function showFeedback(isCorrect, text, isTimeout){
    feedback.classList.add('show', isCorrect?'ok':'bad');
    feedback.classList.remove(isCorrect?'bad':'ok');
    const prefix = isTimeout ? '⏱️ <b>Tiempo agotado.</b> ' : (isCorrect ? '✅ <b>¡Correcto!</b> ' : '❌ <b>No exactamente.</b> ');
    feedback.innerHTML = prefix + text;
    nextBtnRow.classList.remove('hidden');
    if(state.lives<=0){
      nextBtn.textContent = 'Ver resultado final →';
    } else {
      nextBtn.textContent = 'Siguiente reto →';
    }
  }
 
  nextBtn.addEventListener('click', advance);
 
  function advance(){
    updateHUD();
    if(state.lives<=0){ finishGame(); return; }
 
    if(state.stage===1){
      state.qIndex++;
      if(state.qIndex>=state.sumTotal){ state.stage=2; state.qIndex=0; }
    } else if(state.stage===2){
      state.qIndex++;
      if(state.qIndex>=state.prodTotal){ state.stage=3; state.qIndex=0; state.indStep=1; }
    } else if(state.stage===3){
      if(state.indStep===1){ state.indStep=2; }
      else {
        state.indStep=1; state.qIndex++;
        if(state.qIndex>=state.indTotal){ finishGame(); return; }
      }
    }
    loadQuestion();
  }
 
  /* ============ Fin del juego ============ */
  function finishGame(){
    stopTimer();
    showScreen('results');
    updateChain();
    const acc = state.totalCount ? Math.round((state.correctCount/state.totalCount)*100) : 0;
    el('statScore').textContent = state.score;
    el('statAcc').textContent = acc + '%';
    el('statStreak').textContent = state.bestStreak;
 
    let rank, sub;
    if(state.lives<=0){
      rank='Aprendiz de Forja'; sub='La fragua se apagó — vuelve a intentarlo, cada intento afila tu razonamiento.';
    } else if(acc>=90){
      rank='Maestro Herrero del Infinito'; sub='Dominio absoluto de sumatorias, productorias e inducción.';
    } else if(acc>=70){
      rank='Herrero Experto'; sub='Cadena sólida — pocos eslabones débiles.';
    } else if(acc>=50){
      rank='Herrero Aprendiz'; sub='Buen avance, aún hay grietas en la cadena.';
    } else {
      rank='Aprendiz de Forja'; sub='Sigue practicando las fórmulas para fortalecer tu forja.';
    }
    el('rankTitle').textContent = rank;
    el('rankSub').textContent = sub;
    el('summaryNote').innerHTML = `
      <b style="color:var(--parchment)">Repaso rápido:</b><br>
      • <b>Sumatoria (Σ)</b>: suma acumulada de términos según un patrón e índice.<br>
      • <b>Productoria (Π)</b>: producto acumulado de términos, base del factorial y potencias.<br>
      • <b>Inducción matemática</b>: se prueba un caso base y se demuestra que si P(k) es verdadera, entonces P(k+1) también lo es — así la propiedad se cumple para todo n.
    `;
    if(state.lives>0 && acc>=70) burst(['#3fd9c7','#ffc15e','#5bd68a']);
  }
 
})();