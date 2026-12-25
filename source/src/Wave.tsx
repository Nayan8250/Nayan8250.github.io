import {useEffect,useRef} from "react"
export function Wave(){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
 const el=ref.current!
 const ctx=el.getContext("2d")!
 function paint(){
  const w=el.clientWidth,h=el.clientHeight,d=Math.min(2,window.devicePixelRatio||1)
  if(!w||!h)return
  el.width=w*d;el.height=h*d
  ctx.setTransform(d,0,0,d,0,0)
  let seed=171
  const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const {sin,cos,exp,PI}=Math, gauss=(v:number)=>exp(-v*v)
  function dot(x:number,y:number,rad:number,col:string){ctx.beginPath();ctx.arc(x,y,rad,0,2*PI);ctx.fillStyle=col;ctx.fill()}
  function glow(x:number,y:number,rad:number,color:string){
   const g=ctx.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,color);g.addColorStop(1,'transparent')
   ctx.fillStyle=g;ctx.fillRect(x-rad,y-rad,2*rad,2*rad)
  }
  glow(w*.56,h*.44,w*.45,"#006aa138")
  glow(w*.76,h*.6,w*.4,"#133dbb38")
  for(let n=0;n<1100;n++){
   const x=w*r(),y=h*r()
   dot(x,y,r()**4*1.2+.2,'rgba(156,215,255,'+(r()**2*.67+.1)+')')
  }
  ctx.lineWidth=.65
  for(let x=w*.11;x<w;x+=w*.094){
   for(let y=h*.125;y<h;y+=h*.15){
    ctx.fillStyle='#8bbdf556';ctx.fillRect(x-3,y,6,.8);ctx.fillRect(x,y-3,.8,6)
   }
  }
  const gradient=(colors:string[])=>{const g=ctx.createLinearGradient(0,0,w,0);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g}
  const lines=gradient(['#2361ef','#197bff','#22cdff','#67f7ff','#2682ff','#596afa'])
  const back=gradient(['#3441c2','#1353ff','#426aff','#356aff','#6858ff'])
  function wave(x:number,t:number,layer:number){
   const shift=x-.59-t*.094
   let phase=shift*16+shift*shift*8
   let size=(.04+.27*gauss(shift*4.7)+.049*gauss((x-.81)*7))
   const twist=.043*cos(8*x+3*t)+.105*t*sin(x*8-1.9)+.03*t
   return h*(.52+twist-size*cos(phase+t*.47+layer*1.46)*(1-.38*t*t)*(layer?.68:1))
  }
  ctx.globalCompositeOperation='lighter'
  for(let layer=1;layer>=0;layer--){
   ctx.strokeStyle=layer?back:lines
   for(let k=0;k<=86;k++){
    let t=(k-43)/43
    ctx.globalAlpha=(layer?.29:.48)*(.6+.4*cos(t*PI/2))
    ctx.lineWidth=k%11===0?1.15:.62
    ctx.beginPath()
    for(let j=0;j<=820;j++){
     const x=j/820
     ctx.lineTo(w*x,wave(x,t,layer))
    }
    ctx.stroke()
   }
   for(let k=0;k<6500;k++){
    const x=r(),t=2*r()-1,y=wave(x,t,layer)+(r()-.5)*(r()**3*h*.46+10)
    ctx.globalAlpha=r()**2*.85
    dot(w*x,y,.23+.91*r()**2,layer?'#346eff':'#55dfff')
   }
  }
  ctx.globalAlpha=1
  for(const x of [.239,.408,.579,.71,.865]){
   const y=wave(x,-.72,0)
   glow(w*x,y,23,'#229bffaf');dot(w*x,y,2.1,'#c2faff')
  }
  ctx.globalCompositeOperation='source-over'
 }
 const ro=new ResizeObserver(paint);ro.observe(el);return ()=>ro.disconnect()
 },[])
 return <canvas aria-hidden="true" ref={ref}/>
}
