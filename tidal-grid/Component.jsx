"use client";
import { useEffect, useRef } from "react";

function mount(host,settings){
  const canvas=document.createElement('canvas')
  canvas.style.cssText='display:block;width:100%;height:100%'
  host.style.cssText='width:100%;aspect-ratio:16/10;background:'+settings.background
  host.replaceChildren(canvas)
  const ctx=canvas.getContext('2d')
  const {sin,cos,PI}=Math,tau=2*PI
  let x=0,y=0,tx=0,ty=0,t=0,frame=0,last=0,visible=false
  let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
  function dot(a,b,r){ctx.moveTo(a+r,b);ctx.arc(a,b,r,0,tau)}
  function draw(){
    const scale=Math.min(canvas.width/640,canvas.height/360)
    const w=canvas.width/scale,h=canvas.height/scale
    const {amount,strength,spacing,size,color}=settings,k=strength/100
    ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2)
    ctx.clearRect(-w/2,-h/2,w,h)
    ctx.fillStyle=color
    for(let j=0;j<amount;j++){
      const f=j/amount;
      ctx.beginPath();ctx.globalAlpha=.2+.8*f;
      for(let i=-w/2;i<w/2;i+=spacing){
        const a=i*.014+t+f*4+x;
        const z=sin(a)*58+cos(a*.67+f*5+t*.34)*45;
        dot(i,(f-.5)*206+k*z+y*45,(1.1+f*1.7)*size);
      }
      ctx.fill()
    }
  }
  function run(now){
    if(!visible||paused||document.hidden)return
    if(last&&now-last<30){frame=requestAnimationFrame(run);return}
    if(last)t+=Math.min(50,now-last)*settings.speed/1000
    last=now
    x+=(tx-x)*.14
    y+=(ty-y)*.14
    draw()
    frame=requestAnimationFrame(run)
  }
  function sync(){
    cancelAnimationFrame(frame)
    last=0
    if(visible&&!paused&&!document.hidden)frame=requestAnimationFrame(run)
  }
  function point(a,b){tx=a;ty=b}
  canvas.onpointermove=e=>point(e.offsetX/canvas.clientWidth*2-1,e.offsetY/canvas.clientHeight*2-1)
  canvas.onpointerleave=()=>point(0,0)
  const resize=new ResizeObserver(()=>{
    const dpr=Math.min(devicePixelRatio,2)
    canvas.width=Math.max(1,canvas.clientWidth*dpr)
    canvas.height=Math.max(1,canvas.clientHeight*dpr)
    draw()
  })
  const watch=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
  resize.observe(canvas)
  watch.observe(canvas)
  document.addEventListener('visibilitychange',sync)
  return {point,pause(value){paused=value;sync()},destroy(){
    cancelAnimationFrame(frame)
    watch.disconnect()
    resize.disconnect()
    document.removeEventListener('visibilitychange',sync)
    canvas.remove()
  }}
}


export default function QiaoEffect() {
  const ref = useRef(null);
  useEffect(() => {
    const instance = mount(ref.current, {
  "color": "#ac89ff",
  "background": "#09080d",
  "speed": 1,
  "strength": 82,
  "amount": 27,
  "size": 1,
  "spacing": 9
});
    return () => instance.destroy();
  }, []);
  return <div ref={ref} />;
}
