type Theme='details'|'art'|'place';
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const running=new Set<Animation>();
const seen=new WeakSet<HTMLElement>();
const theme=():Theme|null=>document.body.classList.contains('details')?'details':document.body.classList.contains('art')?'art':document.body.classList.contains('place')?'place':null;

function play(element:HTMLElement,frames:Keyframe[],duration:number,delay=0,easing='cubic-bezier(.2,.75,.25,1)'){
  if(reduced.matches||!element.animate)return;
  const animation=element.animate(frames,{duration,delay,easing,fill:'both'});
  running.add(animation);
  animation.finished.then(()=>{running.delete(animation);animation.cancel();}).catch(()=>running.delete(animation));
}

function reveal(element:HTMLElement,index=0){
  const current=theme();
  if(!current||reduced.matches)return;
  seen.add(element);
  const visual=element.matches('.light-hero-photo,.art-main-photo,.art-side-photo,.color-hero-image,.work,.news-card');
  const action=element.matches('button,a.button');
  const delay=Math.min(index,3)*(current==='details'?85:current==='art'?65:55);
  if(current==='details'){
    play(element,[{opacity:action?1:0,transform:visual?'translateY(16px) scale(.985)':'translateY(18px)'},{opacity:1,transform:'none'}],760,delay,'cubic-bezier(.19,1,.22,1)');
  }else if(current==='art'){
    play(element,visual?[{opacity:.45,clipPath:'inset(0 100% 0 0)',transform:'translateY(12px)'},{opacity:1,clipPath:'inset(0 0 0 0)',transform:'none'}]:[{opacity:action?1:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],650,delay,'cubic-bezier(.76,0,.24,1)');
  }else{
    play(element,[{opacity:action?1:0,transform:visual?'translateY(22px) rotate(-.7deg) scale(.97)':'translateY(25px) scale(.975)'},{opacity:1,transform:visual?'translateY(-2px) rotate(.15deg) scale(1)':'translateY(-3px) scale(1)',offset:.78},{opacity:1,transform:'none'}],570,delay,'cubic-bezier(.16,1,.3,1)');
  }
}

export function animateDialog(dialog:HTMLDialogElement){
  const current=theme();
  if(!current)return;
  dialog.getAnimations().forEach(a=>a.cancel());
  if(current==='details')play(dialog,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],320);
  if(current==='art')play(dialog,[{opacity:0,clipPath:'inset(0 0 12% 0)',transform:'translateY(18px)'},{opacity:1,clipPath:'inset(0 0 0 0)',transform:'none'}],360,0,'cubic-bezier(.76,0,.24,1)');
  if(current==='place')play(dialog,[{opacity:0,transform:'translateY(18px) scale(.95)'},{opacity:1,transform:'translateY(-2px) scale(1)',offset:.8},{opacity:1,transform:'none'}],380);
}

export function animateReview(slide:HTMLElement,direction:number){
  if(reduced.matches)return;
  if(theme()==='details')play(slide,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],420);
  if(theme()==='art')play(slide,[{opacity:0,clipPath:`inset(0 ${direction>0?'100%':'0'} 0 ${direction>0?'0':'100%'})`},{opacity:1,clipPath:'inset(0 0 0 0)'}],400,0,'cubic-bezier(.76,0,.24,1)');
  if(theme()==='place')play(slide,[{opacity:0,transform:`translateX(${direction*18}px) scale(.98)`},{opacity:1,transform:'none'}],360,0,'cubic-bezier(.16,1,.3,1)');
}

export function animateFilterResults(){
  document.querySelectorAll<HTMLElement>('.work:not([hidden])').forEach((element,i)=>{
    const rect=element.getBoundingClientRect();
    if(rect.bottom>0&&rect.top<window.innerHeight){element.getAnimations().forEach(a=>a.cancel());reveal(element,i%3);}
  });
}

export function startMotion(){
  if(!theme())return;
  const selectors=[
    '.hero-copy > *','.light-hero-photo','.art-hero-title h1','.art-statement > *','.art-main-photo','.art-side-photo',
    '.color-hero-copy > *','.color-hero-image','.trust-strip > a','.section-heading','.intent-card','.work','.news-card',
    '.reviews-carousel','.visit-steps','.visit-faq','.color-team-grid > div','.art-about > *','.contact-section > div',
  ].join(',');
  const elements=Array.from(document.querySelectorAll<HTMLElement>(selectors));
  let observer:IntersectionObserver|null=null;
  const observe=()=>{
    if(reduced.matches||!('IntersectionObserver' in window))return;
    observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting)return;
        const element=entry.target as HTMLElement;
        observer?.unobserve(element);
        if(seen.has(element)||element.hidden)return;
        seen.add(element);
        const siblings=Array.from(element.parentElement?.children||[]).filter(e=>e instanceof HTMLElement&&e.matches(selectors));
        reveal(element,Math.max(0,siblings.indexOf(element))%4);
      });
    },{threshold:.08,rootMargin:'0px 0px -20px 0px'});
    elements.filter(e=>!seen.has(e)).forEach(e=>observer?.observe(e));
  };
  observe();
  reduced.addEventListener('change',()=>{
    observer?.disconnect();
    if(reduced.matches){running.forEach(a=>a.cancel());running.clear();}else observe();
  });
  document.querySelectorAll<HTMLDetailsElement>('.visit-faq details').forEach(detail=>detail.addEventListener('toggle',()=>{
    const content=detail.querySelector<HTMLElement>('p');
    if(detail.open&&content){content.getAnimations().forEach(a=>a.cancel());reveal(content);}
  }));
}
