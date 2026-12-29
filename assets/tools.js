// Form values are used in memory only. All generated markup uses validated numbers
// and fixed labels. Inputs have no name attributes and never enter a URL.
// Text shown by the tools, in the page's language. Keep both lists the same.
const spanish = document.documentElement.lang === 'es';
const plural = (n,one,many) => n===1 ? one : many;
const text = spanish ? {
  invalid:'Revisa el campo marcado y escribe un valor dentro del rango permitido.',
  reps:n=>plural(n,'repetición','repeticiones'), Set:'Serie', Workout:'Entrenamiento',
  sets:n=>plural(n,'serie','series'), workouts:n=>plural(n,'entrenamiento','entrenamientos'),
  timed:'Cronometrar series · 30 s de trabajo / 45 s de descanso', complete:'¡Meta cumplida!',
  progress:(done,left)=>done+' hechas · faltan '+left, rest:'Descanso', planned:'Tiempo previsto',
  pause:'Pausar', resume:'Seguir', skip:'Saltar intervalo', over:'¡Se acabó el tiempo!', finished:'Terminaste todos los intervalos.',
  total:'en total', finishSet:'Terminar serie', undo:'Deshacer', repsHead:'Repeticiones',
  tooManySets:'Elige un número de series que no supere el total de flexiones.', reached:'¡Llegaste a tu meta!', completed:'hechas',
  work:'Trabajo', of:'de', minute:'Minuto', ready:'Prepárate', lower:'Baja', hold:'Aguanta', press:'Sube',
  about:'Unas', minutes:'minutos', kcalNote:'Total estimado del tiempo activo, con la energía que usas en reposo. Los resultados varían en cada persona.',
  sec:'s', activity:'Actividad', time:'Tiempo', breaks:n=>plural(n,'pausa','pausas'), inVolume:'de volumen',
  session:'Sesión', volume:'Volumen', first:'Primera', second:'Segunda', smaller:'Usa un aumento más pequeño para este objetivo.',
  at:'al', before:'Antes de redondear', percentage:'Porcentaje', rounded:'Peso redondeado',
  bar:'El total debe ser al menos el peso de la barra vacía.', small:(a,b)=>'Ese peso necesita discos más pequeños. Prueba con '+a+' o '+b+'.',
  side:'por lado', plate:'Disco', count:'Cantidad por lado', empty:'Usa la barra vacía.',
  pace:'Revisa la distancia y el tiempo. El ritmo debe estar entre 1 y 60 minutos por km.', distance:'Distancia', elapsed:'Tiempo acumulado (min:s)'
} : {
  invalid:'Check the highlighted field and enter a value in the allowed range.',
  reps:n=>plural(n,'rep','reps'), Set:'Set', Workout:'Workout',
  sets:n=>plural(n,'set','sets'), workouts:n=>plural(n,'workout','workouts'),
  timed:'Time sets · 30s work / 45s rest', complete:'Goal complete!',
  progress:(done,left)=>done+' done · '+left+' left', rest:'Rest', planned:'Planned time',
  pause:'Pause', resume:'Resume', skip:'Skip interval', over:'Time’s up!', finished:'All intervals finished.',
  total:'total', finishSet:'Finish set', undo:'Undo', repsHead:'Reps',
  tooManySets:'Choose no more sets than total reps.', reached:'Goal reached!', completed:'completed',
  work:'Work', of:'of', minute:'Minute', ready:'Get ready', lower:'Lower', hold:'Hold', press:'Press',
  about:'About', minutes:'minutes', kcalNote:'Estimated total during active time, including resting energy. Individual results vary.',
  sec:'sec', activity:'Activity', time:'Time', breaks:n=>plural(n,'break','breaks'), inVolume:'in volume',
  session:'Session', volume:'Volume', first:'First', second:'Second', smaller:'Use a smaller increment for this target.',
  at:'at', before:'Before rounding', percentage:'Percentage', rounded:'Rounded load',
  bar:'The total must be at least the empty bar weight.', small:(a,b)=>'That load needs smaller plates. Try '+a+' or '+b+'.',
  side:'per side', plate:'Plate', count:'Count per side', empty:'Use the empty bar.',
  pace:'Check your distance and time. Enter a pace between 1 and 60 minutes per km.', distance:'Distance', elapsed:'Elapsed (min:sec)'
};
const form = document.querySelector('[data-tool]');
const tool = form.dataset.tool;
const fields = form.querySelector('fieldset');
const controls = [...fields.querySelectorAll('input, select')];
const submit = document.querySelector('#submit');
const result = document.querySelector('#result');
const error = document.querySelector('#error');
let interval;
let historyLog = [];
const sequence = (n, fn) => Array.from({length:n}, (_,i) => fn(i));
const sum = numbers => numbers.reduce((a,b) => a+b,0);
const format = n => n.toLocaleString(spanish?'es-419':'en-US',{maximumFractionDigits:3});
const time = seconds => {
  const t = Math.round(seconds);
  return Math.floor(t/60) + ':' + String(t%60).padStart(2,'0');
};
const table = (a,b,rows) => '<table><thead><tr><th>'+a+'</th><th>'+b+
  '</th></tr></thead><tbody>'+rows.map(([k,v])=>'<tr><td>'+k+'</td><td>'+v+'</td></tr>').join('')+'</tbody></table>';
