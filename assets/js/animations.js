(function(){
  const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(typeof gsap==='undefined'||reduce){root.classList.add('no-gsap');document.querySelectorAll('[data-count]').forEach(n=>n.textContent=n.dataset.count);document.querySelector('.curtain')?.remove();return}
  gsap.registerPlugin(ScrollTrigger);
  const m=document.querySelector('.manifesto');
  if(m)m.innerHTML=m.textContent.trim().split(/\s+/).map(w=>'<span class="w">'+w+'</span>').join(' ');
  gsap.set('[data-hero="fade"]',{y:16});
  const tl=gsap.timeline({defaults:{ease:'power3.out'}});
  tl.to('.curtain span',{opacity:0,y:-12,duration:.5,delay:.5})
    .to('.curtain',{yPercent:-100,duration:.9,ease:'power4.inOut'})
    .to('.hero .img-slot',{clipPath:'inset(0 0 0% 0)',duration:1.3,ease:'power4.inOut'},'-=.5')
    .to('[data-hero="line"]',{y:0,duration:1.1,stagger:.12},'-=1')
    .to('[data-hero="fade"]',{opacity:1,y:0,duration:.8,stagger:.1},'-=.6')
    .add(()=>document.querySelector('.curtain')?.remove());
  gsap.utils.toArray('[data-reveal-img]').forEach(el=>{if(el.closest('.hero'))return;gsap.to(el,{clipPath:'inset(0 0 0% 0)',duration:1.3,ease:'power4.inOut',scrollTrigger:{trigger:el,start:'top 85%'}})});
  gsap.utils.toArray('[data-parallax]').forEach(img=>gsap.fromTo(img,{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:img.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
  gsap.utils.toArray('[data-stagger]').forEach(g=>gsap.fromTo(g.children,{opacity:0,y:28},{opacity:1,y:0,duration:.9,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:g,start:'top 85%'}}));
  if(m)gsap.to('.manifesto .w',{opacity:1,stagger:.08,ease:'none',scrollTrigger:{trigger:m,start:'top 75%',end:'bottom 45%',scrub:true}});
  document.querySelectorAll('[data-count]').forEach(n=>{const o={v:0},t=+n.dataset.count;gsap.to(o,{v:t,duration:1.8,ease:'power2.out',onUpdate:()=>n.textContent=Math.round(o.v),scrollTrigger:{trigger:n,start:'top 95%',once:true}})});
  if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.btn-pill').forEach(b=>{const x=gsap.quickTo(b,'x',{duration:.4}),y=gsap.quickTo(b,'y',{duration:.4});b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.18);y((e.clientY-r.top-r.height/2)*.25)});b.addEventListener('mouseleave',()=>{x(0);y(0)})});
  addEventListener('load',()=>ScrollTrigger.refresh());
})();
