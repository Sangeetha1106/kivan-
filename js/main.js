(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const done=()=>$('.loader')?.classList.add('done');addEventListener('load',done);setTimeout(done,1500);
const nav=$('nav'),b=$('.burger');b.onclick=()=>b.setAttribute('aria-expanded',nav.classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(e=>io.observe(e));
const slides=$$('.slide'),dots=$$('.dots button');let i=0,t;
if(slides.length){
 const go=n=>{i=(n+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('on',k===i));dots.forEach((d,k)=>d.classList.toggle('on',k===i));
  clearTimeout(t);t=setTimeout(()=>go(i+1),6000)};
 dots.forEach((d,k)=>d.onclick=()=>go(k));
 let x;const h=$('.hero');h.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
 h.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)go(i+(d<0?1:-1))});
 go(0);
}
const rail=$('.rail');if(rail)$$('.arrows button').forEach(a=>a.onclick=()=>rail.scrollBy({left:a.dataset.dir*464,behavior:'smooth'}));
const bill=$('#bill');
if(bill){const rate=$('#rate');const calc=()=>{
  const r=Math.max(1,+rate.value||8),units=bill.value/r,kw=Math.max(1,Math.ceil(units/120*2)/2);
  $('#billv').textContent='₹'+(+bill.value).toLocaleString('en-IN');
  $('#kw').textContent=kw+' kW';$('#units').textContent=Math.round(kw*120);
  $('#save').textContent='₹'+Math.round(Math.min(+bill.value,kw*120*r)*12).toLocaleString('en-IN')};
 bill.oninput=rate.oninput=calc;calc()}
const form=$('#enquiry');
if(form)form.onsubmit=e=>{e.preventDefault();const d=new FormData(form);
 const msg=`Hello Kivaan Solar System,\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nInterested in: ${d.get('need')}\n${d.get('message')||''}`;
 location.href='https://wa.me/919342042228?text='+encodeURIComponent(msg)};
$('#yr').textContent=new Date().getFullYear();
})();
