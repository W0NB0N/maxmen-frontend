import { DrawnMark, type DrawnMarkClasses } from "./DrawnMark";
import styles from "./Intro.module.css";

// The preloader. Once per visit (per tab session), at most 2.4 s, and it measures real loading:
// fonts, the hero photograph and the window load event. A hairline draws the maxmen mark (a
// compositor-only wipe, see DrawnMark), Lume fills it, the counter climbs with the real progress,
// then the screen clears like morning fog into the hero (which plays its own entrance on
// html.release).
//
// No JS bundle is needed: the head script sets html.intro before first paint (skipped under reduced
// motion and on repeat views), and the inline script below drives the counter and the release.
// Safety nets: any key, tap, click or wheel releases at once; a hard cap releases at 2.4 s.
const loaderScript = `(function(){var d=document.documentElement;if(!d.classList.contains('intro'))return;
var n=document.getElementById('intro-count'),t0=performance.now(),MIN=1350,MAX=2400,shown=0,done=false,parts={f:0,i:0,w:0};
function prog(){return (parts.f+parts.i+parts.w)/3}
function release(){if(done)return;done=true;if(n)n.textContent='100';d.classList.add('release');try{sessionStorage.setItem('mm-intro','1')}catch(e){}setTimeout(function(){d.classList.remove('intro')},1100)}
function step(now){if(done)return;var el=now-t0,target=Math.min(prog(),el/MIN)*100;if(el>MAX)target=100;shown+=(target-shown)*0.12;if(target-shown<0.6)shown=target;if(n)n.textContent=String(Math.round(shown)).padStart(2,'0');if(shown>=99.5&&el>=MIN){release();return}requestAnimationFrame(step)}
requestAnimationFrame(step);
if(document.fonts&&document.fonts.ready){document.fonts.ready.then(function(){parts.f=1})}else parts.f=1;
function img(){var i=document.getElementById('hero-img');if(!i){parts.i=1;return}if(i.complete&&i.naturalWidth){parts.i=1;return}i.addEventListener('load',function(){parts.i=1});i.addEventListener('error',function(){parts.i=1})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',img);else img();
if(document.readyState==='complete')parts.w=1;else addEventListener('load',function(){parts.w=1});
['keydown','pointerdown','wheel','touchstart'].forEach(function(e){addEventListener(e,release,{once:true,passive:true})});
setTimeout(release,MAX+200)})();`;

export function Intro() {
  return (
    <div id="intro" className={styles.intro} aria-hidden="true">
      <div className={styles.fog} />
      <DrawnMark c={styles as unknown as DrawnMarkClasses} viewBox="-6 -6 184 160" />
      <p className={styles.note}>Handled privately</p>
      <p className={styles.count}><span id="intro-count" suppressHydrationWarning>00</span></p>
      <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
    </div>
  );
}

/** Program-page intro (/sexual-health, /weight-loss), defined here so it can start before first
 *  paint on a hard load. The hero photo opens full screen, the maxmen mark draws over it, then the
 *  real hero frame contracts into its rounded panel (a FLIP: measured, scaled up to cover the
 *  screen, released to its place) and the hero's line, fog and shade come in. Same timings as the
 *  sexual-page prototype, counted from the first painted frame (pi-go), so a busy main thread right
 *  after a route change can't eat the mark. Stages on <html>: pi-intro → pi-go (mark draws) →
 *  pi-lift (mark leaves) → pi-contract → pi-done (hero content) → cleared. Any key, tap, click or wheel skips to the end.
 *  On client navigation ProgramIntro (components/intro/ProgramIntro) calls window.__mmPI().
 *  When it clears it fires mm:surface, so the nav and booking bar re-read what is under them (while
 *  the photo is full screen they see a dark surface and would otherwise keep their dark style). */
const programIntro = `w.__mmPI=function(){var d=document.documentElement;if(w.__mmPIStop)w.__mmPIStop();
var f=document.querySelector('[data-hero-frame]');
if(matchMedia('(prefers-reduced-motion: reduce)').matches||location.hash||!f||!document.getElementById('pi-intro')){d.classList.remove('pi-intro');return}
var t=[],done=false,C=['pi-intro','pi-ready','pi-go','pi-lift','pi-contract','pi-done'],E=['keydown','pointerdown','wheel','touchstart'];
function measure(){d.classList.add('pi-measure');var r=f.getBoundingClientRect();d.classList.remove('pi-measure');var W=innerWidth,H=innerHeight;
if(!r.width||!r.height)return;var k=Math.max(W/r.width,H/r.height),dx=W/2-(r.left+r.width/2),dy=H/2-(r.top+r.height/2);
d.style.setProperty('--pi-from','translate('+dx+'px,'+dy+'px) scale('+k+')')}
function off(){E.forEach(function(e){removeEventListener(e,end)})}
function clear(){t.forEach(clearTimeout);t=[];off();C.forEach(function(c){d.classList.remove(c)});d.style.removeProperty('--pi-from');try{dispatchEvent(new Event('mm:surface'))}catch(e){}}
function end(){if(done)return;done=true;t.forEach(clearTimeout);off();d.classList.add('pi-contract','pi-done');t=[setTimeout(clear,1100)]}
w.__mmPIStop=function(){done=true;clear();w.__mmPIStop=null};
try{scrollTo(0,0)}catch(e){}
d.classList.add('pi-intro');measure();d.classList.add('pi-ready');
requestAnimationFrame(function(){requestAnimationFrame(function(){if(done)return;measure();d.classList.add('pi-go');
t.push(setTimeout(function(){measure();d.classList.add('pi-lift')},1650));
t.push(setTimeout(function(){d.classList.add('pi-contract')},1750));
t.push(setTimeout(function(){d.classList.add('pi-done')},2650));
t.push(setTimeout(function(){done=true;clear()},2900))})});
E.forEach(function(e){addEventListener(e,end,{once:true,passive:true})})};`;

/** Inline head script: runs before first paint. Keep it tiny and dependency-free.
 *  html.motion  → motion allowed (not reduced): entrance and reveal states apply.
 *  html.intro   → the preloader is showing; html.release → it is clearing.
 *  html.pi-*    → the program-page intro (it replaces the preloader on those pages). */
export const introScript = `(function(){var d=document.documentElement,w=window;${programIntro}try{d.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion');
var path=location.pathname.replace(/\\/$/,''),prog=(path==='/sexual-health'||path==='/weight-loss')&&!location.hash;
if(prog){d.classList.add('pi-intro');w.__mmPIBoot=true;(function boot(){if(document.querySelector('[data-hero-frame]')&&document.getElementById('pi-intro'))w.__mmPI();else if(document.readyState!=='complete')requestAnimationFrame(boot);else{d.classList.remove('pi-intro');w.__mmPIBoot=false}})();return}
var seen=false;try{seen=sessionStorage.getItem('mm-intro')==='1'}catch(e){}if(!seen)d.classList.add('intro');setTimeout(function(){if(d.classList.contains('intro')&&!d.classList.contains('release')){d.classList.add('release');setTimeout(function(){d.classList.remove('intro')},1100)}},3000)}catch(e){d.classList.remove('intro');d.classList.remove('pi-intro')}})();`;
