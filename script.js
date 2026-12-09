const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const slots = ['hero','portrait1','portrait2','gallery1','gallery2','gallery3','gallery4','polaroid1','polaroid2','polaroid3','quiz1','letter','final'];
const gradients = {
 hero:'linear-gradient(135deg,#795b4c,#24151c 55%,#9b7965)',
 portrait1:'linear-gradient(145deg,#a78670,#33242b)',
 portrait2:'linear-gradient(145deg,#75594f,#d0b6a0 55%,#32212b)',
 gallery1:'linear-gradient(135deg,#8e6c59,#39252b)',gallery2:'linear-gradient(135deg,#4e6041,#b5a17d)',
 gallery3:'linear-gradient(135deg,#b69c8b,#43333b)',gallery4:'linear-gradient(135deg,#c4a18e,#293b3d)',
 polaroid1:'linear-gradient(135deg,#92735e,#3b292b)',polaroid2:'linear-gradient(135deg,#65744f,#c0a17e)',polaroid3:'linear-gradient(135deg,#b28d7e,#34252b)',
 quiz1:'linear-gradient(135deg,#927a6e,#34232b)',letter:'linear-gradient(135deg,#92715e,#34252b)',final:'linear-gradient(135deg,#8a6959,#291a24)'
};
let settings={girl:'Khizzzyyy',wisher:'Almirrr',code:'1234',date:'',time:'23:59',clock:true,images:{}};
let entered='';
function applySettings(){
 $$('[data-name]').forEach(e=>e.textContent=settings.girl);
 $$('[data-wisher]').forEach(e=>e.textContent=settings.wisher);
 slots.forEach(slot=>{const el=$(`[data-slot="${slot}"]`);if(!el)return;el.style.backgroundImage=settings.images[slot]?`url("${settings.images[slot]}")`:gradients[slot];});
 $('#pageClock').style.display=settings.clock?'':'none';
 if(settings.date) $('#topDate').textContent=`A LITTLE STORY · ${new Date(settings.date+'T00:00:00').toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})}`;
}
function updateClock(){if(settings.clock)$('#pageClock').textContent=settings.time||'23:59';}
setInterval(updateClock,1000);updateClock();applySettings();
// Public version: page content is fixed in the source files.
function unlock(){if(entered===settings.code){$('#codeHint').textContent='That’s it. The story is yours.';$('#beginning').scrollIntoView({behavior:'smooth'});entered='';updateDots();}else{$('#codeHint').textContent='Not quite — try your little secret again.';entered='';updateDots();}}
function updateDots(){$$('#dots i').forEach((d,i)=>d.classList.toggle('filled',i<entered.length));}
$('#keypad').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.action;if(a==='clear')entered='';else if(a==='back')entered=entered.slice(0,-1);else if(entered.length<4)entered+=b.textContent.trim();updateDots();if(entered.length===4)setTimeout(unlock,220);});
$$('[data-next]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.next).scrollIntoView({behavior:'smooth'}));
$$('.gallery-photo').forEach(el=>el.addEventListener('click',()=>{const bg=getComputedStyle(el).backgroundImage;const match=bg.match(/url\\(["']?(.*?)["']?\\)/);if(match){$('#lightboxImage').src=match[1];$('#lightbox').classList.add('open');}}));
$('#closeLightbox').onclick=()=>$('#lightbox').classList.remove('open');
$('#lightbox').onclick=e=>{if(e.target.id==='lightbox')$('#lightbox').classList.remove('open');};
let q=0;const questions=[['Which chapter fits this memory best?',['The Beginning','The Finale','All the little moments']],['Which mood matches this photo?',['Golden-hour calm','Night-time magic','Rainy afternoon']],['What should this birthday year be full of?',['New adventures','Peace and happiness','A little bit of everything']]];
function showQuestion(){const item=questions[q];$('#quizStep').textContent=`QUESTION ${q+1} / 3` ;$('#question').textContent=item[0];$('#answers').innerHTML=item[1].map(x=>`<button>${x}</button>`).join('');$('#quizFeedback').textContent='';$('#nextQuestion').hidden=true;$$('#answers button').forEach(b=>b.onclick=()=>{$$('#answers button').forEach(x=>x.classList.remove('chosen'));b.classList.add('chosen');$('#quizFeedback').textContent='A lovely choice. Some memories just feel right.';$('#nextQuestion').hidden=false;});}
showQuestion();$('#nextQuestion').onclick=()=>{q++;if(q<questions.length)showQuestion();else{$('#question').textContent='You know these memories pretty well :)';$('#answers').innerHTML='';$('#quizFeedback').textContent='The exact answers matter less than the moments worth remembering.';$('#nextQuestion').textContent='GO TO THE CAKE ↗';$('#nextQuestion').onclick=()=>$('#cake').scrollIntoView({behavior:'smooth'});}};
let blown=0,holdTimer;const blow=$('#blowButton');
blow.addEventListener('pointerdown',()=>{holdTimer=setTimeout(()=>{blown=Math.min(4,blown+1);$('#cakeArt').classList.add('blown');$('#cakeMessage').textContent=blown>=4?'Wish made. Happy birthday, '+settings.girl+'!':'One little candle at a time…';blow.textContent=blown>=4?'✧ WISH MADE':'✧ HOLD TO BLOW · '+(4-blown)+' LEFT';},650);});
['pointerup','pointerleave','pointercancel'].forEach(ev=>blow.addEventListener(ev,()=>clearTimeout(holdTimer)));
$('#replay').onclick=()=>{window.scrollTo({top:0,behavior:'smooth'});entered='';updateDots();};
