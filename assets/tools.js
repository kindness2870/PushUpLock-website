// Form values are used in memory only. All generated markup uses validated numbers
// and fixed labels. Inputs have no name attributes and never enter a URL.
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
const format = n => n.toLocaleString('en-US',{maximumFractionDigits:3});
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
  error.textContent = 'Check the highlighted field and enter a value in the allowed range.';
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
  show(format(total)+' reps · '+reps.length+' '+unit.toLowerCase()+(reps.length===1?'':'s'),
    '<p id="progress"></p><div class="checklist">'+reps.map((n,i)=>
      '<label><input type="checkbox"><span>'+unit+' '+(i+1)+'<br><b>'+n+(n===1?' rep':' reps')+'</b></span></label>'
    ).join('')+'</div><button type="button" class="secondary" id="timed">Time sets · 30s work / 45s rest</button><div id="plan-timer"></div>');
  const boxes = [...result.querySelectorAll('input')];
  const timed = result.querySelector('#timed');
  const progress = () => {
    const done = sum(reps.filter((_,i)=>boxes[i].checked));
    timed.disabled = done===total;
    result.querySelector('#progress').textContent = done===total?'Goal complete!':format(done)+' done · '+format(total-done)+' left';
  };
  boxes.forEach(box=>box.addEventListener('change',progress));
  progress();
  if (unit!=='Set') timed.remove();
  else timed.onclick = () => {
    const remaining = reps.flatMap((count,i)=>boxes[i].checked?[]:[['Set '+(i+1)+' · '+count+' reps',30]]);
    if (!remaining.length) return;
    timed.remove();
    const host = result.querySelector('#plan-timer');
    start(rounds(remaining,45), host);
    host.scrollIntoView({block:'nearest'});
  };
}
function rounds(work,rest) {
  return work.flatMap((phase,i)=> i && rest ? [['Rest',rest],phase] : [phase]);
}
// Recompute from elapsed time instead of assuming an exact tick interval.
function start(phases,host=result) {
  const full = sum(phases.map(p=>p[1]));
  fields.disabled = true;
  submit.hidden = true;
  host.innerHTML = '<div class="timer"><h2 id="phase"></h2><output aria-live="off"></output><p>Planned time · '+time(full)+'</p><div class="actions"><button class="btn" id="pause">Pause</button><button class="secondary" id="skip">Skip interval</button></div></div>';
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
      host.innerHTML = '<h2>Time’s up!</h2><p>All intervals finished.</p>';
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
    pause.textContent=paused===null?'Pause':'Resume';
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
  show(current+(current===1?' rep':' reps')+' · Set '+sets.length,
    '<p>'+sum(sets)+' total reps</p><div class="actions"><button id="end" class="secondary">Finish set</button><button id="undo" class="secondary">Undo</button></div>'+
    (sets.length>1 ? table('Set','Reps',sets.slice(0,-1).map((n,i)=>[i+1,n])) : ''));
  const end = result.querySelector('#end'), undo = result.querySelector('#undo');
  end.disabled = !current;
  undo.disabled = !historyLog.length;
  end.onclick=()=>{historyLog.push('end');counter();};
  undo.onclick=()=>{historyLog.pop();counter();};
}
const calculators = {
  'push-up-calculator'(total,n) {
    if(n>total) return fail('Choose no more sets than total reps.',1);
    plan(split(total,n));
  },
  'push-up-challenge'(target,done,n) {
    if(done>=target) return show('Goal reached!','<p>'+format(done)+' reps completed.</p>');
    plan(split(target-done,Math.min(target-done,n)),'Workout');
  },
  'push-up-pyramid'(first,step,n) {
    const up = sequence(n,i=>first+step*i);
    plan([...up,...up.slice(0,-1).reverse()]);
  },
  'push-up-counter'(){historyLog.push('rep');counter();},
  'push-up-timer'(n,work,rest) {
    start(rounds(sequence(n,i=>['Work · '+(i+1)+' of '+n,work]),rest));
  },
  'emom-timer'(n,reps) {
    start(sequence(n,i=>['Minute '+(i+1)+' of '+n+' · '+reps+' reps ('+n*reps+' total)',60]));
  },
  'push-up-tempo'(n,down,hold,up) {
    const phases = [['Get ready',3]];
    for(let i=1;i<=n;i++) {
      const mark=' · '+i+' of '+n;
      phases.push(['Lower'+mark,down]);
      if(hold) phases.push(['Hold'+mark,hold]);
      phases.push(['Press'+mark,up]);
    }
    start(phases);
  },
  'push-up-calories'(weight,unit,minutes,met) {
    const kg = weight*(unit==='lb'?0.45359237:1);
    const kcal = met*kg*minutes/60;
    show('About '+(kcal<1?kcal.toFixed(2):Math.round(kcal))+' kcal',
      '<p>'+met+' METs × '+format(kg)+' kg × '+minutes+' minutes ÷ 60</p><p>Estimated total during active time, including resting energy. Individual results vary.</p>');
  },
  'workout-duration'(sets,reps,seconds,rest) {
    const work=sets*reps*seconds, breaks=(sets-1)*rest;
    const duration=s=>Math.floor(s/60)+' min '+s%60+' sec';
    show(duration(work+breaks),table('Activity','Time',[['Work · '+sets*reps+' reps',duration(work)],['Rest · '+(sets-1)+' breaks',duration(breaks)]]));
  },
  'workout-volume'(a,b,c,d,e,f,unit) {
    const first=a*b*c, second=d*e*f, change=(second/first-1)*100;
    show((change>0?'+':'')+format(change)+'% in volume',table('Session','Volume',[
      ['First · '+a*b+' reps',format(first)+' '+unit],['Second · '+d*e+' reps',format(second)+' '+unit]]));
  },
  'lifting-percentages'(max,unit,step,target) {
    const raw=p=>max*p/100;
    const load=p=>Math.round(raw(p)/step+1e-10)*step;
    if(!load(target)) return fail('Use a smaller increment for this target.',2);
    show(format(load(target))+' '+unit+' at '+target+'%','<p>Before rounding · '+format(raw(target))+' '+unit+'</p>'+
      table('Percentage','Rounded load',sequence(11,i=>50+i*5).map(p=>[p+'%',format(load(p))+' '+unit])));
  },
  'barbell-plates'(unit,total,bar) {
    if(total<bar) return fail('The total must be at least the empty bar weight.',1);
    const plates=unit==='kg'?[25,20,15,10,5,2.5,1.25]:[45,35,25,10,5,2.5];
    let left=(total-bar)/2;
    const rows=[];
    for(const size of plates){
      const n=Math.floor(left/size);
      if(n) rows.push([size+' '+unit,n]);
      left-=size*n;
    }
    if(left) return fail('That load needs smaller plates. Try '+(total-2*left)+' '+unit+' or '+(total-2*left+2*plates.at(-1))+' '+unit+'.',1);
    show((total-bar)/2+' '+unit+' per side',rows.length?table('Plate','Count per side',rows):'<p>Use the empty bar.</p>');
  },
  'running-pace'(distance,unit,minutes,seconds) {
    const total=minutes*60+seconds,km=distance*(unit==='mi'?1.609344:1);
    if(total<km*60 || total>km*3600) return fail('Check your distance and time. Enter a pace between 1 and 60 minutes per km.',2);
    show(time(total/km)+' / km · '+time(total/km*1.609344)+' / mi','<p>'+format(3600*km/total)+' km/h</p>'+
      table('Distance','Elapsed (min:sec)',sequence(Math.ceil(distance),i=>{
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
