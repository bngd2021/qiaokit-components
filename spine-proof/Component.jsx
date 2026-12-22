// QiaoKit · https://qiaokit.com/effects/spine-proof/ · https://qiaokit.com/zh-cn/effects/spine-proof/
"use client";
import { useEffect, useRef } from "react";

function mount(host,options){
  const root=host.shadowRoot||host.attachShadow({mode:'open'})
  const {text,detail,extra,color,background,speed,media,secondary}=options
  const style=document.createElement('style')
  style.textContent=":host{display:block;container-type:inline-size;width:100%;font:16px Arial,sans-serif}\n*{box-sizing:border-box}\n.stage{position:relative;isolation:isolate;min-height:58cqw;display:flex;color:#fff;overflow:hidden}\nh2,p{margin:0;overflow-wrap:anywhere}\nbutton,a{color:inherit;cursor:pointer;font:inherit;background:none;border:0;padding:0}\nbutton:focus-visible,a:focus-visible{outline:2px solid currentColor;outline-offset:-2px}\n[hidden]{display:none!important}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n.stage{align-items:center;gap:4cqw;padding:5cqw;background-image:radial-gradient(ellipse at 25% 25%,#fff2,transparent 65%)!important}\n.scene{width:46cqw;flex:none;display:grid;place-items:center;height:47cqw;perspective:105cqw}\n.book{display:flex;position:relative;transform-style:preserve-3d;transform:rotateX(9deg) rotateY(33deg) rotateZ(-6deg);height:var(--height);width:var(--face);box-shadow:1cqw 3cqw 4cqw #0008}\n.front,.back,.spine{position:relative;overflow:hidden;height:100%}\n.front,.back{width:var(--face);background:var(--shade)}\n.book img{display:block;width:100%;height:100%;object-fit:cover}\n.front:after,.back:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#fff5,#0004 1%,#fff1 3%,#0004 4%,#ffffff15 6%,transparent 25%);box-shadow:inset 0 0 0 .1cqw #fff3}\n.spine{position:absolute;right:100%;width:var(--depth);background:linear-gradient(90deg,#0006,#ffffff18 33%,#0005),var(--shade);transform-origin:right;transform:rotateY(-90deg);color:var(--accent);display:grid;place-items:center}\n.spine span{writing-mode:vertical-rl;font:1.3cqw Georgia;letter-spacing:.12em;white-space:nowrap}\n.book:not(.flat):after{content:'';position:absolute;width:100%;height:var(--depth);bottom:100%;transform-origin:bottom;transform:rotateX(90deg);background:repeating-linear-gradient(#f2e9d7,#c5b69c 1px,#eadccc 2px)}\n.back{display:none}\n.imprint{position:absolute;left:9%;right:9%;top:18%;padding:2cqw .6cqw;text-align:center;font:2.9cqw Georgia;letter-spacing:-.04em;overflow-wrap:anywhere;background:var(--shade);color:var(--accent);outline:1px solid currentColor;outline-offset:-.5cqw}\n.flat{transform:none;width:calc(2 * var(--face) + var(--depth));outline:var(--trim) solid var(--accent);outline-offset:0}\n.flat .back{display:block;transform:scaleX(-1)}\n.flat .spine{position:relative;right:auto;transform:none;outline:1px dashed var(--accent);z-index:1}\n.flat .imprint{font-size:1.8cqw}\n.panel{flex:1;min-width:0}\n.series{font:600 1.48cqw Arial;letter-spacing:.15em;text-transform:uppercase;color:var(--accent)}\nh2{font:normal 6cqw/1.12 Georgia,serif;letter-spacing:-.05em;margin:1cqw 0 3cqw}\n.pages{display:grid;grid-template-columns:1fr auto;font-size:2cqw}\ninput{grid-column:1/-1;width:100%;margin:0;accent-color:var(--accent);height:4cqw;cursor:pointer}\noutput{display:grid;gap:.8cqw;font-variant-numeric:tabular-nums;margin:2cqw 0 3cqw}\nsmall{font-size:1.7cqw;color:#fffc}\nstrong{font:normal 4.5cqw Georgia;color:var(--accent);margin-bottom:1.3cqw}\noutput b{font-size:2.4cqw}\n.expand{padding:1.3cqw 2.3cqw;border:1px solid var(--accent);color:var(--accent);font-size:1.85cqw}\n:host(:not([data-mini])) :is(.series,.pages,small,.expand){font-size:max(12px,1.75cqw)}\n:host(:not([data-mini])) input{min-height:30px}\n@container(max-width:480px){\n:host(:not([data-mini])) .stage{flex-direction:column;padding:7cqw}\n:host(:not([data-mini])) .scene{transform:scale(1.36);margin:8cqw 0 10cqw}\n:host(:not([data-mini])) .panel{width:100%}\n:host(:not([data-mini])) output{grid-template-columns:38% 62%;align-items:center}\n:host(:not([data-mini])) output small:nth-child(3){grid-area:1/2}\n:host(:not([data-mini])) output b{font-size:3.6cqw}\n:host(:not([data-mini])) .expand{min-height:36px;width:100%}\n}\n"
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
const {width:w,height:h,microns,bleed}=options.book
if(!w||!h||!microns||bleed===null){
  make('p','warning',stage,cn?'请核对纸张参数':'Check paper dimensions')
}else{
  const scene=make('div','scene',stage)
  const book=make('div','book',scene)
  const back=make('div','back',book)
  const spine=make('div','spine',book)
  const front=make('div','front',book)
  for(const side of [front,back]){
    const image=make('img','',side)
    image.src=media
    image.alt=''
  }
  make('div','imprint',front,text)
  make('span','',spine,text)
  const panel=make('div','panel',stage)
  make('p','series',panel,detail)
  make('h2','title',panel,text)
  const label=make('label','pages',panel)
  make('span','',label,cn?'内页页数':'Interior pages')
  const count=make('b','',label)
  const slider=make('input','',label)
  slider.type='range'
  slider.min=32
  slider.max=800
  slider.step=2
  slider.value=288
  slider.setAttribute('aria-label',cn?'内页页数':'Interior pages')
  const results=make('output','',panel)
  make('small','',results,cn?'估算书脊厚度':'Estimated spine')
  const thickness=make('strong','',results)
  make('small','',results,cn?'封面展开尺寸（含出血）':'Full wrap with bleed')
  const dimensions=make('b','',results)
  const expand=make('button','expand',panel)
  expand.type='button'
  let flat=false
  function update(){
    const mm=Number(slider.value)*microns/2000
    count.textContent=slider.value
    thickness.textContent=mm.toFixed(2)+' mm'
    dimensions.textContent=Number((w*2+mm+2*bleed).toFixed(2))+' × '+(h+2*bleed)+' mm'
    const scale=Math.min(42/(flat?2*w+mm+2*bleed:w+mm),43/(h+2*bleed))
    book.style.setProperty('--face',w*scale+'cqw')
    book.style.setProperty('--depth',mm*scale+'cqw')
    book.style.setProperty('--trim',bleed*scale+'cqw')
    book.style.setProperty('--height',h*scale+'cqw')
    book.classList.toggle('flat',flat)
    expand.textContent=flat?(cn?'查看装订效果':'View bound book'):(cn?'展开封面':'Unfold cover')
  }
  slider.oninput=update
  expand.onclick=()=>{
    flat=!flat
    update()
    animate(book,[{scale:'.94'},{scale:'1'}],480)
  }
  update()
  animate(book,[{translate:'0 4%'},{translate:'0 0'}],650)
  if(options.gallery)point=(p,q,over)=>{slider.value=over?416+p*384:288;update()}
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
  "color": "#f5d999",
  "background": "#392027",
  "text": "Florilegium",
  "detail": "Botanical studies",
  "extra": "",
  "speed": 1,
  "strength": 100,
  "amount": 12,
  "href": "",
  "href2": "",
  "book": {
    "width": 148,
    "height": 210,
    "microns": 110,
    "bleed": 3
  },
  "x1": 32,
  "y1": 42,
  "x2": 71,
  "y2": 59,
  "media": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MDAgNzEwIj4KPGRlZnM+CiA8bGluZWFyR3JhZGllbnQgaWQ9ImdvbGQiIHgyPSIxIiB5Mj0iLjUiPjxzdG9wIHN0b3AtY29sb3I9IiNhYjYwMzMiLz48c3RvcCBvZmZzZXQ9Ii40MyIgc3RvcC1jb2xvcj0iI2ZmZGY4YyIvPjxzdG9wIG9mZnNldD0iLjciIHN0b3AtY29sb3I9IiNlN2EyNDciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmYmQzOWIiLz48L2xpbmVhckdyYWRpZW50PgogPHBhdGggaWQ9ImxlYWYiIGQ9Ik0wIDBRLTEwIC00NCAtMTA4IC05M1QtMjAxIC0xNjhRLTE2MiAtMjEzIC0xMzkgLTIwNlEtMTIwIC0yMzMgLTgwIC0yMjJRLTM5IC0yNDcgLTE3IC0yMzFMMSAtMTY0TDEzIC0yMzFRNTQgLTI1MSA4OCAtMjI0UTExMSAtMjMwIDE0OSAtMjEyUTE3MCAtMjA3IDIwMyAtMTY3UTE5MCAtMTI1IDEwNyAtOTRUMCAwWiIvPgogPGNsaXBQYXRoIGlkPSJjbGlwIj48dXNlIGhyZWY9IiNsZWFmIi8+PC9jbGlwUGF0aD4KIDxnIGlkPSJmYW4iPjxwYXRoIGQ9Ik0wIC0yUS02IDExMiA5MiAxOTciIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2RmYTI1NSIgc3Ryb2tlLXdpZHRoPSIzIi8+PHVzZSBocmVmPSIjbGVhZiIgZmlsbD0idXJsKCNnb2xkKSIgc3Ryb2tlPSIjZjlkY2EzIiBzdHJva2Utd2lkdGg9IjEuNiIvPgogPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXApIiBzdHJva2U9IiM2NDM2MjEiIHN0cm9rZS13aWR0aD0iMS4xIiBmaWxsPSJub25lIj48cGF0aCBkPSJNMCAwUS04NSAtMTIwIC0zMTUgLTEzMCIvPjxwYXRoIGQ9Ik0wIDBRLTgyIC0xMjAgLTMwNSAtMTQwIi8+PHBhdGggZD0iTTAgMFEtODAgLTEyMCAtMjk1IC0xNDkiLz48cGF0aCBkPSJNMCAwUS03NyAtMTIwIC0yODUgLTE1OCIvPjxwYXRoIGQ9Ik0wIDBRLTc0IC0xMjAgLTI3NCAtMTY2Ii8+PHBhdGggZD0iTTAgMFEtNzEgLTEyMCAtMjY0IC0xNzQiLz48cGF0aCBkPSJNMCAwUS02OSAtMTIwIC0yNTQgLTE4MiIvPjxwYXRoIGQ9Ik0wIDBRLTY2IC0xMjAgLTI0NCAtMTkwIi8+PHBhdGggZD0iTTAgMFEtNjMgLTEyMCAtMjM0IC0xOTciLz48cGF0aCBkPSJNMCAwUS02MCAtMTIwIC0yMjQgLTIwNCIvPjxwYXRoIGQ9Ik0wIDBRLTU4IC0xMjAgLTIxMyAtMjExIi8+PHBhdGggZD0iTTAgMFEtNTUgLTEyMCAtMjAzIC0yMTgiLz48cGF0aCBkPSJNMCAwUS01MiAtMTIwIC0xOTMgLTIyNCIvPjxwYXRoIGQ9Ik0wIDBRLTQ5IC0xMjAgLTE4MyAtMjI5Ii8+PHBhdGggZD0iTTAgMFEtNDcgLTEyMCAtMTczIC0yMzUiLz48cGF0aCBkPSJNMCAwUS00NCAtMTIwIC0xNjMgLTI0MCIvPjxwYXRoIGQ9Ik0wIDBRLTQxIC0xMjAgLTE1MiAtMjQ1Ii8+PHBhdGggZD0iTTAgMFEtMzggLTEyMCAtMTQyIC0yNDkiLz48cGF0aCBkPSJNMCAwUS0zNiAtMTIwIC0xMzIgLTI1NCIvPjxwYXRoIGQ9Ik0wIDBRLTMzIC0xMjAgLTEyMiAtMjU4Ii8+PHBhdGggZD0iTTAgMFEtMzAgLTEyMCAtMTEyIC0yNjEiLz48cGF0aCBkPSJNMCAwUS0yNyAtMTIwIC0xMDIgLTI2NCIvPjxwYXRoIGQ9Ik0wIDBRLTI1IC0xMjAgLTkxIC0yNjciLz48cGF0aCBkPSJNMCAwUS0yMiAtMTIwIC04MSAtMjcwIi8+PHBhdGggZD0iTTAgMFEtMTkgLTEyMCAtNzEgLTI3MiIvPjxwYXRoIGQ9Ik0wIDBRLTE2IC0xMjAgLTYxIC0yNzQiLz48cGF0aCBkPSJNMCAwUS0xNCAtMTIwIC01MSAtMjc2Ii8+PHBhdGggZD0iTTAgMFEtMTEgLTEyMCAtNDEgLTI3OCIvPjxwYXRoIGQ9Ik0wIDBRLTggLTEyMCAtMzAgLTI3OSIvPjxwYXRoIGQ9Ik0wIDBRLTUgLTEyMCAtMjAgLTI3OSIvPjxwYXRoIGQ9Ik0wIDBRLTMgLTEyMCAtMTAgLTI4MCIvPjxwYXRoIGQ9Ik0wIDBRMCAtMTIwIDAgLTI4MCIvPjxwYXRoIGQ9Ik0wIDBRMyAtMTIwIDEwIC0yODAiLz48cGF0aCBkPSJNMCAwUTUgLTEyMCAyMCAtMjc5Ii8+PHBhdGggZD0iTTAgMFE4IC0xMjAgMzAgLTI3OSIvPjxwYXRoIGQ9Ik0wIDBRMTEgLTEyMCA0MSAtMjc4Ii8+PHBhdGggZD0iTTAgMFExNCAtMTIwIDUxIC0yNzYiLz48cGF0aCBkPSJNMCAwUTE2IC0xMjAgNjEgLTI3NCIvPjxwYXRoIGQ9Ik0wIDBRMTkgLTEyMCA3MSAtMjcyIi8+PHBhdGggZD0iTTAgMFEyMiAtMTIwIDgxIC0yNzAiLz48cGF0aCBkPSJNMCAwUTI1IC0xMjAgOTEgLTI2NyIvPjxwYXRoIGQ9Ik0wIDBRMjcgLTEyMCAxMDIgLTI2NCIvPjxwYXRoIGQ9Ik0wIDBRMzAgLTEyMCAxMTIgLTI2MSIvPjxwYXRoIGQ9Ik0wIDBRMzMgLTEyMCAxMjIgLTI1OCIvPjxwYXRoIGQ9Ik0wIDBRMzYgLTEyMCAxMzIgLTI1NCIvPjxwYXRoIGQ9Ik0wIDBRMzggLTEyMCAxNDIgLTI0OSIvPjxwYXRoIGQ9Ik0wIDBRNDEgLTEyMCAxNTIgLTI0NSIvPjxwYXRoIGQ9Ik0wIDBRNDQgLTEyMCAxNjMgLTI0MCIvPjxwYXRoIGQ9Ik0wIDBRNDcgLTEyMCAxNzMgLTIzNSIvPjxwYXRoIGQ9Ik0wIDBRNDkgLTEyMCAxODMgLTIyOSIvPjxwYXRoIGQ9Ik0wIDBRNTIgLTEyMCAxOTMgLTIyNCIvPjxwYXRoIGQ9Ik0wIDBRNTUgLTEyMCAyMDMgLTIxOCIvPjxwYXRoIGQ9Ik0wIDBRNTggLTEyMCAyMTMgLTIxMSIvPjxwYXRoIGQ9Ik0wIDBRNjAgLTEyMCAyMjQgLTIwNCIvPjxwYXRoIGQ9Ik0wIDBRNjMgLTEyMCAyMzQgLTE5NyIvPjxwYXRoIGQ9Ik0wIDBRNjYgLTEyMCAyNDQgLTE5MCIvPjxwYXRoIGQ9Ik0wIDBRNjkgLTEyMCAyNTQgLTE4MiIvPjxwYXRoIGQ9Ik0wIDBRNzEgLTEyMCAyNjQgLTE3NCIvPjxwYXRoIGQ9Ik0wIDBRNzQgLTEyMCAyNzQgLTE2NiIvPjxwYXRoIGQ9Ik0wIDBRNzcgLTEyMCAyODUgLTE1OCIvPjxwYXRoIGQ9Ik0wIDBRODAgLTEyMCAyOTUgLTE0OSIvPjxwYXRoIGQ9Ik0wIDBRODIgLTEyMCAzMDUgLTE0MCIvPjwvZz48L2c+CiA8cGF0dGVybiBpZD0iZ3JhaW4iIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxwYXRoIGQ9Ik0wIDBINE0wIDBWNCIgc3Ryb2tlPSIjZmZmIiBvcGFjaXR5PSIuMDkiLz48L3BhdHRlcm4+CjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjUwMCIgaGVpZ2h0PSI3MTAiIGZpbGw9IiM1MDFjMjMiLz4KPHVzZSBocmVmPSIjZmFuIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMjAgMTQ0KSByb3RhdGUoLTU2KSBzY2FsZSgwLjg0KSIvPgo8dXNlIGhyZWY9IiNmYW4iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDM0OCAxNTEpIHJvdGF0ZSg0MSkgc2NhbGUoMC45NSkiLz4KPHVzZSBocmVmPSIjZmFuIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1MzAgNDM1KSByb3RhdGUoMTUpIHNjYWxlKDAuOTUpIi8+Cjx1c2UgaHJlZj0iI2ZhbiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODYgNTE3KSByb3RhdGUoLTQxKSBzY2FsZSgxLjA2KSIvPgo8dXNlIGhyZWY9IiNmYW4iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI3MSA1OTQpIHJvdGF0ZSgxNykgc2NhbGUoMS4yMykiLz4KPHVzZSBocmVmPSIjZmFuIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0NzUgNzQ2KSByb3RhdGUoMzIpIHNjYWxlKDAuOSkiLz4KPHVzZSBocmVmPSIjZmFuIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0NiA3NDIpIHJvdGF0ZSgtMzgpIHNjYWxlKDAuOCkiLz4KPHJlY3Qgd2lkdGg9IjUwMCIgaGVpZ2h0PSI3MTAiIGZpbGw9InVybCgjZ3JhaW4pIi8+CjxyZWN0IHg9IjI0IiB5PSIyMyIgd2lkdGg9IjQ1MiIgaGVpZ2h0PSI2NjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZiZTZhYiIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjwvc3ZnPg0K",
  "zh": false,
  "kind": "block",
  "rule": "",
  "size": "",
  "id": "spine-proof",
  "preview": false,
  "gallery": false,
  "secondary": ""
});
    return () => instance.destroy();
  }, []);
  return <div ref={ref} />;
}