function show(title, body) {
  result.innerHTML = '<h2>'+title+'</h2>'+body;
}
function fail(message, input=0) {
  error.textContent = message;
  controls[input]?.focus();
}
function reset() {
  clearInterval(interval);
  fields.disabled = false;
  submit.hidden = false;
  result.replaceChildren();
  error.textContent = '';
  historyLog = [];
}
form.addEventListener('reset',reset);
form.addEventListener('input',reset);
form.addEventListener('invalid', () => {
  error.textContent = text.invalid;
},true);
if (tool==='push-up-calories') {
  controls[1].addEventListener('change', () => {
    const pounds = controls[1].value === 'lb';
    const weight = controls[0];
    const value = weight.valueAsNumber;
    const valid = weight.validity.valid;
    weight.min = pounds ? 55.1 : 25;
    weight.max = pounds ? 771.6 : 350;
    weight.value = valid ? (pounds ? value/0.45359237 : value*0.45359237).toFixed(1) : '';
  });
  form.addEventListener('reset', () => {controls[0].min=25;controls[0].max=350;});
}
if (tool==='barbell-plates') {
  controls[0].addEventListener('change', () => {
    const pounds = controls[0].value === 'lb';
    controls[1].value = pounds ? 225 : 100;
    controls[2].value = pounds ? 45 : 20;
  });
}
function split(total,n) {
  return sequence(n,i=> Math.floor(total/n)+(i<total%n?1:0));
}
function plan(reps,unit='Set') {
  const total = sum(reps);
  const units = unit==='Set' ? text.sets : text.workouts;
  show(format(total)+' '+text.reps(total)+' · '+reps.length+' '+units(reps.length),
    '<p id="progress"></p><div class="checklist">'+reps.map((n,i)=>
      '<label><input type="checkbox"><span>'+text[unit]+' '+(i+1)+'<br><b>'+n+' '+text.reps(n)+'</b></span></label>'
    ).join('')+'</div><button type="button" class="secondary" id="timed">'+text.timed+'</button><div id="plan-timer"></div>');
  const boxes = [...result.querySelectorAll('input')];
  const timed = result.querySelector('#timed');
  const progress = () => {
    const done = sum(reps.filter((_,i)=>boxes[i].checked));
    timed.disabled = done===total;
    result.querySelector('#progress').textContent = done===total?text.complete:text.progress(format(done),format(total-done));
  };
  boxes.forEach(box=>box.addEventListener('change',progress));
  progress();
  if (unit!=='Set') timed.remove();
  else timed.onclick = () => {
    const remaining = reps.flatMap((count,i)=>boxes[i].checked?[]:[[text.Set+' '+(i+1)+' · '+count+' '+text.reps(count),30]]);
    if (!remaining.length) return;
    timed.remove();
    const host = result.querySelector('#plan-timer');
    start(rounds(remaining,45), host);
    host.scrollIntoView({block:'nearest'});
  };
}
function rounds(work,rest) {
  return work.flatMap((phase,i)=> i && rest ? [[text.rest,rest],phase] : [phase]);
}
// Recompute from elapsed time instead of assuming an exact tick interval.
function start(phases,host=result) {
  const full = sum(phases.map(p=>p[1]));
  fields.disabled = true;
  submit.hidden = true;
  host.innerHTML = '<div class="timer"><h2 id="phase"></h2><output aria-live="off"></output><p>'+text.planned+' · '+time(full)+'</p><div class="actions"><button class="btn" id="pause">'+text.pause+'</button><button class="secondary" id="skip">'+text.skip+'</button></div></div>';
  const phase = host.querySelector('#phase');
  const clock = host.querySelector('output');
  const pause = host.querySelector('#pause');
  const skip = host.querySelector('#skip');
  let began = Date.now(), paused = null, index = 0;
  const paint = () => {
    const now = paused ?? Date.now();
    while(index<phases.length && now-began >= phases[index][1]*1000) {
      began += phases[index++][1]*1000;
    }
    if(index===phases.length) {
      clearInterval(interval);
      host.innerHTML = '<h2>'+text.over+'</h2><p>'+text.finished+'</p>';
      fields.disabled = false;
      submit.hidden = false;
      return;
    }
    if(phase.textContent!==phases[index][0]) phase.textContent = phases[index][0];
    const stamp = time(Math.ceil(phases[index][1]-(now-began)/1000));
    if(clock.textContent!==stamp) clock.textContent=stamp;
  };
  pause.onclick=()=>{
    if(paused===null) paused=Date.now();
    else {began+=Date.now()-paused; paused=null;}
    pause.textContent=paused===null?text.pause:text.resume;
    paint();
  };
  skip.onclick=()=>{index++;began=paused??Date.now();paint();};
  paint();
  interval = setInterval(paint,100);
}
function counter() {
  const sets = [0];
  for(const entry of historyLog) {
    if(entry==='end') sets.push(0);
    else sets[sets.length-1]++;
  }
  const current = sets.at(-1);
  show(current+' '+text.reps(current)+' · '+text.Set+' '+sets.length,
    '<p>'+(spanish?sum(sets)+' '+text.reps(sum(sets))+' '+text.total:sum(sets)+' total reps')+'</p><div class="actions"><button id="end" class="secondary">'+text.finishSet+'</button><button id="undo" class="secondary">'+text.undo+'</button></div>'+
    (sets.length>1 ? table(text.Set,text.repsHead,sets.slice(0,-1).map((n,i)=>[i+1,n])) : ''));
  const end = result.querySelector('#end'), undo = result.querySelector('#undo');
  end.disabled = !current;
  undo.disabled = !historyLog.length;
  end.onclick=()=>{historyLog.push('end');counter();};
  undo.onclick=()=>{historyLog.pop();counter();};
}
const calculators = {
  'push-up-calculator'(total,n) {
    if(n>total) return fail(text.tooManySets,1);
    plan(split(total,n));
  },
  'push-up-challenge'(target,done,n) {
    if(done>=target) return show(text.reached,'<p>'+format(done)+' '+text.reps(done)+' '+text.completed+'.</p>');
    plan(split(target-done,Math.min(target-done,n)),'Workout');
  },
  'push-up-pyramid'(first,step,n) {
    const up = sequence(n,i=>first+step*i);
    plan([...up,...up.slice(0,-1).reverse()]);
  },
  'push-up-counter'(){historyLog.push('rep');counter();},
  'push-up-timer'(n,work,rest) {
    start(rounds(sequence(n,i=>[text.work+' · '+(i+1)+' '+text.of+' '+n,work]),rest));
  },
  'emom-timer'(n,reps) {
    start(sequence(n,i=>[text.minute+' '+(i+1)+' '+text.of+' '+n+' · '+reps+' '+text.reps(reps)+' ('+n*reps+' '+text.total+')',60]));
  },
  'push-up-tempo'(n,down,hold,up) {
    const phases = [[text.ready,3]];
    for(let i=1;i<=n;i++) {
      const mark=' · '+i+' '+text.of+' '+n;
      phases.push([text.lower+mark,down]);
      if(hold) phases.push([text.hold+mark,hold]);
      phases.push([text.press+mark,up]);
    }
    start(phases);
  },
  'push-up-calories'(weight,unit,minutes,met) {
    const kg = weight*(unit==='lb'?0.45359237:1);
    const kcal = met*kg*minutes/60;
    show(text.about+' '+(kcal<1?kcal.toFixed(2):Math.round(kcal))+' kcal',
      '<p>'+met+(spanish?' MET × ':' METs × ')+format(kg)+' kg × '+minutes+' '+text.minutes+' ÷ 60</p><p>'+text.kcalNote+'</p>');
  },
  'workout-duration'(sets,reps,seconds,rest) {
    const work=sets*reps*seconds, breaks=(sets-1)*rest;
    const duration=s=>Math.floor(s/60)+' min '+s%60+' '+text.sec;
    show(duration(work+breaks),table(text.activity,text.time,[[text.work+' · '+sets*reps+' '+text.reps(sets*reps),duration(work)],[text.rest+' · '+(sets-1)+' '+text.breaks(sets-1),duration(breaks)]]));
  },
  'workout-volume'(a,b,c,d,e,f,unit) {
    const first=a*b*c, second=d*e*f, change=(second/first-1)*100;
    show((change>0?'+':'')+format(change)+'% '+text.inVolume,table(text.session,text.volume,[
      [text.first+' · '+a*b+' '+text.reps(a*b),format(first)+' '+unit],[text.second+' · '+d*e+' '+text.reps(d*e),format(second)+' '+unit]]));
  },
  'lifting-percentages'(max,unit,step,target) {
    const raw=p=>max*p/100;
    const load=p=>Math.round(raw(p)/step+1e-10)*step;
    if(!load(target)) return fail(text.smaller,2);
    show(format(load(target))+' '+unit+' '+text.at+' '+target+'%','<p>'+text.before+' · '+format(raw(target))+' '+unit+'</p>'+
      table(text.percentage,text.rounded,sequence(11,i=>50+i*5).map(p=>[p+'%',format(load(p))+' '+unit])));
  },
  'barbell-plates'(unit,total,bar) {
    if(total<bar) return fail(text.bar,1);
    const plates=unit==='kg'?[25,20,15,10,5,2.5,1.25]:[45,35,25,10,5,2.5];
    let left=(total-bar)/2;
    const rows=[];
    for(const size of plates){
      const n=Math.floor(left/size);
      if(n) rows.push([size+' '+unit,n]);
      left-=size*n;
    }
    if(left) return fail(text.small((total-2*left)+' '+unit,(total-2*left+2*plates.at(-1))+' '+unit),1);
    show((total-bar)/2+' '+unit+' '+text.side,rows.length?table(text.plate,text.count,rows):'<p>'+text.empty+'</p>');
  },
  'running-pace'(distance,unit,minutes,seconds) {
    const total=minutes*60+seconds,km=distance*(unit==='mi'?1.609344:1);
    if(total<km*60 || total>km*3600) return fail(text.pace,2);
    show(time(total/km)+' / km · '+time(total/km*1.609344)+' / mi','<p>'+format(3600*km/total)+' km/h</p>'+
      table(text.distance,text.elapsed,sequence(Math.ceil(distance),i=>{
        const d=Math.min(distance,i+1);
        return [d+' '+unit,time(total*d/distance)];
      })));
  }
};
form.addEventListener('submit',event=>{
  event.preventDefault();
  if(fields.disabled) return;
  error.textContent='';
  if(!form.reportValidity()) return;
  const values=controls.map(el=>el.type==='number'?el.valueAsNumber:
    Number.isFinite(Number(el.value))?Number(el.value):el.value);
  calculators[tool](...values);
  if (tool!=='push-up-counter' && result.firstElementChild) {
    const target = result.querySelector('.timer') || result.firstElementChild;
    if (target.getBoundingClientRect().bottom > innerHeight-90) target.scrollIntoView({block:'center'});
  }
});
