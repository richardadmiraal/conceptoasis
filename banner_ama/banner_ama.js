/* Banner_ama: co|co's banner ad, a folder with a reco inside (U + 3).
   The folder (drop zone) opens the sponsor's reco on recomemo when c.reco is set; otherwise the advertised page.
   Use:  <div data-banner-ama="file-xo" data-size="leader|box|strip" data-site="admiraal|recomemo"></div>
         <script src="https://conceptoasis.com/banner_ama/banner_ama.js" defer></script>
   Every banner says it's an ad and who the sponsor is. Max 12 recos in a folder; banners use U + 3. */
(function(){
  var C={
    'admiraal':{sponsor:'Admiraal Real Estate',mark:'admiraal.ca',theme:'adm',pic:'https://conceptoasis.com/banner_ama/admiraal/aa-reco.png',bg:'https://conceptoasis.com/banner_ama/admiraal/aa-bg.png',love:'for when you just want to search real estate in Chilliwack and District, Fraser Valley, GVR',campaign:'admiraal-reco',dz:'my reco',
      disc:'Richard Admiraal, REALTOR\u00ae \u00b7 Admiraal Real Estate \u00b7 Advantage Property Management - Real Estate Division',
      lines:['Trading real estate property assets in the current real estate market in Chilliwack.','Follow new listings here.'],
      reco:'https://www.admiraal.ca/',
      u:{l:'admiraal.ca',h:'https://www.admiraal.ca/'},
      three:[{l:'CMA Report',h:'https://www.admiraal.ca/cmareport'},{l:'mortgage calculator',h:'https://www.admiraal.ca/mortgagecalculator'},{l:'price drops',h:'https://www.admiraal.ca/chilliwack-price-drops'}],
      cta:'Follow new listings \u2192',href:'https://www.admiraal.ca/chilliwack'},
    'file-xo':{sponsor:'File XO',mark:'file-xo',love:'we love deal sheets!',
      lines:['Drop your deal. CLaiRE sorts it.','Deal sheets, done before you’re home.','One fair deal for your brokerage.','Every member gets a recomemo profile.'],
      u:{l:'file-xo.com',h:'https://file-xo.com/'},
      three:[{l:'file',h:'https://file-xo.com/'},{l:'drop zone',h:'https://file-xo.com/'},{l:'CLaiRE',h:'https://file-xo.com/'}],
      cta:'Drop your deal →',href:'https://file-xo.com/',logo:'<svg class="lg" viewBox="0 0 48 48" aria-hidden="true"><path d="M10 4h18l10 10v18H30v-6H18v12h-8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="currentColor"/><path d="M28 4v10h10" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M14 18h14M14 23h9" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M22 36h18m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',box:'<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"><g class="f"><path d="M44 30V14h16l5 5h17v40"/><path d="M34 44V28h16l5 5h17v40" fill="#fff"/><path d="M24 58V42h16l5 5h17v36" fill="#fff"/></g><path d="M14 60h92l-6 46a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4z" fill="#fff"/><path d="M14 60l10-14M106 60 96 46"/><path d="M46 60v6h28v-6"/></svg>'}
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
  /* Admiraal Real Estate brand: navy, fuchsia hard shadow, green go button, Montserrat + Raleway */
  '.bama.adm{--n:#0a1461;--i:#161e4a;font-family:Raleway,"Open Sans",sans-serif}.bama.adm .tab{background:#0a1461;font:700 11px/1.4 Montserrat,sans-serif;letter-spacing:.06em}'+
  '.bama.adm .fold{border-color:#0a1461;box-shadow:6px 5px 0 #d61e6e;background:linear-gradient(135deg,#fff 55%,#eef1ff)}'+
  '.bama.adm .mk img{display:block;height:26px;width:auto;max-width:100%}.bama.adm .love{color:#5b6b85;font:600 11px/1.35 Raleway,sans-serif;max-width:300px}'+
  '.bama.adm .hl{font:800 17px/1.2 Montserrat,sans-serif;color:#0a1461}.bama.adm.box .hl{font-size:17px}'+
  '.bama.adm .u3 a{border-color:#0a1461;color:#0a1461;font-family:Montserrat,sans-serif}.bama.adm .u3 a b{background:#0a1461}.bama.adm .u3 a:nth-child(2),.bama.adm .u3 a:nth-child(3),.bama.adm .u3 a:nth-child(4){background:#fff}.bama.adm .u3 a:first-child{background:#fde7f2;border-color:#d61e6e}.bama.adm .u3 a:first-child b{background:#d61e6e}'+
  '.bama.adm .go{background:#12a150;font-family:Montserrat,sans-serif}.bama.adm .go:hover{background:#0e8a44}'+
  '.bama.adm .dz{color:#0a1461;background:radial-gradient(circle at 30% 25%,#fff,#e8ecff)}.bama.adm .disc{font-family:Raleway,sans-serif}'+
  '.bama.adm.box .fold{gap:6px;padding:10px 14px}.bama.adm.box .mk img{height:22px}.bama.adm.box .love{font-size:10px;line-height:1.3}.bama.adm.box .dz{width:80px}.bama.adm.box .fold{grid-template-columns:1fr 80px!important}'+
  '.bama.adm.box .hl{font-size:14.5px;line-height:1.2}.bama.adm .u3{gap:4px;margin-top:5px}.bama.adm .u3 a{font-size:11px;padding:3px 8px 3px 3px}.bama.adm.box .go{padding:8px 14px;font-size:13px;text-align:center}'+
  '.bama.adm.leader .fold{gap:12px;padding:8px 14px}.bama.adm.leader .mk img{height:22px}.bama.adm.leader .love{font-size:10px;line-height:1.25;max-width:170px}.bama.adm.leader .u3{display:none}.bama.adm.leader .hl{font-size:15px;line-height:1.2}.bama.adm.leader .dz{width:64px}'+
  '.bama.adm .fold{background-repeat:no-repeat;background-position:right -30px bottom -20px,0 0;background-size:78% auto,auto}'+
  '.bama.adm{text-align:left}.bama.adm .mk{display:none}.bama.adm .love{margin-top:0;font-size:11.5px}'+
  '.bama .dz .pic{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}.bama.adm .dz{padding:0;background:none;box-shadow:0 3px 10px rgba(10,20,97,.25);border:3px solid #fff;overflow:hidden}.bama.adm .dz span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}'+
  '.bama.adm.leader .fold{background-position:right 150px center,0 0;background-size:auto 150%,auto}'+
  /* recomemo: black folder, mint and pink, dotted like the pills */
  '.bama.rcm{--n:#0b0b0d}.bama.rcm .fold{border-width:3px;box-shadow:6px 5px 0 #0b0b0d}.bama.rcm .tab{background:#0b0b0d;color:#66ffd1}'+
  '.bama.rcm .go{background:#66ffd1;color:#0b0b0d;border:2.5px solid #0b0b0d}.bama.rcm .go:hover{background:#2ee6b8}'+
  '.bama .mk{display:flex;align-items:center;gap:6px}.bama .mk .lg{width:1.15em;height:1.15em;flex:none;color:var(--i)}'+
  '.bama .dz{position:relative;display:grid;place-items:center;align-content:center;aspect-ratio:1;border-radius:50%;color:var(--i);text-decoration:none;background:radial-gradient(circle,#9a9a9a 1.3px,transparent 1.6px) 0 0/8px 8px,#fff;box-shadow:6px 7px 14px rgba(0,0,0,.22)}'+
  '.bama .dz:before{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.75) 0,rgba(255,255,255,0) 58%,rgba(255,255,255,.9) 100%)}'+
  '.bama .dz svg,.bama .dz span{position:relative}.bama .dz svg{width:52%;height:auto}.bama .dz span{font:800 10px/1 "Open Sans",sans-serif;letter-spacing:-.02em;margin-top:2px}'+
  '.bama .dz .f{animation:bdrop 3.2s ease-in-out infinite}@keyframes bdrop{0%,55%,100%{transform:translateY(0)}70%{transform:translateY(7px)}}'+
  '.bama.leader .fold{grid-template-columns:auto auto 1fr auto!important}.bama.leader .dz{width:74px}'+
  '.bama.box .fold{grid-template-columns:1fr 104px!important;grid-template-areas:"brand dz" "mid mid" "go go"}.bama.box .dz{grid-area:dz;width:104px}.bama.box .brand{grid-area:brand}.bama.box .mid{grid-area:mid}.bama.box .go{grid-area:go;text-align:center}'+
  '.bama.strip .fold{grid-template-columns:64px 1fr auto!important}.bama.strip .dz{width:64px;grid-row:1/3}.bama.strip .dz span{display:none}.bama.strip .brand,.bama.strip .mid{grid-column:2!important}.bama.strip .go{grid-column:3!important}'+
  '@media(max-width:760px){.bama.leader .fold{grid-template-columns:64px 1fr auto!important}.bama.leader .dz{width:64px;grid-row:1/3}.bama.leader .dz span{display:none}.bama.leader .brand,.bama.leader .mid{grid-column:2!important}.bama.leader .go{grid-column:3!important}}'+
  '.bama .mk span{white-space:nowrap}'+
  '.bama.leader .fold{gap:12px;padding:8px 12px}.bama.leader .mk{font-size:23px}.bama.leader .hl{font-size:16px}.bama.leader .u3{flex-wrap:nowrap;gap:4px}.bama.leader .u3 a{font-size:10.5px;padding:3px 7px 3px 3px;border-width:1.5px}.bama.leader .u3 a b{width:15px;height:15px;font-size:9px}.bama.leader .go{padding:9px 13px;font-size:13px}'+
  '.bama.strip .mk,.bama.strip .mk{font-size:17px}.bama.strip .hl{font-size:13px;margin-top:3px}.bama.strip .go{padding:7px 10px;font-size:12px}.bama.strip .fold{gap:8px;padding:8px 10px}'+
  '@media(max-width:760px){.bama.leader .mk{font-size:17px}.bama.leader .hl{font-size:13px;margin-top:3px}.bama.leader .go{padding:7px 10px;font-size:12px}.bama.leader .fold{gap:8px;padding:8px 10px}}'+
  '.bama.leader .fold{padding:5px 12px;height:90px;min-height:0}.bama.leader .hl{font-size:15px}.bama.leader .u3{margin-top:4px}.bama.leader .dz{width:70px}'+
  '.bama.box .fold{height:250px;min-height:0;padding:12px 14px;gap:6px}.bama.box .dz{width:84px}.bama.box .fold{grid-template-columns:1fr 84px!important}.bama.box .hl{font-size:18px}.bama.box .u3{gap:4px;margin-top:5px}.bama.box .u3 a{font-size:10.5px;padding:3px 7px 3px 3px;border-width:1.5px}.bama.box .u3 a b{width:15px;height:15px;font-size:9px}.bama.box .go{padding:8px 14px}'+
  '.bama.strip .fold{height:100px;min-height:0}'+
  '@media(max-width:760px){.bama.leader .fold{height:100px}}'+
  '@media(prefers-reduced-motion:reduce){.bama .dz .f{animation:none}}'+
  '@media(prefers-reduced-motion:reduce){.bama .hl{transition:none}}';
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function tag(h,site,camp){ var u=new URL(h); u.searchParams.set('utm_source','banner_ama'); u.searchParams.set('utm_medium',site); u.searchParams.set('utm_campaign',camp||'file-xo-launch'); return u.href; }
  function draw(el){ var c=C[el.getAttribute('data-banner-ama')]; if(!c) return; var size=el.getAttribute('data-size')||'leader', site=el.getAttribute('data-site')||'admiraal', camp=c.campaign;
    var mk=esc(c.mark).replace('-xo','-<i>xo</i>');
    el.className='bama '+size+(site==='recomemo'?' rcm':'')+(c.theme?' '+c.theme:''); el.setAttribute('role','complementary'); el.setAttribute('aria-label','Advertisement: '+c.sponsor);
    el.innerHTML='<span class="tab">Ad · Sponsor: '+esc(c.sponsor)+'</span><div class="fold"'+(c.bg?' style="background-image:url('+c.bg+'),linear-gradient(135deg,#fff 55%,#eef1ff)"':'')+'>'+
      '<a class="dz" href="'+tag(c.reco||c.href,site,camp)+'" rel="sponsored noopener" target="_blank" aria-label="'+esc(c.dz||'drop zone')+'">'+(c.pic?'<img class="pic" src="'+c.pic+'" alt="">':(c.box||''))+'<span>'+esc(c.dz||'drop zone')+'</span></a>'+'<div class="brand"><div class="mk">'+(c.img?'<img src="'+c.img+'" alt="'+esc(c.sponsor)+'">':(c.logo||'')+'<span>'+mk+'</span>')+'</div><div class="love">'+esc(c.love)+'</div></div>'+
      '<div class="mid"><div class="hl" aria-live="off">'+esc(c.lines[0])+'</div><div class="u3"><a href="'+tag(c.u.h,site,camp)+'" rel="sponsored noopener" target="_blank"><b>U</b>'+esc(c.u.l)+'</a>'+
        c.three.map(function(x,i){ return '<a href="'+tag(x.h,site,camp)+'" rel="sponsored noopener" target="_blank"><b>'+(i+1)+'</b>'+esc(x.l)+'</a>'; }).join('')+'</div></div>'+
      '<a class="go" href="'+tag(c.href,site,camp)+'" rel="sponsored noopener" target="_blank">'+esc(c.cta)+'</a></div>'+
      '<div class="disc">'+(c.disc?esc(c.disc)+' · ':'')+'Banner_ama · co|co</div>';
    var hl=el.querySelector('.hl'), i=0, still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!still) setInterval(function(){ hl.style.opacity=0; setTimeout(function(){ i=(i+1)%c.lines.length; hl.textContent=c.lines[i]; hl.style.opacity=1; },500); },4500); }
  function go(){ if(!document.getElementById('bama-css')){ var s=document.createElement('style'); s.id='bama-css'; s.textContent=CSS; document.head.appendChild(s); if(!document.getElementById('bama-fonts')){ var f=document.createElement('link'); f.id='bama-fonts'; f.rel='stylesheet'; f.href='https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Raleway:wght@500;600&display=swap'; document.head.appendChild(f); } }
    [].forEach.call(document.querySelectorAll('[data-banner-ama]'),draw); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();
