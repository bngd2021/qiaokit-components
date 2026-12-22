// QiaoKit · https://qiaokit.com/effects/seat-plan/ · https://qiaokit.com/zh-cn/effects/seat-plan/
"use client";
import { useEffect, useRef } from "react";

function mount(host,options){
  const root=host.shadowRoot||host.attachShadow({mode:'open'})
  const {text,detail,extra,color,background,speed,media,secondary}=options
  const style=document.createElement('style')
  style.textContent=":host{display:block;container-type:inline-size;width:100%;font:16px Arial,sans-serif}\n*{box-sizing:border-box}\n.stage{position:relative;isolation:isolate;min-height:58cqw;display:flex;color:#fff;overflow:hidden}\nh2,p{margin:0;overflow-wrap:anywhere}\nbutton,a{color:inherit;cursor:pointer;font:inherit;background:none;border:0;padding:0}\nbutton:focus-visible,a:focus-visible{outline:2px solid currentColor;outline-offset:-2px}\n[hidden]{display:none!important}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n.stage{align-items:center;gap:5cqw;padding:5cqw 4cqw;background-image:radial-gradient(ellipse at 31% -20%,color-mix(in srgb,var(--accent) 30%,transparent),transparent 55%)!important}\n.chart{width:54cqw;flex:none}\n.apron{width:88%;margin:0 2% 5cqw auto;text-align:center;color:var(--accent);font:600 1.55cqw Arial;text-transform:uppercase;letter-spacing:.35em;position:relative}\n.apron:after{content:\"\";position:absolute;inset:170% 0 auto;height:5cqw;border-top:.4cqw solid;border-radius:50%;filter:drop-shadow(0 1cqw 1cqw var(--accent))}\n.line{display:grid;grid-template-columns:5% repeat(4,1fr) 5% repeat(4,1fr);align-items:center;text-align:center;font:1.6cqw monospace;color:#fff9}\n.line:nth-child(3){margin-bottom:1.4cqw}\n.seat{display:grid;place-items:center;aspect-ratio:1;min-width:0}\n.seat:nth-child(6){grid-column:7}\n.chair{width:83%;height:76%;display:grid;place-items:center;border-radius:30% 30% 18% 18%;background:linear-gradient(#ffffff25,#ffffff0a),#ffffff10;box-shadow:inset 0 -.45cqw #ffffff26,0 .35cqw .5cqw #0005;color:#fff;font-size:1.65cqw}\n.line:nth-child(-n+3) .chair{background-color:color-mix(in srgb,var(--accent) 22%,transparent)}\n.seat:disabled{cursor:default}\n.seat:disabled .chair{background:#0002;color:#fff7;box-shadow:none;border:1px dashed #ffffff30}\n.seat:enabled:hover .chair{outline:1px solid var(--accent)}\n.seat[aria-pressed=true] .chair{color:#180f10;background:var(--accent);box-shadow:inset 0 -.5cqw #0002,0 0 2cqw color-mix(in srgb,var(--accent) 30%,transparent)}\n.key{display:flex;justify-content:space-around;gap:1cqw;margin-top:3cqw;flex-wrap:wrap;font-size:1.65cqw;color:#fffd}\n.key span:first-child{color:var(--accent)}\n.ticket{flex:1;min-width:0;padding:3.5cqw 3cqw 2.5cqw;background:#fff3de;color:#301a17;overflow-wrap:anywhere;box-shadow:0 2cqw 4cqw #0006;mask:radial-gradient(circle at 0 0,transparent .55cqw,black .6cqw) 0 0/1.2cqw 100% repeat-x,linear-gradient(black,black) 0 .6cqw/100% calc(100% - 1.2cqw) no-repeat}\n.venue{font:1.42cqw monospace;letter-spacing:.04em;text-transform:uppercase}\n.title{font:italic 4.8cqw/1 Georgia,serif;letter-spacing:-.06em;margin:1.4cqw 0 2cqw}\n.receipt{display:grid;border-top:1px dashed #301a1750;gap:1cqw;padding:2cqw 0}\n.names{font:1.65cqw/1.5 monospace;min-height:4.8cqw}\nsmall,.note{font-size:1.5cqw}\n.total{font:500 4.4cqw/1.1 Arial;letter-spacing:-.045em}\n.clear{width:100%;padding:1.35cqw;background:#301a17;color:#fff3de;font-size:1.7cqw;margin-bottom:2cqw}\n.clear:disabled{cursor:default;background:#301a1715;color:#301a17ab}\n.note{text-align:center}\n:host(:not([data-mini])) :is(.key,.line,.chair,.apron,.note,.venue,.names,small,.clear){font-size:max(11px,1.55cqw)}\n@container(max-width:540px){\n:host(:not([data-mini])) .stage{flex-direction:column;gap:5cqw;padding:6cqw}\n:host(:not([data-mini])) .chart,:host(:not([data-mini])) .ticket{width:100%}\n:host(:not([data-mini])) .ticket{display:grid;grid-template-columns:1fr 1fr;gap:1.5cqw 3cqw;padding:4cqw}\n:host(:not([data-mini])) .title{font-size:6cqw;grid-row:2}\n:host(:not([data-mini])) .receipt{grid-area:1/2/3/3;padding:0 0 0 3cqw;border:none;border-left:1px dashed #301a1750}\n:host(:not([data-mini])) .clear{min-height:36px;margin:0}\n:host(:not([data-mini])) .note{align-self:center}\n:host(:not([data-mini])) .apron{margin-bottom:7cqw}\n}\n"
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
  const cn=options.zh
const {rates,currency,blocked}=options
if(rates.some(n=>n===null||n<0||n>9999||Number(n.toFixed(2))!==n)){
  make('p','warning',stage,cn?'请核对两档票价':'Check both ticket prices')
}else{
const fmt=new Intl.NumberFormat(cn?'zh-CN':'en-US',{style:'currency',currency,minimumFractionDigits:rates.some(n=>!Number.isInteger(n))?2:0,maximumFractionDigits:2})
const chart=make('div','chart',stage)
make('div','apron',chart,cn?'舞台':'Stage')
const seats=new Map()
const chosen=new Set()
const ticket=make('div','ticket',stage)
make('p','venue',ticket,detail)
make('h2','title',ticket,text)
const receipt=make('output','receipt',ticket)
const names=make('div','names',receipt)
const label=make('small','',receipt)
const sum=make('strong','total',receipt)
const clear=make('button','clear',ticket,cn?'清空选择':'Clear selection')
clear.type='button'
make('p','note',ticket,cn?'仅供估价 · 未锁座':'Estimate only · Seats not held')
function update(){
  const keys=[...chosen].sort()
  names.textContent=keys.join(' · ')||(cn?'请在座位图上选择':'Choose seats on the map')
  const cents=keys.reduce((n,id)=>n+seats.get(id).cents,0)
  label.textContent=cn?keys.length+' 座 · 小计 '+currency:keys.length+(keys.length===1?' seat':' seats')+' · Subtotal '+currency
  sum.textContent=fmt.format(cents/100)
  clear.disabled=!keys.length
  for(const [id,{button}] of seats)button.setAttribute('aria-pressed',String(chosen.has(id)))
}
for(const [i,row] of [...'ABCDE'].entries()){
  const line=make('div','line',chart)
  const cents=Math.round(rates[i<2?0:1]*100)
  make('span','',line,row)
  for(let j=1;j<=8;j++){
    const id=row+j
    const button=make('button','seat',line)
    button.type='button'
    button.disabled=blocked.includes(id)
    const title=id+' · '+(button.disabled?(cn?'不可选':'Unavailable'):fmt.format(cents/100))
    button.title=title
    button.setAttribute('aria-label',title)
    make('span','chair',button,button.disabled?'×':String(j))
    seats.set(id,{button,cents})
    button.onclick=()=>{
      if(chosen.has(id))chosen.delete(id)
      else chosen.add(id)
      update()
      animate(button,[{scale:'.83'},{scale:'1'}],300)
      animate(sum,[{translate:'0 8%'},{translate:'0 0'}],310)
    }
  }
}
const key=make('div','key',chart)
rates.forEach((n,i)=>make('span','',key,(i?'C–E  ':'A–B  ')+fmt.format(n)))
make('span','',key,cn?'× 不可选':'× Unavailable')
clear.onclick=()=>{
  const first=chosen.values().next().value
  chosen.clear()
  update()
  seats.get(first)?.button.focus({preventScroll:true})
}
if(options.gallery){
  for(const id of ['B4','B5'])if(!blocked.includes(id))chosen.add(id)
  point=(x,y,over)=>{
    chosen.clear()
    const row=over?'ABCDE'[Math.min(4,Math.max(0,Math.floor((y+1)*2.5)))]:'B'
    const n=over?Math.max(1,Math.min(7,Math.round((x+1)*3)+1)):4
    for(const id of [row+n,row+(n+1)])if(!blocked.includes(id))chosen.add(id)
    update()
  }
}
update()
animate(ticket,[{translate:'0 3%'},{translate:'0 0'}],590)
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
  "color": "#ffbb79",
  "background": "#211523",
  "text": "Nocturne",
  "detail": "Chamber Hall · 19:30",
  "extra": "",
  "speed": 1,
  "strength": 100,
  "amount": 12,
  "href": "",
  "href2": "",
  "rates": [
    86,
    54
  ],
  "currency": "USD",
  "blocked": [
    "A3",
    "A4",
    "B7",
    "D2",
    "E6"
  ],
  "x1": 32,
  "y1": 42,
  "x2": 71,
  "y2": 59,
  "zh": false,
  "kind": "block",
  "rule": "",
  "size": "",
  "id": "seat-plan",
  "preview": false,
  "gallery": false,
  "media": "",
  "secondary": ""
});
    return () => instance.destroy();
  }, []);
  return <div ref={ref} />;
}
