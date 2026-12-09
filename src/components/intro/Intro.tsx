import { MARK_PATH } from "@/components/brand/paths";
import styles from "./Intro.module.css";

// The preloader. Once per visit (per tab session), at most 2.4 s, and it measures real loading:
// fonts, the hero photograph and the window load event. A hairline draws the maxmen mark, Lume
// fills it, the counter climbs with the real progress, then the screen clears like morning fog
// into the hero (which plays its own entrance on html.release).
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
      <svg viewBox="-6 -6 184 160" className={styles.mark} focusable="false">
        <path d={MARK_PATH} pathLength={1} />
      </svg>
      <p className={styles.note}>Handled privately</p>
      <p className={styles.count}><span id="intro-count" suppressHydrationWarning>00</span></p>
      <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
    </div>
  );
}

/** Inline head script: runs before first paint. Keep it tiny and dependency-free.
 *  html.motion  → motion allowed (not reduced): entrance and reveal states apply.
 *  html.intro   → the preloader is showing; html.release → it is clearing. */
export const introScript = `(function(){var d=document.documentElement;try{d.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion');var seen=false;try{seen=sessionStorage.getItem('mm-intro')==='1'}catch(e){}if(!seen)d.classList.add('intro');setTimeout(function(){if(d.classList.contains('intro')&&!d.classList.contains('release')){d.classList.add('release');setTimeout(function(){d.classList.remove('intro')},1100)}},3000)}catch(e){d.classList.remove('intro')}})();`;
