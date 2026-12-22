"use client";
import { useEffect, useRef } from "react";

function mount(host,options){
  const root=host.shadowRoot||host.attachShadow({mode:'open'})
  const {text,detail,extra,color,background,speed,media,secondary}=options
  const style=document.createElement('style')
  style.textContent=":host{display:block;container-type:inline-size;width:100%;font:16px Arial,sans-serif}\n*{box-sizing:border-box}\n.stage{position:relative;isolation:isolate;min-height:58cqw;display:flex;color:#fff;overflow:hidden}\nh2,p{margin:0;overflow-wrap:anywhere}\nbutton,a{color:inherit;cursor:pointer;font:inherit;background:none;border:0;padding:0}\nbutton:focus-visible,a:focus-visible{outline:2px solid currentColor;outline-offset:-2px}\n[hidden]{display:none!important}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n.stage{align-items:center;overflow-wrap:anywhere}\n.display{position:relative;width:49%;align-self:stretch;display:grid;place-items:center;background:linear-gradient(145deg,#fffc 3%,transparent 54%,#56290838),#e6cda6}\n.pack{transition:scale .35s;position:relative;width:45%;aspect-ratio:.66;color:#281913}\n.bag{position:absolute;inset:0;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;text-align:center;padding:3cqw 1.3cqw 2cqw;border-radius:2% 2% 6% 6%;background:linear-gradient(98deg,#ffffff55,transparent 12% 78%,#0002 94%,#fff4),var(--accent);box-shadow:1.3cqw 2cqw 3cqw #42251255,inset 0 -1cqw 1.3cqw #0002;transform-origin:50% 89%}\n.bag:before{content:\"\";position:absolute;top:1%;height:6%;width:100%;background:repeating-linear-gradient(#29150033 0 .12cqw,transparent .12cqw .38cqw);border-bottom:.22cqw solid #fff5}\n.bag b{font:900 3.3cqw/1 Arial;letter-spacing:-.08em}\n.bag span{font:italic 1.6cqw Georgia}\n.bag :is(span,b){max-width:100%;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.sun{width:73%;aspect-ratio:1;border-radius:50%;background:repeating-radial-gradient(circle at 25% 100%,#29170d 0 .41cqw,transparent .43cqw .81cqw)}\n.shop{width:51%;padding:5cqw}\n.brand{font:bold 1.6cqw Arial;letter-spacing:.21em;text-transform:uppercase;color:var(--accent)}\nh2{font:4.9cqw/1 Georgia;letter-spacing:-.04em;margin:1.5cqw 0 3cqw}\n.choice,.summary{display:flex;align-items:center;justify-content:space-between;gap:1cqw;flex-wrap:wrap;font-size:2cqw}\n.choice{width:100%;border:1px solid #fff4;border-radius:1cqw;padding:1.65cqw 2cqw;margin-bottom:1cqw;transition:background .24s}\n.choice[aria-pressed=true],.choice:hover{background:color-mix(in srgb,var(--accent) 12%,transparent);border-color:var(--accent)}\n.unit,.summary span{font-size:1.65cqw;color:var(--accent)}\n.summary{margin-top:3cqw;font-size:3.5cqw;font-variant-numeric:tabular-nums}\n.order{display:block;margin-top:2cqw;border-radius:1cqw;background:var(--accent);color:#24170d;padding:1.7cqw;text-align:center;text-decoration:none;font:bold 2cqw Arial}\n@container(max-width:540px){\n:host(:not([data-mini])) .stage{display:block}\n:host(:not([data-mini])) .display{width:100%;height:62cqw}\n:host(:not([data-mini])) .pack{width:32%}\n:host(:not([data-mini])) .bag b{font-size:5cqw}\n:host(:not([data-mini])) .bag span{font-size:2.6cqw}\n:host(:not([data-mini])) .shop{width:100%;padding:6cqw}\n:host(:not([data-mini])) :is(.unit,.brand,.summary span){font-size:13px}\n:host(:not([data-mini])) :is(.choice,.order){font-size:16px;padding:13px}\n:host(:not([data-mini])) :is(h2,.summary){font-size:27px}\n}\n"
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
  const display=make('div','display',stage)
const pack=make('div','pack',display)
const shop=make('div','shop',stage)
make('p','brand',shop,detail)
make('h2','',shop,text)
const choices=make('div','choices',shop)
const summary=make('div','summary',shop)
summary.setAttribute('aria-live','polite')
const total=make('strong','',summary)
const savings=make('span','',summary)
const link=make('a','order',shop,extra)
const money=new Intl.NumberFormat('en-US',{style:'currency',currency:options.currency})
const sets=options.bundles
const buttons=sets.map(([count,price],i)=>{
  const btn=make('button','choice',choices)
  btn.type='button'
  make('span','',btn,count===1?'Single bag':count+' bags')
  make('span','unit',btn,money.format(price/count)+' / bag')
  btn.onclick=()=>pick(i)
  return btn
})
function pick(index){
  const [count,price,url]=sets[index]
  buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(index===i)))
  pack.replaceChildren()
  pack.style.scale=count===3?'.79':'1'
  for(let i=0;i<Math.min(count,3);i++){
    const offset=[0,-1,1][i]
    const bag=make('div','bag',pack)
    bag.style.transform='translateX('+offset*(count===2?49:58)+'%) rotate('+offset*11+'deg)'
    if(count===2)bag.style.left='32%'
    bag.style.zIndex=String(3-i)
    make('b','',bag,detail)
    make('div','sun',bag)
    make('span','',bag,text)
    animate(bag,[{translate:'0 15%',opacity:0},{translate:'0 0',opacity:1}],470+170*i)
  }
  total.textContent=money.format(price)
  const diff=Math.round((sets[0][1]*count-price)*100)
  savings.textContent=diff>0?'Save '+money.format(diff/100):''
  animate(total,[{translate:'0 25%',opacity:0},{translate:'0 0',opacity:1}],320)
  link.hidden=price<=0||!extra||! /^(https?:\/\/|\/(?!\/))/i.test(url)
  if(link.hidden)link.removeAttribute('href')
  else link.href=url
}
if(options.preview)link.onclick=e=>e.preventDefault()
pick(1)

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
  "color": "#ffab55",
  "background": "#30221e",
  "text": "House Blend",
  "detail": "MOKA",
  "extra": "Shop this pack",
  "speed": 1,
  "strength": 100,
  "amount": 12,
  "href": "",
  "href2": "",
  "currency": "USD",
  "bundles": [
    [
      1,
      18,
      ""
    ],
    [
      2,
      32,
      ""
    ],
    [
      3,
      45,
      ""
    ]
  ],
  "x1": 32,
  "y1": 42,
  "x2": 71,
  "y2": 59,
  "kind": "block",
  "rule": "",
  "size": "",
  "id": "coffee-bundle",
  "preview": false,
  "gallery": false,
  "media": "",
  "secondary": ""
});
    return () => instance.destroy();
  }, []);
  return <div ref={ref} />;
}
