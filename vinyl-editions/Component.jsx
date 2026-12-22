// QiaoKit · https://qiaokit.com/effects/vinyl-editions/ · https://qiaokit.com/zh-cn/effects/vinyl-editions/
"use client";
import { useEffect, useRef } from "react";

function mount(host,options){
  const root=host.shadowRoot||host.attachShadow({mode:'open'})
  const {text,detail,extra,color,background,speed,media,secondary}=options
  const style=document.createElement('style')
  style.textContent=":host{display:block;container-type:inline-size;width:100%;font:16px Arial,sans-serif}\n*{box-sizing:border-box}\n.stage{position:relative;isolation:isolate;min-height:58cqw;display:flex;color:#fff;overflow:hidden}\nh2,p{margin:0;overflow-wrap:anywhere}\nbutton,a{color:inherit;cursor:pointer;font:inherit;background:none;border:0;padding:0}\nbutton:focus-visible,a:focus-visible{outline:2px solid currentColor;outline-offset:-2px}\n[hidden]{display:none!important}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n.stage{align-items:center;padding:6cqw 4cqw;gap:3cqw;background-image:radial-gradient(ellipse at 30% 40%,#fff2,transparent 70%)!important}\n.art{position:relative;width:59cqw;flex:none;height:42cqw}\n.disc,.sleeve{position:absolute;top:1cqw;width:40cqw;aspect-ratio:1;transition:left var(--time) cubic-bezier(.2,.7,.25,1)}\n.disc{left:19cqw;border-radius:50%;display:grid;place-items:center;background:conic-gradient(from 22deg,#0004,#fff3 12%,transparent 17%,#0005 27%,#fff2 44%,#0004 50%,#fff4 64%,transparent 70%,#0007 78%,#fff2 94%,#0004),var(--tone);box-shadow:inset 0 0 0 .25cqw #0007,inset 0 0 0 .37cqw #fff3,0 2cqw 3cqw #0007}\n.disc:before{content:\"\";position:absolute;inset:2%;border-radius:50%;background:repeating-radial-gradient(circle closest-side,transparent 0 17%,#0005 17.4% 18%),repeating-radial-gradient(circle,#fff2 0,transparent 1px,#0004 1.6px,transparent max(3px,.43cqw));mask:radial-gradient(circle closest-side,transparent 39%,black 40%)}\n.stamp{border-radius:50%;background:var(--accent);color:#181610;width:32%;aspect-ratio:1;position:relative;font:600 1.1cqw monospace;padding-top:2.6cqw;box-shadow:0 0 0 .6cqw #0006,0 0 0 .7cqw #fff3}\n.stamp:before{content:\"\";position:absolute;inset:46%;border-radius:50%;background:var(--shade);box-shadow:0 0 .2cqw #000}\n.sleeve{left:0;box-shadow:1.2cqw 1.8cqw 3cqw #0007;overflow:hidden}\n.cover{display:block;width:100%;height:100%;object-fit:cover}\n.sleeve:after{content:\"\";position:absolute;inset:0;background:linear-gradient(95deg,#0004,#fff4 1%,#0002 2%,#fff1 6%,transparent 30%);border:1px solid #ffffff30}\n.open .sleeve{left:-24cqw}\n.open .disc{left:18cqw}\n.panel{flex:1;min-width:0;overflow-wrap:anywhere}\n.artist,.version{color:var(--accent);font:600 1.5cqw/1.4 Arial;text-transform:uppercase;letter-spacing:.12em}\n.title{font:normal 6.4cqw/1 Georgia,serif;letter-spacing:-.05em;margin:1.5cqw 0 4cqw}\n.version{color:#fffc;font-size:1.35cqw}\n.picks{display:flex;gap:.7cqw;margin:1cqw 0 2cqw}\n.pick{width:6cqw;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#fff 3%,transparent 5%),linear-gradient(120deg,#fff5,transparent 50%,#0005),var(--tone);box-shadow:inset 0 0 0 .48cqw var(--shade);border:.22cqw solid transparent}\n.pick[aria-pressed=true]{border-color:var(--accent)}\n.toggle,.shop{display:block;width:fit-content;font:500 1.85cqw/1.4 Arial;text-decoration:underline;text-underline-offset:.5cqw;padding:.9cqw 0}\n.shop{color:var(--accent)}\n:host(:not([data-mini])) .pick{min-width:29px}\n:host(:not([data-mini])) :is(.toggle,.shop,.artist,.version){font-size:max(12px,1.65cqw)}\n@container(max-width:490px){\n:host(:not([data-mini])) .stage{flex-direction:column;padding:8cqw}\n:host(:not([data-mini])) .art{margin:9cqw auto;transform:scale(1.37)}\n:host(:not([data-mini])) .panel{width:100%;display:grid;grid-template-columns:55% 45%;align-items:center}\n.artist{grid-area:1/1}.title{grid-area:2/1}.version{grid-area:1/2}.picks{grid-area:2/2}\n:host(:not([data-mini])) .pick{width:10cqw;min-width:26px}\n}\n"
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
const art=make('button','art',stage)
art.type='button'
const disc=make('div','disc',art)
const stamp=make('div','stamp',disc)
const sleeve=make('div','sleeve',art)
const cover=make('img','cover',sleeve)
cover.src=media
cover.alt=''
const panel=make('div','panel',stage)
make('p','artist',panel,detail)
make('h2','title',panel,text)
const version=make('output','version',panel)
const picks=make('div','picks',panel)
const toggle=make('button','toggle',panel)
toggle.type='button'
const shop=make('a','shop',panel,extra)
if(options.preview)shop.onclick=e=>e.preventDefault()
const buttons=options.editions.map(([tone],i)=>{
  const b=make('button','pick',picks)
  b.type='button'
  b.style.setProperty('--tone',tone)
  b.setAttribute('aria-label',(cn?'版本 ':'Edition ')+(i+1)+' · '+tone)
  b.onclick=()=>select(i)
  return b
})
let active=-1,open=false
function reveal(expanded){
  open=expanded
  art.classList.toggle('open',open)
  toggle.textContent=open?(cn?'收回唱片':'Slide back'):(cn?'查看整张唱片':'View full record')
  art.setAttribute('aria-label',toggle.textContent)
  animate(disc,[{transform:open?'rotate(-64deg)':'rotate(64deg)'},{transform:'rotate(0deg)'}],740)
}
art.onclick=toggle.onclick=()=>reveal(!open)
function select(i){
  if(active===i)return
  active=i
  const [tone,url]=options.editions[i]
  disc.style.setProperty('--tone',tone)
  stamp.textContent='A  /  0'+(i+1)
  version.textContent=(cn?'压片版本 ':'Pressing ')+('0'+(i+1))+' / 03'
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  shop.removeAttribute('href')
  shop.hidden=!extra||! /^(https?:\/\/|\/(?![\/\\])|#)/i.test(url)
  if(!shop.hidden)shop.href=url
  animate(disc,[{translate:'-18% 0'},{translate:'0 0'}],620)
}
art.style.setProperty('--time',580/speed+'ms')
select(0)
reveal(false)
if(options.gallery)point=(p,q,over)=>select(over?Math.max(0,Math.min(2,Math.floor((p+1)*1.5))):0)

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
  "color": "#ffb187",
  "background": "#221e20",
  "text": "Blue Hour",
  "detail": "Marin Vale",
  "extra": "View edition",
  "speed": 1,
  "strength": 100,
  "amount": 12,
  "href": "",
  "href2": "",
  "editions": [
    [
      "#161619",
      ""
    ],
    [
      "#ac3424",
      ""
    ],
    [
      "#317875",
      ""
    ]
  ],
  "x1": 32,
  "y1": 42,
  "x2": 71,
  "y2": 59,
  "media": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgNjAwIj4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0ic2t5IiB4Mj0iMCIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiMxODI0NDciLz48c3RvcCBvZmZzZXQ9Ii42NyIgc3RvcC1jb2xvcj0iIzU4N2JhYSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2U5YTU4NCIvPjwvbGluZWFyR3JhZGllbnQ+CjxwYXR0ZXJuIGlkPSJzZWEiIHdpZHRoPSIxMSIgaGVpZ2h0PSI3IiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cmVjdCB3aWR0aD0iMTEiIGhlaWdodD0iNyIgZmlsbD0iIzE4MjY0YSIvPjxwYXRoIGQ9Ik0wIDJIMTEiIHN0cm9rZT0iIzk0YmJlMSIvPjwvcGF0dGVybj4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iI2YzZGZiNiIvPgo8cmVjdCB4PSIyNSIgeT0iMjUiIHdpZHRoPSI1NTAiIGhlaWdodD0iNDM1IiBmaWxsPSJ1cmwoI3NreSkiLz4KPGNpcmNsZSBjeD0iMzUwIiBjeT0iMjY1IiByPSIxNTMiIGZpbGw9IiNmZjhjNTAiLz4KPHBhdGggZD0iTTI1IDM4OEw5OCAzNDggMTIyIDM1MSAxODEgMzEzIDIxOSAzMTEgMjYxIDI4MyAzNzkgMzQwIDQ5MCAyODQgNTc1IDI2N1Y0NjBIMjUiIGZpbGw9IiMzOTQ5NzQiLz4KPHBhdGggZD0iTTI1IDM5OEwxNDQgMzc2IDIyOSAzNDYgMjgwIDM1NCAzNTIgMzQyIDQzMiAzNTIgNTc1IDMyMFY0NjBIMjUiIGZpbGw9IiMyMDI4NDUiLz4KPHBhdGggZD0iTTI1IDQwMEg1NzVWNDYwSDI1IiBmaWxsPSJ1cmwoI3NlYSkiLz4KPHBhdGggZD0iTTI0MCA0MDJINDUwTDMzOCA0NjBIMjgwWiIgZmlsbD0iI2ZmYWI3NiIgb3BhY2l0eT0iLjYiLz4KPHRleHQgeD0iMjMiIHk9IjU1NCIgZm9udC1mYW1pbHk9Ikdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iOTMiIGxldHRlci1zcGFjaW5nPSItNCIgZmlsbD0iIzE0MjQ0NSI+Qmx1ZSBIb3VyPC90ZXh0Pgo8dGV4dCB4PSI1NTAiIHk9IjU0NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE1IiBsZXR0ZXItc3BhY2luZz0iMiIgZmlsbD0iIzE0MjQ0NSIgdGV4dC1hbmNob3I9ImVuZCI+TUFSSU4gVkFMRTwvdGV4dD4KPC9zdmc+DQo=",
  "zh": false,
  "kind": "block",
  "rule": "",
  "size": "",
  "id": "vinyl-editions",
  "preview": false,
  "gallery": false,
  "secondary": ""
});
    return () => instance.destroy();
  }, []);
  return <div ref={ref} />;
}
