const words=['React Developer','JavaScript Developer','Frontend Developer','UI Developer'];let wi=0,ci=0,del=false;const typing=document.getElementById('typing');function type(){if(!typing)return;const word=words[wi];typing.textContent=word.slice(0,ci);if(!del&&ci<word.length){ci++;setTimeout(type,85)}else if(del&&ci>0){ci--;setTimeout(type,45)}else{del=!del;setTimeout(()=>{if(!del)wi=(wi+1)%words.length;type()},del?1100:250)}}type();const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(e=>obs.observe(e));const menu=document.querySelector('.menu'),links=document.querySelector('.links');menu?.addEventListener('click',()=>links.classList.toggle('open'));links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));document.getElementById('year').textContent=new Date().getFullYear();const cur=document.querySelector('.cursor'),dot=document.querySelector('.cursor-dot');if(cur&&dot){let x=0,y=0,dx=0,dy=0;window.addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;dot.style.transform=`translate(${x}px,${y}px)`});(function loop(){dx+=(x-dx)*.14;dy+=(y-dy)*.14;cur.style.transform=`translate(${dx}px,${dy}px)`;requestAnimationFrame(loop)})();document.querySelectorAll('a,button,.skill-cloud span').forEach(el=>{el.addEventListener('mouseenter',()=>cur.classList.add('active'));el.addEventListener('mouseleave',()=>cur.classList.remove('active'))})}window.addEventListener('scroll',()=>{document.querySelector('header')?.classList.toggle('scrolled',scrollY>30)});


// Guaranteed live orbital motion: one requestAnimationFrame loop, no CSS animation conflict.
(() => {
  const rings=[
    {el:document.querySelector('.orbit.o1'),speed:0.026,angle:0},
    {el:document.querySelector('.orbit.o2'),speed:-0.020,angle:28},
    {el:document.querySelector('.orbit.o3'),speed:0.015,angle:-34}
  ].filter(r=>r.el);
  if(!rings.length)return;
  let last=performance.now();
  const tick=now=>{
    const dt=Math.min(40,now-last);last=now;
    rings.forEach(r=>{r.angle=(r.angle+r.speed*dt)%360;r.el.style.transform=`rotate(${r.angle}deg)`;});
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();

// Theme toggle.
const themeBtn=document.querySelector('.theme-toggle');
const savedTheme=localStorage.getItem('nitin-theme');
if(savedTheme==='light')document.body.classList.add('light-theme');
function syncThemeIcon(){if(!themeBtn)return;themeBtn.innerHTML=document.body.classList.contains('light-theme')?'<i class="fa-solid fa-moon"></i>':'<i class="fa-solid fa-sun"></i>';}
syncThemeIcon();themeBtn?.addEventListener('click',()=>{document.body.classList.toggle('light-theme');localStorage.setItem('nitin-theme',document.body.classList.contains('light-theme')?'light':'dark');syncThemeIcon();});

// Ask Nitin mini-profile interaction.
const askModal=document.getElementById('askModal');
const askBtn=document.getElementById('askNitinBtn');
const askAnswer=document.getElementById('askAnswer');
const answers={
  'What does Nitin do?':'Nitin is a frontend developer focused on React, JavaScript, responsive UI and polished web experiences.',
  "What is Nitin's stack?":'HTML, CSS, JavaScript, React, Git, GitHub and Firebase, with a strong focus on frontend UI and interaction.',
  'Is Nitin available?':'Yes. Nitin is open to frontend roles, internships, freelance projects and interesting collaborations.',
  'What projects is Nitin building?':'TravelGo is a featured project, while DevTrack and AI Resume Studio are product ideas being developed into polished builds.'
};
askBtn?.addEventListener('click',()=>{askModal?.classList.add('open');askModal?.setAttribute('aria-hidden','false');});
askModal?.querySelectorAll('[data-close-ask]').forEach(b=>b.addEventListener('click',()=>{askModal.classList.remove('open');askModal.setAttribute('aria-hidden','true');}));
askModal?.querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>{askAnswer.textContent=answers[b.dataset.answer]||'Ask me anything about the portfolio.';}));

// Small keyboard easter egg: type NITIN.
let secret='';window.addEventListener('keydown',e=>{if(e.key.length===1){secret=(secret+e.key.toUpperCase()).slice(-5);if(secret==='NITIN'){document.body.classList.add('secret-mode');setTimeout(()=>document.body.classList.remove('secret-mode'),3500);secret='';}}});

// Project cards: only real TravelGo link is opened; future projects stay clearly marked.
document.querySelectorAll('.work-card').forEach(card=>{card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;card.style.setProperty('--mx',`${x*2}deg`);card.style.setProperty('--my',`${-y*2}deg`)});card.addEventListener('mouseleave',()=>{card.style.removeProperty('--mx');card.style.removeProperty('--my')})});

// FINAL — recruiter profile modal
(()=>{const m=document.getElementById('quickProfileModal'),b=document.getElementById('recruiterViewBtn');if(!m||!b)return;const close=()=>{m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.style.overflow='';};b.addEventListener('click',()=>{m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';});m.querySelectorAll('[data-close-profile]').forEach(x=>x.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});})();

// FINAL — contact form: FormSubmit first, mailto fallback if the network/activation blocks the request.
(()=>{const form=document.getElementById('contactForm'),status=document.getElementById('formStatus');if(!form||!status)return;form.addEventListener('submit',async e=>{e.preventDefault();const data=new FormData(form);const name=(data.get('name')||'').trim(),email=(data.get('email')||'').trim(),opp=(data.get('opportunity')||'').trim(),msg=(data.get('message')||'').trim();if(!name||!email||!opp||!msg){status.textContent='Please fill in all fields.';status.className='form-status error';return;}form.classList.add('is-sending');status.textContent='Sending your message…';status.className='form-status';try{const r=await fetch(form.action,{method:'POST',headers:{'Accept':'application/json'},body:data});if(!r.ok)throw new Error('send failed');status.textContent='Message sent successfully ✓';status.className='form-status success';form.reset();}catch(err){const subject=encodeURIComponent('Portfolio enquiry — '+opp);const body=encodeURIComponent('Name: '+name+'\nEmail: '+email+'\nOpportunity: '+opp+'\n\nMessage:\n'+msg);window.location.href='mailto:bhandarinitin822@gmail.com?subject='+subject+'&body='+body;status.textContent='Your email app will open with the message ready to send.';status.className='form-status';}finally{form.classList.remove('is-sending');}});})();
