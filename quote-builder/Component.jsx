"use client";
import { useEffect, useRef } from "react";

function mount(host,options){
  const root=host.shadowRoot||host.attachShadow({mode:'open'})
  const {text,detail,extra,color,background,speed,media,secondary}=options
  const style=document.createElement('style')
  style.textContent=":host{display:block;container-type:inline-size;width:100%;font:16px Arial,sans-serif}\n*{box-sizing:border-box}\n.stage{position:relative;isolation:isolate;min-height:58cqw;display:flex;color:#fff;overflow:hidden}\nh2,p{margin:0;overflow-wrap:anywhere}\nbutton,a{color:inherit;cursor:pointer;font:inherit;background:none;border:0;padding:0}\nbutton:focus-visible,a:focus-visible{outline:2px solid currentColor;outline-offset:-2px}\n[hidden]{display:none!important}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n.stage{display:grid;grid-template-columns:52% 48%;font:clamp(14px,1.9cqw,22px) Arial;align-items:center}\n.visual{height:100%;display:grid;align-content:center;justify-items:center;background:#f1eee7;color:#212821;position:relative}\n.carton{width:94%;aspect-ratio:1;position:relative;--x:calc(50% - .435 * var(--w) + .325 * var(--d));--y:calc(50% - .2 * var(--w) - .245 * var(--d) - .5 * var(--h));filter:drop-shadow(-2cqw 4cqw 2cqw #38230e30)}\n.carton div{position:absolute;transform-origin:0 0;background:var(--paper);box-shadow:inset 0 0 0 .16cqw #0001}\n.lid{left:var(--x);top:var(--y);width:var(--w);height:var(--d);transform:matrix(.87,.4,-.65,.49,0,0);display:grid;place-items:center;container-type:inline-size;overflow:hidden}\n.lid strong{font:bold 11cqw/.94 Arial;letter-spacing:-.06em;max-width:90%;overflow-wrap:anywhere;text-align:center}\n.front{left:calc(var(--x) - .65 * var(--d));top:calc(var(--y) + .49 * var(--d));width:var(--w);height:var(--h);transform:matrix(.87,.4,0,1,0,0);filter:brightness(.86)}\n.front:before{content:'';display:block;width:14%;height:20%;margin:auto;border-radius:0 0 100px 100px;background:#0006}\n.side{left:calc(var(--x) + .87 * var(--w));top:calc(var(--y) + .4 * var(--w));width:var(--d);height:var(--h);transform:matrix(-.65,.49,0,1,0,0);filter:brightness(.66)}\n.dimensions{position:absolute;bottom:6%;font:normal .9em monospace}\n.controls{padding:5cqw;min-width:0}\n.title{font:normal 5cqw/1 Georgia;letter-spacing:-.04em;margin-bottom:3cqw}\np,label{font-size:.9em;color:#fffc}\n.choices,label,.result{display:flex;gap:1cqw;margin:1.2cqw 0 2.4cqw;align-items:center}\n.choices button,input,.request{border-radius:.9cqw;border:1px solid #ffffff45;padding:1cqw;flex:1}\n.choices button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}\n.choices .swatch{border-radius:50%;width:3.6cqw;aspect-ratio:1;flex:none;border:0;margin:.55cqw}\n.swatch[aria-pressed=true]{outline:.2cqw solid #fff;outline-offset:.35cqw}\ninput{background:#ffffff09;color:white;margin-left:auto;width:54%;flex:none;font:inherit}\n.request{width:100%;background:var(--accent);color:#171717;border:none;padding:1.65cqw;font-weight:bold;overflow-wrap:anywhere}\n.result{flex-wrap:wrap;justify-content:space-between;font-size:.9em}\ntextarea{width:100%;height:7em;font:inherit;padding:.65em;resize:vertical}\n.result button,.email{color:var(--accent);text-decoration:underline;text-underline-offset:3px}\n.result output{width:100%}\n:host([data-mini]) .stage{font-size:1.9cqw}\n@container(max-width:520px){\n:host(:not([data-mini])) .stage{grid-template-columns:1fr}\n:host(:not([data-mini])) .carton{width:61%}\n:host(:not([data-mini])) .title{font-size:27px}\n:host(:not([data-mini])) .visual{padding-bottom:6cqw}\n:host(:not([data-mini])) .choices{gap:10px;margin:8px 0 15px}\n:host(:not([data-mini])) .swatch{width:34px}\n:host(:not([data-mini])) :is(button:not(.swatch),input){min-height:40px}\n:host(:not([data-mini])) .request{margin-top:6px}}\n"
  root.replaceChildren(style)
  function make(tag,cls,parent,content=''){
    const el=document.createElement(tag)
    el.className=cls
    el.textContent=content
    parent.append(el)
    return el
  }
  const stage=make('section','stage',root)
  host.toggleAttribute('data-mini',!!options.gallery)
  host.toggleAttribute('data-preview',!!options.preview)
  stage.style.setProperty('--accent',color)
  stage.style.background=background
  stage.style.setProperty('--shade',background)
  stage.setAttribute('aria-label',text)
  let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
  let visible=false,held=false
  const motions=new Set()
  function sync(){
    for(const a of motions){
      if(!visible||paused||held)a.pause()
      else a.play()
    }
  }
  function animate(el,frames,duration,loop=false){
    if(paused&&!loop)return
    const a=el.animate(frames,{duration:duration/speed,iterations:loop?Infinity:1,
      easing:loop?'linear':'cubic-bezier(.19,.78,.2,1)'})
    motions.add(a)
    a.onfinish=a.oncancel=()=>motions.delete(a)
    if(!visible||paused||held)a.pause()
  }
  let point=()=>{}
  const preview=make('div','visual',stage)
const box=make('div','carton',preview)
box.setAttribute('aria-hidden','true')
const lid=make('div','lid',box)
make('strong','',lid,detail)
make('div','front',box)
make('div','side',box)
const dimensions=make('output','dimensions',preview)
const controls=make('div','controls',stage)
make('h2','title',controls,text)
let selectedSize=1,selectedPaper=0
function group(label,choices,initial,select){
  const wrap=make('div','choices',controls)
  wrap.setAttribute('role','group')
  wrap.setAttribute('aria-label',label)
  const buttons=choices.map((name,i)=>{
    const b=make('button','',wrap,name)
    b.type='button'
    b.setAttribute('aria-pressed',String(i===initial))
    b.onclick=()=>{
      buttons.forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)))
      select(i)
      update(true)
    }
    return b
  })
  return buttons
}
make('p','',controls,'Size')
group('Size',['S','M','L'],1,i=>selectedSize=i)
make('p','',controls,'Paper color')
const swatches=group('Paper color',options.paper.map(()=>''),0,i=>selectedPaper=i)
swatches.forEach((btn,i)=>{
  btn.className='swatch'
  btn.style.background=options.paper[i]
  btn.setAttribute('aria-label',options.paper[i])
  btn.title=options.paper[i]
})
const quantityLabel=make('label','',controls,'Quantity')
const qty=make('input','',quantityLabel)
qty.type='number';qty.min='1';qty.max='1000000';qty.step='1';qty.required=true
qty.value=options.quantity
const action=make('button','request',controls,extra)
action.type='button'
const result=make('div','result',controls)
result.hidden=true
const summary=make('textarea','',result)
summary.readOnly=true
summary.setAttribute('aria-label','Quote request')
const copyBtn=make('button','copy',result,'Copy details')
copyBtn.type='button'
const mail=make('a','email',result,'Open email')
mail.hidden=!/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(options.email)
if(options.preview)mail.onclick=e=>e.preventDefault()
const status=make('output','',result)
copyBtn.onclick=async()=>{
  try{await navigator.clipboard.writeText(summary.value);status.textContent='Copied'}
  catch{summary.focus();summary.select();status.textContent='Select and copy the text above.'}
}
function update(moving){
  const [w,d,h]=options.boxSizes[selectedSize]
  const unit=100/Math.max(...options.boxSizes.map(([a,b,c])=>Math.max(a+b*.75,b*.65+c)))
  box.style.setProperty('--w',w*unit+'%')
  box.style.setProperty('--d',d*unit+'%')
  box.style.setProperty('--h',h*unit+'%')
  box.style.setProperty('--paper',options.paper[selectedPaper])
  const rgb=options.paper[selectedPaper].slice(1).match(/../g).map(s=>parseInt(s,16))
  lid.style.color=(rgb[0]*.3+rgb[1]*.59+rgb[2]*.11)>150?'#191912':'#fff'
  dimensions.textContent=[w,d,h].join(' × ')+' cm'
  if(moving){
    box.getAnimations().forEach(a=>a.cancel())
    animate(box,[{transform:'translateY(4%) rotate(-3deg)'},{transform:'translateY(-3%) rotate(1deg)'},{transform:'none'}],520)
  }
  result.hidden=true
  status.textContent=''
  action.setAttribute('aria-expanded','false')
}
qty.oninput=()=>update(false)
action.onclick=()=>{
  if(!qty.reportValidity())return
  summary.value=[detail,'Size: '+dimensions.textContent,'Paper: '+options.paper[selectedPaper],'Quantity: '+qty.valueAsNumber].join('\n')
  if(!mail.hidden)mail.href='mailto:'+options.email+'?subject='+encodeURIComponent('Quote request — '+detail)+'&body='+encodeURIComponent(summary.value)
  result.hidden=!result.hidden
  action.setAttribute('aria-expanded',String(!result.hidden))
  if(!result.hidden)animate(result,[{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],260)
}
update(false)
if(options.gallery)point=(x,y,hover)=>{
  const index=hover?(x<0?0:2):0
  if(selectedPaper!==index)swatches[index].click()
}

  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
  observer.observe(host)
  const measure=null
  measure?.observe(stage)
  return {point,pause(value){paused=value;sync()},destroy(){
    measure?.disconnect()
    observer.disconnect()
    motions.forEach(a=>a.cancel())
    root.replaceChildren()
  }}
}


export default function QiaoEffect() {
  const ref = useRef(null);
  useEffect(() => {
    const instance = mount(ref.current, {
  "color": "#d2fa75",
  "background": "#19271e",
  "text": "Build your box",
  "detail": "PAPERFORM",
  "extra": "Request a quote",
  "speed": 1,
  "strength": 100,
  "amount": 12,
  "href": "",
  "href2": "",
  "boxSizes": [
    [
      18,
      12,
      6
    ],
    [
      26,
      18,
      8
    ],
    [
      32,
      24,
      12
    ]
  ],
  "paper": [
    "#c9ac82",
    "#f1e9da",
    "#94bba3"
  ],
  "email": "",
  "quantity": 500,
  "x1": 32,
  "y1": 42,
  "x2": 71,
  "y2": 59,
  "kind": "block",
  "rule": "",
  "size": "",
  "id": "quote-builder",
  "preview": false,
  "gallery": false,
  "media": "",
  "secondary": ""
});
    return () => instance.destroy();
  }, []);
  return <div ref={ref} />;
}
