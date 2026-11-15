/**
 * Phone/tablet hero animation that starts while the HTML is still being parsed: a plain <canvas> plus a tiny
 * inline script, so it doesn't wait for the app's JavaScript to boot (measured ~2.5 s on phones).
 * Capped at ~30 fps to halve CPU/battery use. Desktop uses the interactive 3D network (NetworkGate).
 * Skipped with prefers-reduced-motion.
 */
const SCRIPT = `(function(){try{
var c=document.getElementById("hero-net");if(!c)return;
if(matchMedia("(min-width:1024px)").matches||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var x=c.getContext("2d");if(!x)return;var d=Math.min(devicePixelRatio||1,1.5),w=0,h=0,N=46,L=110,S=.25,n=[],r=0,on=true,t=performance.now();
function sz(){w=c.clientWidth;h=c.clientHeight;c.width=Math.round(w*d);c.height=Math.round(h*d);x.setTransform(d,0,0,d,0,0)}
sz();for(var i=0;i<N;i++){var a=i*2.39996;n.push({x:Math.random()*w,y:Math.random()*h,vx:Math.cos(a)*S,vy:Math.sin(a)*S})}
function f(now){if(now-t<32){if(on)r=requestAnimationFrame(f);return}var dt=Math.min((now-t)/16.7,4);t=now;x.clearRect(0,0,w,h);
for(var i=0;i<N;i++){var p=n[i];p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<0||p.x>w)p.vx=-p.vx;if(p.y<0||p.y>h)p.vy=-p.vy}
x.lineWidth=1;for(i=0;i<N;i++)for(var j=i+1;j<N;j++){var A=n[i],B=n[j],D=Math.hypot(A.x-B.x,A.y-B.y);if(D<L){x.strokeStyle="rgba(94,234,212,"+((1-D/L)*.35)+")";x.beginPath();x.moveTo(A.x,A.y);x.lineTo(B.x,B.y);x.stroke()}}
x.fillStyle="rgba(94,234,212,.85)";for(i=0;i<N;i++){x.beginPath();x.arc(n[i].x,n[i].y,2,0,6.2832);x.fill()}
if(on)r=requestAnimationFrame(f)}
function go(){if(on&&r)return;on=true;t=performance.now();r=requestAnimationFrame(f)}
function st(){on=false;cancelAnimationFrame(r);r=0}
if("IntersectionObserver"in window)new IntersectionObserver(function(e){e[0]&&e[0].isIntersecting&&!document.hidden?go():st()}).observe(c);
document.addEventListener("visibilitychange",function(){document.hidden?st():go()});
addEventListener("resize",sz);r=requestAnimationFrame(f)}catch(e){}})();`;

export function NetworkInline() {
  return (
    <>
      <canvas id="hero-net" className="net-fade absolute inset-0 size-full lg:hidden" aria-hidden="true" suppressHydrationWarning />
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  );
}
