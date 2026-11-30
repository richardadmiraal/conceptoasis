/* Banner_ama: co|co's banner ad, a folder with a reco inside (U + 3).
   Use:  <div data-banner-ama="file-xo" data-size="leader|box|strip" data-site="admiraal|recomemo"></div>
         <script src="https://conceptoasis.com/banner_ama/banner_ama.js" defer></script>
   Every banner says it's an ad and who the sponsor is. Max 12 recos in a folder; banners use U + 3. */
(function(){
  var C={
    'file-xo':{sponsor:'File XO',mark:'file-xo',love:'we love deal sheets!',
      lines:['Drop your deal. CLaiRE sorts it.','Deal sheets, done before you’re home.','One fair deal for your brokerage.','Every member gets a recomemo profile.'],
      u:{l:'file-xo.com',h:'https://file-xo.com/'},
      three:[{l:'drop zone',h:'https://file-xo.com/'},{l:'CLaiRE',h:'https://file-xo.com/'},{l:'recomemo',h:'https://profile.recomemo.com/'}],
      cta:'Drop your deal →',href:'https://file-xo.com/'}
  };
  var CSS='.bama{--n:#0d2a5c;--i:#0b0b0d;font:14px/1.3 "Open Sans",system-ui,sans-serif;color:var(--i);position:relative;box-sizing:border-box;max-width:100%;margin:30px auto 8px}'+
  '.bama *{box-sizing:border-box}'+
  '.bama .tab{position:absolute;left:-2px;top:-24px;height:24px;padding:4px 12px 0;border-radius:8px 8px 0 0;background:var(--n);color:#fff;font:700 11px/1.4 ui-monospace,Menlo,monospace;letter-spacing:.08em;white-space:nowrap}'+
  '.bama .fold{display:grid;align-items:center;background:#fff;border:2.5px solid var(--n);border-radius:0 12px 12px 12px;overflow:hidden;text-decoration:none;color:inherit}'+
  '.bama .mk{font:800 26px/1 "Open Sans",sans-serif;letter-spacing:-.04em;color:var(--i)}.bama .mk i{font-style:normal;color:#13b6c6}'+
  '.bama .love{font-size:11px;color:#e8288a;font-weight:700;margin-top:3px}'+
  '.bama .hl{font:800 18px/1.15 "Open Sans",sans-serif;letter-spacing:-.01em;transition:opacity .5s}'+
  '.bama .u3{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}'+
  '.bama .u3 a{display:inline-flex;align-items:center;gap:5px;font:600 11.5px/1 "Open Sans",sans-serif;color:var(--i);text-decoration:none;border:2px solid var(--i);border-radius:999px;padding:4px 9px 4px 4px;background:#fff}'+
  '.bama .u3 a b{display:grid;place-items:center;width:17px;height:17px;border-radius:50%;font:700 10px ui-monospace,monospace;color:#fff;background:var(--i)}'+
  '.bama .u3 a:nth-child(2){background:#e3f8fa}.bama .u3 a:nth-child(3){background:#fde7f2}.bama .u3 a:nth-child(4){background:#e6fbf3}'+
  '.bama .go{display:inline-block;white-space:nowrap;font:700 14px "Open Sans",sans-serif;color:#fff;background:var(--i);border-radius:999px;padding:10px 16px;text-decoration:none}'+
  '.bama .go:hover{background:#13b6c6}'+
  '.bama .disc{font:10.5px ui-monospace,monospace;color:#667;margin-top:4px;text-align:right}'+
  /* sizes */
  '.bama.leader{width:728px}.bama.leader .fold{grid-template-columns:auto 1fr auto;gap:18px;min-height:90px;padding:10px 16px}'+
  '.bama.box{width:300px}.bama.box .fold{grid-template-columns:1fr;gap:10px;min-height:250px;padding:16px;align-content:space-between}.bama.box .hl{font-size:21px}'+
  '.bama.strip{width:320px}.bama.strip .fold{grid-template-columns:1fr auto;gap:10px;min-height:100px;padding:10px 12px}.bama.strip .mk{font-size:20px}.bama.strip .hl{font-size:14px}.bama.strip .u3,.bama.strip .love{display:none}.bama.strip .go{padding:8px 12px;font-size:13px}.bama.strip .brand,.bama.strip .mid{grid-column:1}.bama.strip .go{grid-column:2;grid-row:1/3}'+
  '@media(max-width:760px){.bama.leader{width:320px}.bama.leader .fold{grid-template-columns:1fr auto;min-height:100px;padding:10px 12px}.bama.leader .u3,.bama.leader .love{display:none}.bama.leader .mk{font-size:20px}.bama.leader .hl{font-size:14px}.bama.leader .brand,.bama.leader .mid{grid-column:1}.bama.leader .go{grid-column:2;grid-row:1/3;padding:8px 12px;font-size:13px}}'+
  /* recomemo: black folder, mint and pink, dotted like the pills */
  '.bama.rcm{--n:#0b0b0d}.bama.rcm .fold{border-width:3px;box-shadow:6px 5px 0 #0b0b0d}.bama.rcm .tab{background:#0b0b0d;color:#66ffd1}'+
  '.bama.rcm .go{background:#66ffd1;color:#0b0b0d;border:2.5px solid #0b0b0d}.bama.rcm .go:hover{background:#2ee6b8}'+
  '@media(prefers-reduced-motion:reduce){.bama .hl{transition:none}}';
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function tag(h,site){ var u=new URL(h); u.searchParams.set('utm_source','banner_ama'); u.searchParams.set('utm_medium',site); u.searchParams.set('utm_campaign','file-xo-launch'); return u.href; }
  function draw(el){ var c=C[el.getAttribute('data-banner-ama')]; if(!c) return; var size=el.getAttribute('data-size')||'leader', site=el.getAttribute('data-site')||'admiraal';
    var mk=esc(c.mark).replace('-xo','-<i>xo</i>');
    el.className='bama '+size+(site==='recomemo'?' rcm':''); el.setAttribute('role','complementary'); el.setAttribute('aria-label','Advertisement: '+c.sponsor);
    el.innerHTML='<span class="tab">Ad · Sponsor: '+esc(c.sponsor)+'</span><div class="fold">'+
      '<div class="brand"><div class="mk">'+mk+'</div><div class="love">'+esc(c.love)+'</div></div>'+
      '<div class="mid"><div class="hl" aria-live="off">'+esc(c.lines[0])+'</div><div class="u3"><a href="'+tag(c.u.h,site)+'" rel="sponsored noopener" target="_blank"><b>U</b>'+esc(c.u.l)+'</a>'+
        c.three.map(function(x,i){ return '<a href="'+tag(x.h,site)+'" rel="sponsored noopener" target="_blank"><b>'+(i+1)+'</b>'+esc(x.l)+'</a>'; }).join('')+'</div></div>'+
      '<a class="go" href="'+tag(c.href,site)+'" rel="sponsored noopener" target="_blank">'+esc(c.cta)+'</a></div>'+
      '<div class="disc">Banner_ama · co|co</div>';
    var hl=el.querySelector('.hl'), i=0, still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!still) setInterval(function(){ hl.style.opacity=0; setTimeout(function(){ i=(i+1)%c.lines.length; hl.textContent=c.lines[i]; hl.style.opacity=1; },500); },4500); }
  function go(){ if(!document.getElementById('bama-css')){ var s=document.createElement('style'); s.id='bama-css'; s.textContent=CSS; document.head.appendChild(s); }
    [].forEach.call(document.querySelectorAll('[data-banner-ama]'),draw); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();
