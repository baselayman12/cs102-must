/* Final Hub. The study bank, timed papers and challenge all resolve the same
   printed IDs. Student answers stay in the current browser. */
(() => {
  'use strict';
  if (!window.CS102Final) return;
  const {data, exams} = window.CS102Final;
  const all = Object.keys(data);
  const examIDs = new Set(Object.values(exams).flat());
  const types = {P:'Write a Program', O:'Find the Output', T:'True / False', M:'Multiple Choice'};
  const chapters = ['كل الفصول','مقدمة وكتابة الكود','الحسابات والمعاملات','الشروط والاختيار','الحلقات','الدوال والاستدعاء الذاتي','المراجع ونطاق المتغيرات','المؤشرات','المصفوفات','الهياكل'];
  const points = {P:6,O:2,T:0.5,M:1};
  const labels = {P:'البرامج', O:'تتبّع الكود', T:'صح وغلط', M:'الاختيارات'};
  const rubric = ['عرّفت البيانات وقرأت المدخلات المطلوبة','استخدمت الدالة أو نوع البيانات المطلوب','نفّذت العملية الحسابية أو المنطق بشكل صحيح','ظبطت حدود التكرار أو التحديث أو القيمة الراجعة','طبعت النتيجة بالترتيب المطلوب','كتبت برنامجًا كاملًا بصياغة C++ سليمة'];
  const ranks = [[20,'شيخ القبيلة'],[17,'فارس الـ ⁦C++⁩'],[14,'محارب الـ Loops'],[10,'ناجٍ من المذبحة'],[5,'والله كانت شغّالة عندي'],[0,'منفي إلى جروب أولياء الأمور']];
  const $ = selector => document.querySelector(selector);
  const root = $('#hub');
  const modal = $('#confirm');
  const bankPDF = 'final/CS102_Practice_Bank.pdf';
  const mockPDF = 'final/CS102_Mock_Exams.pdf';
  const escape = text => String(text ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const inline = text => escape(text).replace(/`([^`]+)`/g,'<code dir="ltr">$1</code>');
  const icon = name => `<i aria-hidden="true" class="fas fa-${name}"></i>`;
  const btn = (a,text,cls='btn-secondary',more='') => `<button type="button" class="btn ${cls}" data-act="${a}" ${more}>${text}</button>`;
  const link = (to,text,cls='btn-secondary') => `<a class="btn ${cls}" href="#${to}">${text}</a>`;
  const progress = (n,max) => `<progress value="${n}" max="${max}" aria-label="التقدم">${n}/${max}</progress>`;
  const time = secs => [Math.floor(secs/3600),Math.floor(secs/60)%60,secs%60].slice(secs>=3600?0:1).map(v=>String(v).padStart(2,'0')).join(':');
  const examLabel = key => key==='tribe'?'تحدّي قبيلة بني البرمجة':'امتحان '+key;
  const back = (title,desc='',to='home') => `<div class="heading"><a href="#${to}" class="back">${icon('arrow-right')} ${to==='home'?'موقعة الفاينل':to==='bank'?'بنك الأسئلة':'رجوع'}</a><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div>`;

  let noticeTimer, active, shareFile, drawing=0;
  let storeOK = true;
  const storageKey='must.cs102.final.v1';
  let state;
  function load(){
    try { state=JSON.parse(localStorage.getItem(storageKey)); }
    catch { storeOK=false; }
    if(!state?.games || !state?.practice) state={games:{},practice:{},chapter:0,type:'',status:'',list:[],pos:0};
  }
  load();
  function save(){
    try {localStorage.setItem(storageKey,JSON.stringify(state));}
    catch {storeOK=false;}
    $('#temporary').hidden=storeOK;
  }
  function notice(msg){
    const el=$('#notice');
    clearTimeout(noticeTimer);
    el.hidden=false;
    el.textContent=msg;
    noticeTimer=setTimeout(()=>el.hidden=true,3400);
  }
  function ask(title,info,yes,action){
    modal.innerHTML=`<h2 id="ask">${title}</h2><p>${info}</p><div class="actions">${btn('confirm',yes,'btn-glow') }${btn('cancel','رجوع')}</div>`;
    modal.onclick=e=>{
      const a=e.target.closest('button')?.dataset.act;
      if(!a)return;
      modal.close();
      if(a==='confirm')action();
    };
    modal.showModal();
  }
  function go(hash){
    if(location.hash==='#'+hash)render();
    else location.hash=hash;
  }
  function topPage(){
    window.scrollTo({top:0,behavior:'instant'});
    root.focus({preventScroll:true});
  }
  function mount(html,scroll=true){
    root.innerHTML=html;
    document.title=($('#hub h1')?.textContent||'موقعة الفاينل')+' | CS 102';
    if(scroll)topPage();
  }
  function code(txt,highlight=true){
    const color = token => /^["']/.test(token)?'literal':/^\d/.test(token)?'num':/^(cout|cin|endl|std|main)$/.test(token)?'io':'keyword';
    const html=highlight?txt.split(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:if|else|while|do|for|break|continue|return|int|float|double|bool|char|void|case|switch|default|struct|using|namespace|endl|int|std|cout|cin|main|[0-9]+)\b)/g)
      .map((x,i)=>i%2?`<span class="${color(x)}">${escape(x)}</span>`:escape(x)).join(''):escape(txt);
    return `<pre class="cpp" dir="ltr"><code>${html}</code></pre>`;
  }
  function home(){
    const done=Object.values(state.practice).filter(r=>r.done).length;
    const last=state.games.tribe;
    const pending=Object.keys(state.games).filter(k=>!state.games[k].end);
    const tile=(page,ico,title,desc,extra='')=>`<a class="hub-link ${page}" href="#${page}"><span class="emblem">${icon(ico)}</span><span class="tile-info"><strong>${title}</strong><span>${desc}</span>${extra}</span>${icon('arrow-left')}</a>`;
    mount(`<div class="landing">
      <div class="mast"><h1>موقعة الفاينل</h1><span dir="ltr">CS 102 <span>/</span> Final Hub</span></div>
      ${pending.map(k=>`<a class="resume" href="#play-${k}">${icon('clock')} كمّل ${examLabel(k)} <bdi>${answered(state.games[k])} / ${state.games[k].ids.length}</bdi> ${icon('arrow-left')}</a>`).join('')}
      <section class="camp">
        <img class="scene" src="final/camp.svg" alt="" width="800" height="400">
        <div class="camp-info">
          <span class="gold">${icon('trophy')} تحدّي قبيلة بني البرمجة</span>
          <h2>مين هيبقى شيخ القبيلة؟</h2>
          <p>٢٠ سؤال في ١٥ دقيقة. اعرف لقبك وتحدّى صحابك.</p>
          ${link('challenge',last?.end?'شوف نتيجتك واتحدّى تاني':last?'كمّل التحدّي':'ادخل التحدّي','btn-glow')}
        </div>
      </section>
      <div class="tools">
        ${tile('exams','stopwatch','امتحانات تجريبية','٣ نماذج بنفس ترتيب الـ PDF، كل واحد ساعتين من ٦٠ درجة.')}
        ${tile('bank','layer-group','بنك الأسئلة','اختار الفصل ونوع السؤال وراجع غلطاتك.',`<span class="progressbar">${progress(done,350)}<bdi>${done} / 350</bdi></span>`)}
        ${tile('night','moon','ليلة الامتحان','راجع أهم القواعد وشوف أمثلة محلولة من المنهج.')}
        ${tile('files','file-arrow-down','ملخص المحاضرات والتحميلات','ملخص المحاضرات واللابات، وبنك الأسئلة والامتحانات بالحل.')}
      </div>
    </div>`);
  }
  function files(){
    const file=(url,title,desc,content,pgs,n)=>`<article class="paper book-card-${n}">
      <div class="book book${n}" dir="ltr"><small>CS 102</small><strong>${title}</strong><b>${n===2?'A B C':'C++'}</b></div>
      <div><h2 dir="ltr">${title}</h2><p>${desc}</p><p>${content}</p><small>PDF · ${pgs} صفحة</small>
      <div class="actions"><a class="btn btn-glow" href="${url}" download>${icon('download')} تحميل</a>
      <a class="btn btn-secondary" href="${url}" target="_blank" rel="noopener">فتح الملف ${icon('arrow-up-right-from-square')}</a></div></div></article>`;
    mount(back('ملخص المحاضرات والتحميلات','افتح أي ملف على موبايلك أو حمّله عشان تراجع من غير نت.')+`<div class="twins">
      ${file('final/CS102_Handbook.pdf','C++ Handbook','ملخص المحاضرات واللابات · إعداد باسل أيمن','راجع المنهج بالترتيب من أول برنامج لحد الـ Structures، مع أمثلة كود وناتج كل مثال.',33,3)}
      ${file(bankPDF,'Practice Question Bank','٣٥٠ سؤال بالحل والشرح.','الإجابات من صفحة ٦٢. اضغط على رقم السؤال عشان توصّل لحلّه.',110,1)}
      ${file(mockPDF,'Mock Exams','٣ امتحانات ومعاهم توزيع الدرجات.','الأسئلة من صفحة ٣ لـ٣٢. الإجابات بتبدأ من صفحة ٣٥.',53,2)}</div>`);
  }
  const rules=[
    ['الأسماء والطباعة','اسم المتغيّر ما يبدأش برقم، والحروف الكبيرة والصغيرة بتفرق. مفيش مسافة تلقائية بين القيم اللي بتطبعها.','O003','T018'],
    ['القسمة وباقي القسمة','لو الطرفين أعداد صحيحة، الكسر بيروح قبل التخزين حتى لو الناتج هيتحط في `double`. الضرب والقسمة وباقي القسمة ليهم نفس الأولوية من الشمال لليمين.','O017','T032'],
    ['قبل الزيادة ولا بعدها؟','`++x` بيدّيك القيمة الجديدة، و`x++` بيدّيك القديمة. بلاش تحاول تتوقع رقم لتعبير زي `++x + x++`.','O027','M18'],
    ['الشروط وقرار التنفيذ','مع `&&` لو الأول غلط، التاني مش بيتنفّذ. مع `||` لو الأول صح، التاني مش بيتنفّذ. فرّق بين المقارنة `==` والإسناد `=`.','O041','O035'],
    ['أكتر من حالة في switch','بعد الحالة المطابقة، التنفيذ بيكمّل حتى لو قابل حالة تانية، إلا لو خرج مثلاً بـ `break`.','O024','O042'],
    ['الحلقة وآخر لفة','اكتب قيمة العدّاد قبل الشرط وبعد التحديث. `continue` في `for` بتروح للتحديث، و`break` بتخرج من أقرب حلقة أو `switch`. خلي بالك من الفاصلة المنقوطة بعد شرط الحلقة.','O051','O054'],
    ['الحلقات المتداخلة','تابع العداد الداخلي من الأول في كل لفة خارجية. لو عدد اللفات بيتغيّر، اجمع عدد مرات التنفيذ صف صف.','O073','T084'],
    ['الدوال والحسابات','`floor` بتقرّب لتحت و`ceil` لفوق. في الاستدعاء الذاتي حدّد حالة التوقّف وبعدين ارجع بالنتائج خطوة خطوة.','O086','O096'],
    ['القيمة الافتراضية والتحميل الزائد','القيمة اللي بعتها للدالة ليها الأولوية. ترتيب وأنواع وعدد المعاملات بيفرقوا بين الدوال، تغيير نوع الناتج لوحده مش كفاية.','O093','O094'],
    ['النسخة والمرجع','لو بعتّ قيمة، الدالة بتغيّر النسخة. لو بعتّ بالمرجع، التغيير بيوصل للمتغيّر الأصلي. `::x` بيوصل للاسم العام.','O092','O090'],
    ['المؤشرات','`&x` عنوان المتغيّر، و`*p` القيمة في العنوان اللي بيشاور عليه المؤشر الصحيح. فرّق بين تغيير العنوان وتغيير القيمة.','O101','O102'],
    ['المصفوفات والهياكل','أول فهرس صفر وآخر فهرس أصغر من الحجم بواحد. للوصول لعضو في كائن استخدم النقطة زي `p.age`.','O106','O120']
  ];
  function night(){
    mount(back('ليلة الامتحان','حاول تحل المثال قبل ما تفتح الإجابة. كل مثال معاه مصدره ورقمه في بنك الأسئلة.')+
      `<div class="notes">${rules.map(([title,rule,...ids],i)=>`<details ${i?'':'open'}><summary>${title}</summary><p>${inline(rule)}</p>
        ${ids.map(id=>`<details class="example"><summary>جرّب سؤال <bdi>${id}</bdi></summary>${promptHTML(data[id],true)}<details><summary>شوف الحل</summary>${solution(data[id])}</details></details>`).join('')}</details>`).join('')}</div>`);
  }

  // Practice answers use stable printed IDs, independent of timed attempts.
  function promptHTML(q,options=false){
    return `<section class="question" dir="ltr" lang="en">
      ${q.title?`<h3>${escape(q.title)}</h3>`:''}
      ${q.type==='O'&&!options?'':`<p>${inline(q.prompt)}</p>`}
      ${q.code?code(q.code):''}
      ${options&&q.options?`<ol type="A">${q.options.map(o=>`<li>${inline(o)}</li>`).join('')}</ol>`:''}
      <small>${q.id} · ${escape(q.source)}</small></section>`;
  }
  function solution(q){
    const answer=q.options?(q.type==='M'?String.fromCharCode(65+q.options.indexOf(q.answer))+'. ':'')+q.answer:q.answer;
    return `<div class="solution"><h3>${q.type==='P'?'حل مقترح':'الإجابة الصحيحة'}</h3>
      ${code(answer,q.type==='P')}
      ${q.type==='P'?`<div class="sample" dir="ltr" lang="en"><div>Input${code(q.input||'None',false)}</div><div>Output${code(q.output,false)}</div></div>`:''}
      <p dir="ltr" lang="en">${inline(q.why)}</p>
      <a href="${bankPDF}#page=${q.page}" target="_blank" rel="noopener">بنك الأسئلة · صـ ${q.page} ${icon('arrow-up-right-from-square')}</a></div>`;
  }
  const filled=v=>typeof v==='string' && v.trim().length>0;
  function score(q,v,challenge=false){
    if(!filled(v))return 0;
    if(q.type==='P')return null;
    if(q.type!=='O')return v===q.answer?(challenge?1:points[q.type]):0;
    // Ignore trailing horizontal whitespace and the final newline, as in the key.
    const text=v.replace(/\r\n?/g,'\n').replace(/[ \t]+$/gm,'').replace(/\n$/,'');
    if(q.answer==='nothing')return text.trim().toLowerCase()==='nothing'?(challenge?1:2):0;
    if(text===q.answer)return challenge?1:2;
    return !challenge && text.replace(/\s/g,'')===q.answer.replace(/\s/g,'')?1:0;
  }
  // Keep C++ punctuation close on phone keyboards without filling in a solution.
  const symbols=['{','}',';','(',')','<<','>>','#','<','>','[',']','&','*','%','"'];
  function optionsHTML(q,v){
    if(!q.options){
      const out=q.type==='O';
      return `<label class="entry" for="response">${out?'اكتب الناتج بنفس المسافات والسطور':'اكتب برنامجك هنا'}</label>
        ${out?'':`<div class="symbols" dir="ltr" role="group" aria-label="رموز الكود">${symbols.map((c,i)=>btn('symbol',escape(c),'btn-outline',`data-i="${i}"`)).join('')}</div>`}
        <textarea id="response" rows="${out?3:11}" maxlength="${out?600:12000}" dir="ltr" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" placeholder="${out?'Output…':'// C++'}">${escape(v).replace(/^\n/,"\n\n")}</textarea>
        ${out?btn('empty','مفيش ناتج (nothing)','btn-outline light'):''}`;
    }
    return `<div dir="ltr" class="choices ${q.type}" role="group" aria-label="الإجابات">${q.options.map((o,i)=>`<button class="choice" type="button" data-act="choose" data-i="${i}" aria-pressed="${o===v}"><b>${String.fromCharCode(65+i)}</b><span>${inline(o)}</span></button>`).join('')}</div>`;
  }
  function filtered(){
    return all.filter(id=>{
      const rec=state.practice[id],q=data[id];
      return (!state.type||q.type===state.type)&&(!state.chapter||state.chapter===q.chapter)&&
        (!state.status||(state.status==='missed'?rec?.done&&!rec.correct:state.status==='new'?!rec?.done:rec?.done&&rec.correct));
    });
  }
  function bank(){
    const records=Object.values(state.practice).filter(r=>r.done);
    const missed=records.filter(r=>!r.correct).length;
    const ids=filtered();
    const opt=(key,label,selected)=>`<option value="${key}" ${selected===key?'selected':''}>${label}</option>`;
    mount(back('بنك الأسئلة','حلّ بالترتيب أو اختار سؤال برقمه. الكود المنفصل جوّه main، والمكتبات المطلوبة متاحة.')+`
      <section class="panel bankpanel">
       <div class="spread"><strong>حلّيت ${records.length} من 350</strong>${btn('misses',`راجع غلطاتك (${missed})`,'btn-secondary light',missed?'':'disabled')}</div>
       ${progress(records.length,350)}
       <div class="filters">
        <label>الفصل<select data-key="chapter">${chapters.map((c,i)=>opt(i,c,state.chapter)).join('')}</select></label>
        <label>نوع السؤال<select data-key="type">${Object.entries({'':'كل الأنواع',...types}).map(([k,v])=>opt(k,v,state.type)).join('')}</select></label>
        <label>الحالة<select data-key="status">${Object.entries({'':'الكل',new:'لسه محلّتهاش',missed:'للمراجعة',right:'إجابة صح'}).map(([k,v])=>opt(k,v,state.status)).join('')}</select></label>
       </div>
       <div class="actions">
        ${btn('train',`ابدأ التدريب · ${ids.length} سؤال`,'btn-glow',ids.length?'':'disabled')}
        ${state.list.length?link('train','كمّل من '+state.list[state.pos]):''}
        ${btn('reset','كل الأسئلة','btn-outline')}
       </div>
       <p class="hint">بنحفظ تقدّمك وإجاباتك على المتصفح ده.</p>
      </section>
      ${ids.length?picker(ids,true):'<p class="panel">مفيش أسئلة بالاختيارات دي. غيّر الفصل أو ارجع لكل الأسئلة.</p>'}`,false);
  }
  function picker(ids,practice,g=null){
    return `<div class="picker">${Object.keys(types).map(t=>{
      const subset=ids.map((id,index)=>({id,index})).filter(row=>row.id[0]===t);
      if(!subset.length)return '';
      return `<section><h3 dir="ltr">${types[t]} <small>(${subset.length})</small></h3>
       <div class="numbers" dir="ltr">${subset.map(({id,index},i)=>{
        const rec=state.practice[id];
        const flag=practice?(rec?.done?(rec.correct?'ok':'miss'):''):(filled(g.answers[id])?'filled':'');
        const status={ok:'صح',miss:'للمراجعة',filled:'اتحل'}[flag]||'';
        const label=practice?id:g.key==='tribe'?index+1:t+String(i+1).padStart(2,'0');
        return `<button class="${flag}" data-act="jump" data-i="${index}" aria-label="${label} ${status}" ${g?.pos===index?'aria-current="step"':''}>${label}${flag==='ok'?' ✓':flag==='miss'?' ×':flag?' •':''}</button>`;
       }).join('')}</div></section>`;
    }).join('')}</div>`;
  }
  function startPractice(list,pos=0){
    if(!list.length)return;
    state.list=list;state.pos=pos;
    // Begin missed-question drills without showing the stored solution first.
    state.retry=Object.fromEntries(list.filter(id=>state.practice[id]?.done && (!state.practice[id].correct||location.hash.startsWith('#result-'))).map(id=>[id,true]));
    save();go('train');
  }
  function examsView(){
    mount(back('امتحانات تجريبية','كل امتحان ساعتين من ٦٠ درجة. ترتيب الأسئلة مطابق لملف الامتحانات.')+
      `<section class="panel blueprint"><div class="split">${Object.entries(types).map(([k,v])=>`<div><strong dir="ltr">${v}</strong><span>${exams.A.filter(id=>id[0]===k).length} سؤال · ${({P:12,O:28,T:10,M:10})[k]} درجة</span></div>`).join('')}</div>
       <p>بعد التسليم بنصحّح ٤٤ سؤال تلقائي. قارن البرنامجين بالحل وقيّم كل واحد من ٦ درجات. لو في الناتج غلطة مسافات أو سطور بس، بتاخد درجة من اتنين.</p>
       <p>الوقت بيكمّل لو خرجت. حاول تحل من غير ما تفتح البنك لأن الامتحانات منه.</p></section>
       <div class="papers">${Object.keys(exams).map(key=>{
         const g=state.games[key];
         return `<article class="panel"><strong class="letter">${key}</strong><h2>امتحان ${key}</h2><p>${g?g.end?summary(g):`جاوبت على ${answered(g)} من 46`:'٤٦ سؤال · ساعتين'}</p>
           <div class="actions">${g?g.end?link('result-'+key,'النتيجة والتصحيح','btn-glow')+btn('start','إعادة','btn-outline',`data-key="${key}"`):link('play-'+key,'كمّل الامتحان','btn-glow'):btn('start','ابدأ الامتحان','btn-glow',`data-key="${key}"`)}</div></article>`;
       }).join('')}</div>`);
  }
  function invitation(){
    const code=location.hash.split('/')[1];
    return /^[1-9]\d{0,8}$/.test(code)?Number(code):0;
  }
  function challenge(){
    const g=state.games.tribe;
    const other=invitation()&&invitation()!==g?.seed;
    mount(back('تحدّي قبيلة بني البرمجة')+`<div class="challenge-layout">
      <section class="panel intro"><img src="final/camp.svg" alt=""><div>
       <h2>${other?'وصلك تحدّي من القبيلة!':g?.end?'لقبك الأخير':g?'التحدّي شغّال':'المشيخة لمين؟'}</h2>
       <p>${g?.end&&!other?`<strong>${rank(g)}</strong> · ${summary(g)}`:'٢٠ سؤال في ١٥ دقيقة. ٦ تتبّع كود، ٨ صح وغلط، و٦ اختيارات. كل إجابة مظبوطة بدرجة.'}</p>
       <p>الوقت بيكمّل حتى لو خرجت. بعد التسليم تقدر تبعت كارت النتيجة وتتحدّى صحابك بنفس الأسئلة.</p>
       <div class="actions">${g?link((g.end?'result-':'play-')+'tribe',g.end?'آخر نتيجة':'كمّل التحدّي','btn-secondary'):''}
        ${!g||g.end||other?btn('start',other?'اقبل التحدّي':g?invitation()?'العب نفس التحدّي':'تحدّي جديد':'ابدأ التحدّي','btn-glow','data-key="tribe"'):''}</div></div></section>
      <section class="panel ranks">
      <label for="invite">معاك كود من صاحبك؟</label><div class="invite"><input aria-label="كود التحدّي" type="text" dir="ltr" id="invite" inputmode="numeric" maxlength="9" placeholder="123456789" value="${invitation()||''}">${btn('invite','افتح التحدّي')}</div>
      ${other?`<p class="gold">هتلعب نفس أسئلة التحدّي رقم ${invitation()}</p>`:''}
      <h2>${icon('trophy')} ألقاب القبيلة</h2>${ranks.map(([n,r],i)=>`<div class="spread"><bdi>${r}</bdi><bdi dir="ltr">${i?n+'–'+(ranks[i-1][0]-1):20} / 20</bdi></div>`).join('')}</section></div>`);
  }
  // Use the same shuffle for an invitation link, preserving all three mock exams.
  function makeChallenge(seed){
    function shuffle(a){
      for(let i=a.length-1;i>0;i--){
        seed=(seed*16807)%2147483647;
        const j=Math.floor(seed/2147483647*(i+1));
        [a[i],a[j]]=[a[j],a[i]];
      }
      return a;
    }
    return shuffle(['O','T','M'].flatMap(t=>shuffle(all.filter(id=>id[0]===t&&!examIDs.has(id))).slice(0,t==='T'?8:6)));
  }
  function start(key){
    const old=state.games[key], tribe=key==='tribe';
    const seed=tribe&&invitation()||Math.floor(Math.random()*999999999)+1;
    const run=()=>{
      const now=Date.now();
      state.games[key]={key,seed,ids:tribe?makeChallenge(seed):exams[key],start:now,deadline:now+(tribe?900:7200)*1000,answers:{},checks:{},pos:0};
      save();go('play-'+key);
    };
    if(old)ask('تبدأ محاولة جديدة؟','هتستبدل المحاولة اللي فاتت وإجاباتها على الجهاز ده.','ابدأ من جديد',run);
    else run();
  }
  const answered=g=>g.ids.filter(id=>filled(g.answers[id])).length;
  const seconds=g=>Math.max(0,Math.ceil((g.deadline-Date.now())/1000));
  function finish(g){
    if(g.end)return;
    g.end=Math.min(Date.now(),g.deadline);
    save();
    if(location.hash==='#play-'+g.key){
      modal.close();
      go('result-'+g.key);
    }
  }
  function tick(){
    for(const g of Object.values(state.games)){
      if(g.end)continue;
      if(!seconds(g)){
        finish(g);
        if(!active && location.hash!=='#train') render();
        continue;
      }
      const clock=$('#clock');
      if(active===g && clock){
        clock.textContent=time(seconds(g));
        clock.classList.toggle('urgent',seconds(g)<120);
      }
    }
  }

  function session(g){
    active=g;
    const training=!g, tribe=g?.key==='tribe', ids=g?.ids||state.list, i=g?.pos??state.pos;
    const id=ids[i], q=data[id], p=state.retry?.[id]?{}:state.practice[id]||{};
    if(!q)return go('bank');
    const v=g?g.answers[id]:p.value, solved=training&&p.done;
    const n=ids.slice(0,i+1).filter(x=>x[0]===id[0]).length;
    const badge=training?id:tribe?`${i+1} / 20`:q.type+String(n).padStart(2,'0')+' · '+points[q.type]+' pts';
    const exit=training?'bank':tribe?'challenge':'exams';
    const last=i===ids.length-1;
    const closeText=training?'البنك':tribe?'التحدّي':'امتحان '+g.key;
    document.body.classList.add('solving');
    mount(`<div class="desk">
     <div class="desk-head">
      <div class="spread"><a class="back" href="#${exit}">${icon('arrow-right')} ${closeText}</a>
       ${g?`<span id="clock" dir="ltr" role="timer">${time(seconds(g))}</span>`:`<span class="topic">${chapters[q.chapter]}</span>`}
       ${btn('map',`${icon('border-all')} <bdi>${i+1} / ${ids.length}</bdi>`,'btn-outline light','aria-expanded="false" aria-controls="map"')}</div>
      ${progress(i+1,ids.length)}
     </div>
     <div id="map" class="panel" hidden></div>
     <section class="panel task">
       <div dir="ltr" class="spread"><h1>${types[q.type]}</h1><bdi class="tag">${badge}</bdi></div>
       ${promptHTML(q)}
       ${solved?`<div class="verdict ${p.correct?'ok':'miss'}" role="status">${p.correct?'إجابة صح':p.value?'راجع الإجابة':'شوف طريقة الحل'}</div>
        ${p.value?'<h3>إجابتك</h3>'+code(p.value,false):''}${solution(q)}`:optionsHTML(q,v)}
       ${training?`<div class="actions">${solved?btn('retry','جرّب تاني'):btn('check',q.type==='P'?'قارن بالحل':'صحّح إجابتي','btn-glow')+btn('reveal','عرض الحل','btn-outline')}</div>`:''}
     </section>
     <div class="desk-actions">
       ${btn('prev','السابق','btn-secondary',!i?'disabled':'')}
       ${g?btn('submit','تسليم',last?'btn-glow':'btn-outline'):''}
       ${last?(training?link('bank','للبنك','btn-glow'):''):btn('next','التالي '+icon('arrow-left'),'btn-glow')}
     </div>
     <div class="rules">${g?`<p id="tally">جاوبت على ${answered(g)} من ${ids.length}</p>`:''}
      <p>اعتبر التعليمات المنفصلة جوّه <bdi>main</bdi>، ومعاك <bdi dir="ltr">iostream, cmath</bdi> و<bdi dir="ltr">using namespace std;</bdi> عند الحاجة.</p>
      ${g?'<p>لو قفلت الصفحة، الوقت بيفضل شغّال.</p>':''}
     </div></div>`);
  }
  function current(){return active?active.ids[active.pos]:state.list[state.pos];}
  function put(value){
    if(active && !seconds(active)){finish(active);return;}
    const id=current();
    if(active){
      active.answers[id]=value;
      $('#tally').textContent=`جاوبت على ${answered(active)} من ${active.ids.length}`;
    }else{
      if(state.retry)delete state.retry[id];
      state.practice[id]={value};
    }
    save();
  }
  function check(reveal){
    const id=current(),q=data[id], p=(state.retry?.[id]?null:state.practice[id])||{value:''};
    if(!reveal&&!filled(p.value)){notice('جاوب الأول أو اختار عرض الحل.');return;}
    function apply(correct){
      if(state.retry)delete state.retry[id];
      state.practice[id]={...p,done:true,correct};
      save();session(null);
      $('.verdict').scrollIntoView({block:'center'});
    }
    if(q.type==='P'&&filled(p.value)){
      modal.innerHTML=`<h2 id="ask">قارن برنامجك بالحل</h2><p>أي حل سليم بينفّذ المطلوب مقبول.</p>${code(p.value)}${solution(q)}
       <div class="actions">${btn('right','حلّي سليم','btn-glow')+btn('wrong','محتاج أراجعه')}</div>`;
      modal.onclick=e=>{
        const a=e.target.closest('button')?.dataset.act;
        if(!a)return;
        modal.close();apply(a==='right');
      };
      modal.showModal();modal.scrollTop=0;
    }else apply(score(q,p.value)===points[q.type]);
  }
  const maxFor=(g,id)=>g.key==='tribe'?1:points[id[0]];
  function mark(g,id){
    const automatic=score(data[id],g.answers[id],g.key==='tribe');
    if(automatic!==null)return automatic;
    const checks=g.checks[id];
    return checks?checks.filter(Boolean).length:null;
  }
  function total(g){
    return g.ids.reduce((sum,id)=>sum+(mark(g,id)||0),0);
  }
  const rank=g=>ranks.find(([min])=>total(g)>=min)[1];
  const pending=g=>g.ids.filter(id=>mark(g,id)===null);
  const summary=g=>`<bdi dir="ltr">${total(g)} / ${g.key==='tribe'?20:60}</bdi>${pending(g).length?' · باقي تقييم البرامج':''}`;
  function reviewItem(g,id){
    const q=data[id], result=mark(g,id),max=maxFor(g,id), val=g.answers[id];
    const self=q.type==='P'&&filled(val);
    return `<details id="item-${id}" class="answer ${result===max?'correct':'error'}" ${result===null?'open':''}>
      <summary><bdi>${id}</bdi> ${labels[q.type]} <b class="grade" dir="ltr">${result===null?'قيّم برنامجك':result+' / '+max}</b></summary>
      ${promptHTML(q,true)}
      <h3>إجابتك</h3>${filled(val)?code(val,false):'<p>من غير إجابة</p>'}
      ${result===1&&q.type==='O'&&max===2?'<p>خسرت درجة عشان المسافات أو السطور.</p>':''}
      ${solution(q)}
      ${self?`<fieldset><legend>ادّي لنفسك درجة لكل بند صح</legend>
       ${rubric.map((line,i)=>`<label><input type="checkbox" value="${i}" ${g.checks[id]?.[i]?'checked':''}>${line}</label>`).join('')}
       ${btn('assess','احفظ التقييم','btn-glow',`data-id="${id}"`)}</fieldset>`:''}
    </details>`;
  }
  function results(g){
    const tribe=g.key==='tribe',todo=pending(g);
    const missed=g.ids.filter(id=>mark(g,id)!==null&&mark(g,id)<maxFor(g,id));
    const weak=[...new Set(missed.map(id=>data[id].chapter))];
    const detail=['P','O','T','M'].map(t=>{
      const rows=g.ids.filter(id=>id[0]===t);
      if(!rows.length)return '';
      return `<div><strong>${labels[t]}</strong><bdi dir="ltr">${rows.some(id=>mark(g,id)===null)?'—':rows.reduce((a,id)=>a+mark(g,id),0)} / ${rows.length*maxFor(g,rows[0])}</bdi></div>`;
    }).join('');
    const older=g.end===g.deadline?'الوقت خلص واتسلّمت إجاباتك.':'سلّمت في '+time(Math.floor((g.end-g.start)/1000));
    mount(back(tribe?'نتيجة التحدّي':'نتيجة امتحان '+g.key,older,tribe?'challenge':'exams')+`
      <section class="panel report">
       ${tribe?`<div class="medal">${icon('trophy')} <bdi>${rank(g)}</bdi></div>`:''}
       <h2>${summary(g)}</h2>
       <div class="split ${tribe?'trio':''}">${detail}</div>
       ${todo.length?`<p>الدرجة لحد دلوقتي. افتح كل برنامج وقيّمه من ٦ درجات عشان تعرف مجموعك النهائي.</p>
       <div class="actions">${todo.map(id=>btn('scroll','قيّم '+id,'btn-glow',`data-id="${id}"`)).join('')}</div>`:''}
       ${tribe?`<div class="actions">${btn('share','شارك كارت النتيجة '+icon('share-nodes'),'btn-glow')}
        <a class="btn btn-secondary" href="${waLink(g)}" target="_blank" rel="noopener">واتساب</a>
        ${btn('image','حفظ الصورة','btn-outline')}</div>`:''}
       ${weak.length?`<p>راجع ${weak.map(i=>chapters[i]).join('، ')}.</p>`:''}
       <div class="actions">${missed.length?btn('mistakes',`اتدرّب على غلطاتك (${missed.length})`,'btn-secondary'):''}
       ${link(tribe?'challenge':'exams',tribe?'تحدّي جديد':'كل الامتحانات','btn-outline')}</div>
      </section>
      <div class="spread review-title"><h2>مراجعة الإجابات</h2>
       ${missed.length?`<label><input type="checkbox" id="errors"> الغلط بس</label>`:''}</div>
      <p class="hint">الأرقام هنا بتشير لبنك الأسئلة. افتح أي سؤال عشان تشوف الإجابة والشرح.</p>
      <div class="notes">${g.ids.map(id=>reviewItem(g,id)).join('')}</div>`);
    if(tribe)prepareImage(g);
  }

  function shareText(g){
    const published=location.protocol==='https:'&&!['localhost','127.0.0.1'].includes(location.hostname);
    const challenge=published?location.href.split('#')[0]+'#challenge/'+g.seed:'كود التحدّي '+g.seed;
    return `جبت ${total(g)}/20 في تحدّي قبيلة بني البرمجة ولقبي «${rank(g)}». مين يقدر يكسبني؟\n${challenge}`;
  }
  function waLink(g){
    return 'https://wa.me/?text='+encodeURIComponent(shareText(g));
  }
  async function prepareImage(g){
    shareFile=null;
    const token=++drawing;
    const c=document.createElement('canvas');
    c.width=1080;c.height=1080;
    const ctx=c.getContext('2d');
    ctx.fillStyle='#09132a';ctx.fillRect(0,0,1080,1080);
    const image=new Image();
    image.src='final/camp.svg';
    try{
      await image.decode();
      if(location.protocol!=='file:')ctx.drawImage(image,0,0,1080,540);
    }catch{}
    const fade=ctx.createLinearGradient(0,300,0,1080);
    fade.addColorStop(0,'rgba(9,19,42,0)');fade.addColorStop(.33,'#09132a');fade.addColorStop(1,'#0d2452');
    ctx.fillStyle=fade;ctx.fillRect(0,300,1080,780);
    await document.fonts.ready;
    ctx.textAlign='center';
    const line=(txt,top,size,color,dir='rtl')=>{
      ctx.direction=dir;
      ctx.font=`bold ${size}px Cairo, "Segoe UI", Arial, sans-serif`;
      ctx.fillStyle=color;
      ctx.fillText(txt,540,top,980);
    };
    line('CS 102   /   MUST',47,33,'#fff','ltr');
    line('تحدّي قبيلة بني البرمجة',553,49,'#ffda86');
    line(total(g)+' / 20',740,166,'white','ltr');
    line(rank(g),866,72,'#6beed0');
    line('تقدر تكسبني؟   •   كود التحدّي '+g.seed,1000,36,'#c4d4ff');
    c.toBlob(blob=>{
      if(blob&&token===drawing)shareFile=new File([blob],'CS102-challenge.png',{type:'image/png'});
    });
  }
  async function share(g,download){
    if(download){
      if(!shareFile)return notice('الصورة بتتجهز، جرّب بعد لحظة.');
      const a=document.createElement('a');
      a.href=URL.createObjectURL(shareFile);a.download=shareFile.name;a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      return;
    }
    const params={text:shareText(g)};
    if(shareFile&&navigator.canShare?.({files:[shareFile]}))params.files=[shareFile];
    try{
      if(navigator.share){await navigator.share(params);return;}
      await navigator.clipboard.writeText(params.text);
      notice('نسخت النتيجة والتحدّي. تقدر تحفظ الصورة وتبعتها معاهم.');
    }catch(err){
      if(err.name!=='AbortError')notice('اختار واتساب أو احفظ الصورة من هنا.');
    }
  }
  function gameForRoute(){
    return state.games[location.hash.split('-')[1]];
  }
  function move(i){
    if(active){
      if(i<0||i>=active.ids.length)return;
      active.pos=i;
    }else{
      if(i<0||i>=state.list.length)return;
      state.pos=i;
    }
    save();session(active);
  }
  function jumpTo(id){
    const row=$('#item-'+id);
    row.open=true;
    row.scrollIntoView({block:'start'});
  }
  // Prevent mouse focus loss without suppressing synthesized clicks on touch WebKit.
  root.addEventListener('mousedown',e=>{
    if(e.target.closest('[data-act="symbol"]'))e.preventDefault();
  });
  root.addEventListener('input',e=>{
    if(e.target.id==='response')put(e.target.value);
  });
  root.addEventListener('change',e=>{
    const el=e.target;
    if(el.matches('select[data-key]')){
      state[el.dataset.key]=el.dataset.key==='chapter'?Number(el.value):el.value;
      save();bank();
      $('select[data-key="'+el.dataset.key+'"]').focus({preventScroll:true});
    }
    if(el.id==='errors')document.querySelectorAll('.answer.correct').forEach(row=>row.hidden=el.checked);
  });
  root.addEventListener('click',e=>{
    const b=e.target.closest('[data-act]');
    if(!b)return;
    const g=active, i=Number(b.dataset.i), key=b.dataset.key;
    const pos=g?g.pos:state.pos;
    if(g&&(g.end||seconds(g)<=0)){finish(g);return;}
    switch(b.dataset.act){
      case 'start':start(key);break;
      case 'invite':{
        const input=$('#invite').value.trim().replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632));
        if(!/^[1-9]\d{0,8}$/.test(input))return notice('اكتب رقم التحدّي الموجود على الكارت.');
        go('challenge/'+input);topPage();break;
      }
      case 'reset':case 'misses':
        state.type='';state.chapter=0;state.status=b.dataset.act==='reset'?'':'missed';
        save();bank();break;
      case 'train':startPractice(filtered());break;
      case 'map':{
        const map=$('#map');
        map.hidden=!map.hidden;
        b.setAttribute('aria-expanded',String(!map.hidden));
        map.innerHTML=map.hidden?'':picker(g?g.ids:state.list,!g,g);
        if(!map.hidden)topPage();
        break;
      }
      case 'jump':
        if(location.hash==='#bank')startPractice(filtered(),i);
        else move(i);
        break;
      case 'prev':move(pos-1);break;
      case 'next':move(pos+1);break;
      case 'choose':
        put(data[current()].options[i]);
        root.querySelectorAll('.choice').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
        break;
      case 'symbol':{
        const box=$('#response');
        box.focus({preventScroll:true});
        box.setRangeText(symbols[i],box.selectionStart,box.selectionEnd,'end');
        put(box.value);
        break;
      }
      case 'empty':$('#response').value='nothing';put('nothing');break;
      case 'check':check(false);break;
      case 'reveal':check(true);break;
      case 'retry':state.retry=state.retry||{};state.retry[current()]=true;save();session(null);break;
      case 'submit':
        ask('تسلّم إجاباتك؟',`جاوبت على ${answered(g)} من ${g.ids.length}. أي سؤال فاضي هيتحسب بصفر ومش هتقدر تغيّر الإجابات بعد التسليم.`,'سلّم دلوقتي',()=>finish(g));break;
      case 'assess':{
        const paper=gameForRoute();
        paper.checks[b.dataset.id]=Array.from(b.closest('fieldset').querySelectorAll('input'),el=>el.checked);
        save();results(paper);
        notice('اتحفظ تقييم البرنامج واتحدّث المجموع.');
        break;
      }
      case 'scroll':jumpTo(b.dataset.id);break;
      case 'mistakes':{
        const paper=gameForRoute();
        const ids=paper.ids.filter(id=>mark(paper,id)!==null&&mark(paper,id)<maxFor(paper,id));
        startPractice(ids);break;
      }
      case 'share':case 'image':share(gameForRoute(),b.dataset.act==='image');break;
    }
  });
  function render(){
    modal.close();
    active=null;
    document.body.classList.remove('solving');
    for(const g of Object.values(state.games))if(!g.end&&!seconds(g))finish(g);
    const page=location.hash.slice(1);
    const views={home,exams:examsView,bank,night,files,challenge};
    if(Object.hasOwn(views,page)){views[page]();topPage();}
    else if(/^challenge\/[1-9]\d{0,8}$/.test(page))challenge();
    else if(page==='train'&&state.list.length)session(null);
    else if(/^(play|result)-(A|B|C|tribe)$/.test(page)&&gameForRoute()){
      const g=gameForRoute();
      const path=(g.end?'result-':'play-')+g.key;
      if(page!==path)history.replaceState(null,'','#'+path);
      if(g.end)results(g);else session(g);
    }else home();
    tick();
  }
  window.addEventListener('hashchange',render);
  window.addEventListener('pageshow',tick);
  document.addEventListener('visibilitychange',tick);
  window.addEventListener('storage',e=>{
    if(e.key===storageKey){load();render();}
  });
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  setInterval(tick,1000);
  save();render();
})();
