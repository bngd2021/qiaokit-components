"use client";
import { useEffect, useRef } from "react";

function mount(host,options){
  const root=host.shadowRoot||host.attachShadow({mode:'open'})
  const {text,detail,extra,color,background,speed,media,secondary}=options
  const style=document.createElement('style')
  style.textContent=":host{display:block;container-type:inline-size;width:100%;font:16px Arial,sans-serif}\n*{box-sizing:border-box}\n.stage{position:relative;isolation:isolate;min-height:58cqw;display:flex;color:#fff;overflow:hidden}\nh2,p{margin:0;overflow-wrap:anywhere}\nbutton,a{color:inherit;cursor:pointer;font:inherit;background:none;border:0;padding:0}\nbutton:focus-visible,a:focus-visible{outline:2px solid currentColor;outline-offset:-2px}\n[hidden]{display:none!important}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n.stage{background-image:none;align-items:center;overflow-wrap:anywhere}\n.assembly{width:54%;align-self:stretch;position:relative;display:grid;place-items:center;background:radial-gradient(ellipse at 45% 45%,#23416688,transparent 69%)}\n.stack{position:relative;width:45%;aspect-ratio:.61;margin-bottom:6cqw}\n.stack:after{content:\"\";position:absolute;inset:80% -32% -1%;background:radial-gradient(ellipse,#000b,transparent 68%);filter:blur(.6cqw)}\n.sheet{position:absolute;inset:0;display:block;width:100%;height:100%;border-radius:1%;border:.14cqw solid #c6ecffac;box-shadow:inset .22cqw 0 .45cqw #ddf7ff77,0 .24cqw #afe6ff,-.25cqw .55cqw #324155,-.28cqw .65cqw #a5d2ff;transition:filter .3s}\n.sheet:before{content:\"\";position:absolute;inset:0;background:linear-gradient(115deg,transparent 9%,#fff1 19%,#ffffff35 29%,transparent 29.3% 34%,#ffffff17 34.3%,transparent 57%,#ffffff28);pointer-events:none}\n.s0{background:linear-gradient(138deg,#77a4c76b,transparent 40%,#cbe9ff30 71%,#c7eeff68);z-index:5}\n.s1,.s3{background:repeating-linear-gradient(0deg,#fff1 0 .06cqw,transparent .08cqw .2cqw),linear-gradient(130deg,#adc8eb35,#d8eaff4d);z-index:4;box-shadow:0 .24cqw #c6d4e4ac}\n.s2{background:repeating-linear-gradient(90deg,#a8c9f974 0 .044cqw,transparent .058cqw 1.6666%),linear-gradient(90deg,#d6e8ff 2%,transparent 2% 96%,#adbfdf 96%) 0 0/16.666% 5%,linear-gradient(#b2cafa 5%,transparent 5% 91%,#c9dfff 91%) 0 0/16.666% 5%,linear-gradient(120deg,#14234b,#091432 40%,#234983 74%,#101c49);z-index:3}\n.s3{z-index:2}.s4{background:linear-gradient(115deg,#637691,#d4dfeb 45%,#8398b6);z-index:1;box-shadow:0 .25cqw #dfe9ff,-.3cqw .63cqw #526784,-.42cqw 1.25cqw #2d3848,-.5cqw 1.4cqw #8996a7}\n.sheet.lit,.sheet:hover{border-color:var(--accent);filter:drop-shadow(0 0 .55cqw var(--accent))}\n.toggle{position:absolute;bottom:3cqw;border:1px solid #ffffff55;padding:1.2cqw 2cqw;border-radius:50px;font-size:1.7cqw;background:var(--shade)}\n.info{width:46%;padding:4cqw 5cqw 4cqw 2cqw}\n.series{font:1.45cqw monospace;letter-spacing:.15em;color:var(--accent);text-transform:uppercase}\nh2{font:500 4.6cqw/1.03 Arial;letter-spacing:-.05em;margin:1.5cqw 0 3cqw}\n.row{display:grid;grid-template-columns:auto 1fr auto;gap:1.3cqw;text-align:left;width:100%;border-top:1px solid #ffffff30;padding:1.4cqw 0;font-size:2cqw;align-items:center}\n.index{opacity:.65;font:1.45cqw monospace}\n.row[aria-expanded=true],.row:hover{color:var(--accent)}\n.desc{font:1.75cqw/1.42 Arial;color:#ffffffc9;padding:0 0 1.6cqw 3cqw}\n@container(max-width:540px){\n:host(:not([data-mini])) .stage{display:block}\n:host(:not([data-mini])) .assembly{width:100%;height:78cqw}\n:host(:not([data-mini])) .stack{width:32%;margin-bottom:12cqw}\n:host(:not([data-mini])) .info{width:100%;padding:4cqw 6cqw}\n:host(:not([data-mini])) .toggle{font-size:13px;padding:9px 15px}\n:host(:not([data-mini])) h2{font-size:26px}\n:host(:not([data-mini])) :is(.series,.index){font-size:11px}\n:host(:not([data-mini])) .row{font-size:16px;min-height:42px;gap:12px}\n:host(:not([data-mini])) .desc{font-size:14px;padding:0 0 12px 26px}\n}\n"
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
  const visual=make('div','assembly',stage)
const stack=make('div','stack',visual)
const toggle=make('button','toggle',visual)
toggle.type='button'
const info=make('div','info',stage)
make('p','series',info,detail)
make('h2','',info,text)
const parts=options.layers.map(([name,desc],i)=>{
  const sheet=make('button','sheet s'+i,stack)
  sheet.type='button'
  sheet.setAttribute('aria-label',name)
  sheet.tabIndex=-1
  const row=make('button','row',info)
  row.type='button'
  make('span','index',row,'0'+(i+1))
  make('span','',row,name)
  make('span','sign',row,'+').setAttribute('aria-hidden','true')
  const body=make('p','desc',info,desc)
  row.onclick=sheet.onclick=()=>show(i,true)
  return {row,sheet,body}
})
let active=2,open=true
function show(index,expanded){
  active=index
  open=expanded
  toggle.textContent=open?'Assemble module':'Separate layers'
  toggle.setAttribute('aria-expanded',String(open))
  parts.forEach(({sheet,row,body},i)=>{
    const selected=i===active
    const y=(i-2)*(open?18.5:1.15)+(open?(i<active?-2:i>active?2:0):0)
    const before=getComputedStyle(sheet).transform
    sheet.getAnimations().forEach(a=>a.cancel())
    sheet.style.transform='translateY('+y+'%) rotateX(70deg) rotateZ(-49deg)'
    sheet.classList.toggle('lit',open&&selected)
    sheet.style.pointerEvents=open?'auto':'none'
    animate(sheet,[{transform:before==='none'?'rotateX(70deg) rotateZ(-49deg)':before},{transform:sheet.style.transform}],690+i*48)
    row.setAttribute('aria-expanded',String(selected))
    row.lastChild.textContent=selected?'−':'+'
    body.hidden=!selected
    if(selected)animate(body,[{opacity:0,translate:'0 4px'},{opacity:1,translate:'0 0'}],380)
  })
}
toggle.onclick=()=>show(active,!open)
show(active,true)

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
  "color": "#7fe1f6",
  "background": "#070e19",
  "text": "Inside the module",
  "detail": "PV SERIES / 01",
  "extra": "",
  "speed": 1,
  "strength": 100,
  "amount": 12,
  "href": "",
  "href2": "",
  "layers": [
    [
      "Front glass",
      "Tempered glass shields the cells from impact while admitting sunlight."
    ],
    [
      "Front encapsulant",
      "A clear bonding film holds the cells against the glass."
    ],
    [
      "Solar cells",
      "Interconnected silicon cells convert sunlight into direct current."
    ],
    [
      "Rear encapsulant",
      "A second film cushions the back of the cell strings."
    ],
    [
      "Backsheet",
      "The outer polymer barrier insulates the module and helps keep moisture out."
    ]
  ],
  "x1": 32,
  "y1": 42,
  "x2": 71,
  "y2": 59,
  "kind": "block",
  "rule": "",
  "size": "",
  "id": "solar-stack",
  "preview": false,
  "gallery": false,
  "media": "",
  "secondary": ""
});
    return () => instance.destroy();
  }, []);
  return <div ref={ref} />;
}
