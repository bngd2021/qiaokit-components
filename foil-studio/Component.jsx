// QiaoKit · https://qiaokit.com/effects/foil-studio/ · https://qiaokit.com/zh-cn/effects/foil-studio/
"use client";
import { useEffect, useRef } from "react";

function mount(host,options){
  const root=host.shadowRoot||host.attachShadow({mode:'open'})
  const {text,detail,extra,color,background,speed,media,secondary}=options
  const style=document.createElement('style')
  style.textContent=":host{display:block;container-type:inline-size;width:100%;font:16px Arial,sans-serif}\n*{box-sizing:border-box}\n.stage{position:relative;isolation:isolate;min-height:58cqw;display:flex;color:#fff;overflow:hidden}\nh2,p{margin:0;overflow-wrap:anywhere}\nbutton,a{color:inherit;cursor:pointer;font:inherit;background:none;border:0;padding:0}\nbutton:focus-visible,a:focus-visible{outline:2px solid currentColor;outline-offset:-2px}\n[hidden]{display:none!important}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n.stage{display:flex;flex-direction:column;justify-content:center;min-height:62cqw;--grain:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='166' height='166'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.78' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='white' filter='url(%23n)' opacity='.21' d='M0 0h166v166H0z'/%3E%3C/svg%3E\")}\n.bench{display:grid;place-items:center;position:relative;perspective:120cqw;min-height:53cqw;padding:8cqw 0 12cqw;touch-action:pan-y;cursor:ew-resize;background:linear-gradient(121deg,#15110f33,transparent 23% 67%,#0005),var(--grain),linear-gradient(126deg,#0005,transparent 21% 68%,#0005),radial-gradient(ellipse at 40% 15%,#ffffff38,transparent 78%);background-blend-mode:normal,soft-light,normal,normal}\n.card{position:relative;display:grid;width:51%;aspect-ratio:1.78;transition:transform .32s cubic-bezier(.14,.74,.26,1);border-radius:.28cqw;box-shadow:inset 0 .12cqw #ffffff26,0 .16cqw #0009,0 .33cqw var(--stock),0 .4cqw #000b,0 .68cqw var(--stock),0 .78cqw #0009,0 .94cqw var(--stock),0 1.15cqw #0009,.3cqw 1.45cqw 1.1cqw #0008,1cqw 3cqw 4cqw #0009;background:var(--grain),radial-gradient(ellipse at var(--light),#ffffff25,transparent 75%),linear-gradient(105deg,transparent,#0004),var(--stock);background-blend-mode:hard-light,normal,normal,normal}\n.face{display:flex;flex-direction:column;justify-content:center;align-items:center;min-width:0;padding:3cqw;gap:1.1cqw;text-align:center;filter:drop-shadow(.06cqw .09cqw .04cqw #ffffff42) drop-shadow(-.08cqw -.12cqw .07cqw #000c)}\n.gild,.metal{background-image:linear-gradient(115deg,color-mix(in srgb,var(--metal),black 40%),var(--metal) 23%,#fff9df 38%,var(--metal) 44%,color-mix(in srgb,var(--metal),black 30%) 55%,var(--metal) 63%,#fffcf3 78%,var(--metal) 84%,color-mix(in srgb,var(--metal),black 30%));background-size:225% 100%;background-position:var(--shine,55%) center;transition:background-position .26s}\n.seal{width:10cqw;aspect-ratio:1;mask-size:contain}\n.title,.subtitle{color:transparent;background-clip:text;max-width:100%;overflow-wrap:anywhere}\n.title{font:4.5cqw/1.12 Georgia;letter-spacing:.045em}\n.subtitle{font:1.04cqw/1.5 Arial;text-transform:uppercase;letter-spacing:.33em}\n.angle{position:absolute;bottom:3cqw;width:23cqw;height:3.6cqw;cursor:ew-resize;margin:0;appearance:none;background:linear-gradient(90deg,#fff3,#fff9,#fff3) center/100% 1px no-repeat}\n.angle::-webkit-slider-thumb{appearance:none;width:1.45cqw;height:1.45cqw;border-radius:50%;background:var(--accent);box-shadow:0 .1cqw .5cqw #0004}\n.angle::-moz-range-thumb{border:0;background:var(--accent)}\n.angle:focus-visible{outline:1px solid white}\n@container(max-width:540px){.angle::-webkit-slider-thumb{width:15px;height:15px}}\n.tools{display:flex;align-items:center;justify-content:space-between;gap:2cqw;padding:2.7cqw 5cqw;background:#0004}\n.tools label,.finishes{display:flex;align-items:center;gap:1.6cqw;font:1.85cqw Arial;overflow-wrap:anywhere}\n.tools input{width:26cqw;min-width:0;color:white;background:#ffffff09;font:2cqw Arial;padding:1.1cqw 1.5cqw;border-radius:.6cqw;border:1px solid #fff4}\n.metal{width:3.8cqw;aspect-ratio:1;border-radius:50%;background-size:100%}\n.metal[aria-pressed=true]{outline:1px solid white;outline-offset:.45cqw}\n:host([data-mini]) .tools,:host([data-mini]) .angle{display:none}\n:host([data-mini]) .stage{min-height:0}\n:host([data-mini]) .bench{padding:8cqw 0}\n:host([data-mini]) .card{width:60%}\n@container(max-width:540px){\n:host(:not([data-mini])) .bench{padding:16cqw 0 24cqw}\n:host(:not([data-mini])) .card{width:72%}\n:host(:not([data-mini])) .seal{width:16cqw}\n:host(:not([data-mini])) .title{font-size:6cqw}\n:host(:not([data-mini])) .subtitle{font-size:1.7cqw}\n.angle{width:40cqw;bottom:5cqw;height:32px}\n.tools{display:grid;gap:18px;padding:18px}\n.tools label,.finishes{font-size:14px;gap:14px}\n.tools input{font-size:16px;padding:10px;width:54cqw;margin-left:auto}\n.metal{width:32px;outline-offset:3px}\n.finishes output{margin-right:auto}\n}\n"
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
  const bench=make('div','bench',stage)
const card=make('div','card',bench)
card.style.setProperty('--stock',options.stock)
const foil=make('div','face',card)
const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
svg.setAttribute('viewBox','-62 -62 124 124')
svg.setAttribute('aria-hidden','true')
for(let i=0;i<36;i++){
  const leaf=document.createElementNS(svg.namespaceURI,'ellipse')
  for(const [k,v] of Object.entries({cx:22,cy:0,rx:36,ry:11,transform:'rotate('+i*10+')',stroke:'white','stroke-width':1.25,fill:'none'}))leaf.setAttribute(k,String(v))
  svg.append(leaf)
}
const seal=make('div','seal gild',foil)
seal.style.maskImage='url("data:image/svg+xml,'+encodeURIComponent(new XMLSerializer().serializeToString(svg))+'")'
const title=make('h2','title gild',foil,text)
make('p','subtitle gild',foil,detail)
const tools=make('div','tools',stage)
const label=make('label','',tools,extra||'Brand name')
const input=make('input','',label)
input.type='text'
input.maxLength=64
input.value=text
function printName(){
  title.textContent=input.value||text
  const length=Array.from(title.textContent).reduce((sum,c)=>sum+(c.charCodeAt(0)>255?1.7:1),0)
  title.style.fontSize=length>13?Math.max(1.65,Math.min(3.6,57/length))+'cqw':''
}
printName()
input.oninput=printName
const choices=make('div','finishes',tools)
const finish=make('output','',choices)
const metals=[['Gold',color],['Silver','#d0d9e4'],['Copper','#ef946a']]
const buttons=metals.map(([name,tone],i)=>{
  const b=make('button','metal',choices)
  b.setAttribute('aria-label',name)
  b.type='button'
  b.style.setProperty('--metal',tone)
  b.onclick=()=>pick(i)
  return b
})
function pick(index){
  finish.textContent=metals[index][0]
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
  card.style.setProperty('--metal',metals[index][1])
  animate(foil,[{filter:'brightness(1.55)'},{filter:'brightness(1)'}],510)
}
pick(0)
let last=0
function tilt(x,y){
  card.style.transform='rotateX('+(14-y*13)+'deg) rotateY('+(x*19-7)+'deg) rotateZ(-10deg)'
  card.style.setProperty('--shine',(50-x*47+y*21)+'%')
  card.style.setProperty('--light',(35+x*35)+'% '+(25+y*24)+'%')
}
tilt(0,0)
point=(x,y,over=true)=>{if(!paused)tilt(over?x:0,over?y:0)}
bench.onpointermove=e=>{
  const rect=bench.getBoundingClientRect()
  const fraction=(d,s)=>Math.max(-1,Math.min(1,d*2/s-1))
  point(fraction(e.clientX-rect.left,rect.width),fraction(e.clientY-rect.top,rect.height))
}
bench.onpointerdown=bench.onpointermove
const angle=make('input','angle',bench)
angle.type='range'
angle.min='-100'
angle.max='100'
angle.value='0'
angle.setAttribute('aria-label','Light angle')
angle.oninput=()=>{last=Number(angle.value)/100;tilt(last,0)}
angle.onpointermove=angle.onpointerdown=e=>e.stopPropagation()
bench.onpointerleave=bench.onpointercancel=()=>tilt(last,0)
bench.onpointerup=e=>{if(e.pointerType!=='mouse')tilt(last,0)}
card.style.transitionDuration=(.32/speed)+'s'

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
  "color": "#edc477",
  "background": "#484640",
  "text": "AUREL",
  "detail": "Maison de Parfum",
  "extra": "Brand name",
  "speed": 1,
  "strength": 100,
  "amount": 12,
  "href": "",
  "href2": "",
  "stock": "#153d34",
  "x1": 32,
  "y1": 42,
  "x2": 71,
  "y2": 59,
  "kind": "block",
  "rule": "",
  "size": "",
  "id": "foil-studio",
  "preview": false,
  "gallery": false,
  "media": "",
  "secondary": ""
});
    return () => instance.destroy();
  }, []);
  return <div ref={ref} />;
}
