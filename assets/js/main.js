(function(){
  const nav=document.getElementById('nav');
  addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>40),{passive:true});
  const secs=[...document.querySelectorAll('main section[id]')];
  const tabOf={top:'top',praticien:'top',soins:'soins',approche:'soins',traitements:'soins',resultats:'cabinet',cabinet:'cabinet',avis:'cabinet','rendez-vous':'rendez-vous',faq:'contact',contact:'contact'};
  const tabs=[...document.querySelectorAll('.tabbar a')],tops=[...document.querySelectorAll('.top-links a')],backToTop=document.getElementById('back-to-top');
  function setActive(id){tabs.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+tabOf[id]));tops.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+id))}
  function update(){let id='top';const y=innerHeight*.4;secs.forEach(s=>{if(s.getBoundingClientRect().top<=y)id=s.id});if(innerHeight+scrollY>=document.body.scrollHeight-4)id='contact';setActive(id);backToTop.classList.toggle('visible',scrollY>400)}
  addEventListener('scroll',()=>requestAnimationFrame(update),{passive:true});addEventListener('load',update);update();
  tabs.forEach(a=>a.addEventListener('click',()=>{tabs.forEach(t=>t.classList.toggle('on',t===a))}));
  document.getElementById('yr').textContent=new Date().getFullYear();
  const ba=document.getElementById('ba'),rg=document.getElementById('ba-range');
  rg.addEventListener('input',()=>ba.style.setProperty('--pos',rg.value+'%'));
  const form=document.getElementById('rdv'),waDialog=document.getElementById('wa-confirmation'),date=document.getElementById('date');
  date.min=new Date().toISOString().split('T')[0];
  const rules={nom:v=>v.trim().length>=3||'Entrez votre nom complet.',tel:v=>/^(\+212|0)\s?[5-7](\s?\d){8}$/.test(v.trim())||'Entrez un numéro marocain valide, ex. 06 00 00 00 00.',soin:v=>!!v||'Choisissez un motif.',date:v=>{if(!v)return 'Choisissez une date.';return new Date(v+'T00:00').getDay()!==0||'Le cabinet est fermé le dimanche.'}};
  function check(el){const r=rules[el.name];if(!r)return true;const res=r(el.value),f=el.closest('.field'),bad=res!==true;f.classList.toggle('invalid',bad);f.querySelector('.err').textContent=bad?res:'';el.setAttribute('aria-invalid',bad);return !bad}
  form.addEventListener('input',e=>{if(e.target.closest('.invalid'))check(e.target)});
  form.addEventListener('submit',e=>{e.preventDefault();const els=[...form.querySelectorAll('[name]')].filter(x=>rules[x.name]);const res=els.map(check);const first=els.find((x,i)=>!res[i]);if(first){first.focus();return}
    const data=new FormData(form);
    const message=[
      'Bonjour, je souhaite demander un rendez-vous au Centre Dentaire Mejbar.',
      'Nom : '+data.get('nom'),
      'Téléphone : '+data.get('tel'),
      'Motif : '+data.get('soin'),
      'Date souhaitée : '+data.get('date'),
      data.get('msg')?'Message : '+data.get('msg'):''
    ].filter(Boolean).join('\n');
    const whatsappUrl='https://wa.me/212639860110?text='+encodeURIComponent(message);
    document.getElementById('wa-link').href=whatsappUrl;
    window.open(whatsappUrl,'_blank','noopener,noreferrer');
    waDialog.showModal()
  });
  document.getElementById('wa-close').addEventListener('click',()=>waDialog.close());
  // Avis Google (via api/reviews.php, mis en cache 24 h côté serveur)
  const box=document.getElementById('reviews');
  const stars=n=>'★'.repeat(Math.round(n))+'☆'.repeat(5-Math.round(n));
  fetch('assets/data/reviews.json').then(r=>r.ok?r.json():Promise.reject()).then(d=>{
    if(!d.reviews||!d.reviews.length)throw 0;
    box.innerHTML='';
    d.reviews.slice(0,6).forEach(v=>{
      const col=document.createElement('div');col.className='col-md-4';
      const q=document.createElement('blockquote');q.className='quote';
      const s=document.createElement('span');s.className='stars';s.textContent=stars(v.rating);s.setAttribute('aria-label',v.rating+' sur 5');
      const p=document.createElement('p');p.textContent=v.text;
      const f=document.createElement('footer');f.textContent=v.author+(v.when?' · '+v.when:'');
      q.append(s,p,f);col.append(q);box.append(col);
    });
    if(d.rating){document.getElementById('g-rate').textContent=String(d.rating).replace('.',',');document.getElementById('g-stars').textContent=stars(d.rating);document.getElementById('g-total').textContent=d.total?d.total+' avis Google':'';document.getElementById('g-sum').hidden=false}
    document.getElementById('g-link').hidden=false;
  }).catch(()=>{});
  // Lightbox galerie
  const lb=document.getElementById('lb'),tiles=[...document.querySelectorAll('.gi')];let cur=0;
  function show(n){cur=(n+tiles.length)%tiles.length;const im=tiles[cur].querySelector('img');document.getElementById('lb-img').src=im.currentSrc||im.src;document.getElementById('lb-img').alt=im.alt;document.getElementById('lb-cap').textContent=im.alt}
  tiles.forEach((t,i)=>t.addEventListener('click',()=>{show(i);lb.showModal()}));
  document.getElementById('lb-x').onclick=()=>lb.close();document.getElementById('lb-p').onclick=()=>show(cur-1);document.getElementById('lb-n').onclick=()=>show(cur+1);
  lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
  lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
})();
