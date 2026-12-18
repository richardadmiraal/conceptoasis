/* Kai-C: ecard "finished product" view. When the page opens with a card link (#e= or #card=),
   show the card alone on a clean full-screen page: an envelope first, tap to open, then the card.
   Buttons: Make one back (closes the view, goes to the ecard maker) and See the ChristmasPage. */
(function(){
if(window.kxEcardView)return;window.kxEcardView=1;
function $(i){return document.getElementById(i)}
function show(){
var card=$('ecard');if(!card)return;
var from=($('efrom')&&$('efrom').value.trim())||'',to=($('eto')&&$('eto').value.trim())||'';
var st=document.createElement('style');
st.textContent='.kxev{position:fixed;inset:0;z-index:2147483000;overflow:auto;background:radial-gradient(ellipse at 50% 0%,#fffaf0 0%,#f6ecd9 60%,#efe0c4 100%);font-family:Raleway,Arial,sans-serif;color:#2b1a12}'+
'.kxev .sn{position:fixed;inset:0;pointer-events:none;background-image:radial-gradient(3px 3px at 10% 10%,#fff 50%,transparent 51%),radial-gradient(2px 2px at 30% 40%,#fff 50%,transparent 51%),radial-gradient(3px 3px at 60% 20%,#fff 50%,transparent 51%),radial-gradient(2px 2px at 80% 60%,#fff 50%,transparent 51%),radial-gradient(3px 3px at 45% 80%,#fff 50%,transparent 51%);background-size:300px 300px;animation:kxsn 14s linear infinite;opacity:.9;filter:drop-shadow(0 0 1px #c9b58f)}'+
'@keyframes kxsn{from{background-position:0 0}to{background-position:60px 600px}}'+
'.kxev .in{max-width:620px;margin:0 auto;padding:34px 18px 40px;text-align:center;position:relative}'+
'.kxev .kk{font:800 12px/1 "League Spartan",Montserrat,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#1f5e3a}'+
'.kxev .env{position:relative;width:min(92vw,520px);height:min(62vw,340px);margin:26px auto 0;cursor:pointer;perspective:900px}'+
'.kxev .eb{position:absolute;inset:0;background:linear-gradient(160deg,#a3122f,#7a0f22);border-radius:10px;box-shadow:0 18px 40px rgba(80,20,20,.35)}'+
'.kxev .ef{position:absolute;left:0;right:0;top:0;height:58%;background:linear-gradient(170deg,#c4253f,#8d1428);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .9s ease;border-radius:10px 10px 0 0;z-index:3}'+
'.kxev .env.op .ef{transform:rotateX(180deg)}'+
'.kxev .ea{position:absolute;left:50%;top:76%;white-space:nowrap;transform:translate(-50%,-50%);z-index:4;color:#fff;font:700 26px/1.2 "Caveat",cursive;text-shadow:0 1px 2px rgba(0,0,0,.3);transition:opacity .4s}'+
'.kxev .env.op .ea{opacity:0}'+
'.kxev .seal{position:absolute;left:50%;top:58%;width:58px;height:58px;margin:-29px;border-radius:50%;background:#c9a24a;box-shadow:0 2px 6px rgba(0,0,0,.35);z-index:5;display:flex;align-items:center;justify-content:center;font-size:26px;transition:opacity .4s}'+
'.kxev .env.op .seal{opacity:0}'+
'.kxev .tap{margin-top:14px;font:700 15px/1.3 Montserrat,sans-serif;color:#7a0f22}'+
'.kxev .cw{display:none;margin:22px auto 0;width:min(92vw,540px)}.kxev .cw .card{width:100%!important;max-width:none!important;margin:0 auto;box-shadow:0 22px 50px rgba(80,20,20,.35);animation:kxup .9s ease both}'+
'@keyframes kxup{from{transform:translateY(60px) scale(.92);opacity:0}to{transform:none;opacity:1}}'+
'.kxev .bt{display:none;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:22px}.kxev .bt a{font:800 14px/1 "League Spartan",Montserrat,sans-serif;letter-spacing:.06em;text-transform:uppercase;padding:13px 18px;border-radius:6px;text-decoration:none}'+
'.kxev .b1{background:#1f5e3a;color:#fff}.kxev .b1:hover{background:#12a150}.kxev .b2{background:#fff;color:#7a0f22;border:2px solid #7a0f22}'+
'.kxev .ft{display:none;margin-top:26px;font-size:12px;color:#7d6a58;line-height:1.6}.kxev .ft a{color:#7a0f22}'+
'.kxev .spn{display:none;margin:30px auto 0;max-width:520px;text-align:left}.kxev.done .spn{display:block}'+'.kxev .spk{font:700 11px/1 Montserrat,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#7d6a58;text-align:center;margin-bottom:12px}'+'.kxev .spk a{color:#7a0f22;text-decoration:none}'+'.kxev .ama{position:relative;margin-top:28px}.kxev .ama .tb{position:absolute;right:0;bottom:100%;background:#d61e6e;color:#fff;font:700 11px/24px Montserrat,Arial,sans-serif;letter-spacing:.08em;padding:0 10px;border-radius:7px 7px 0 0}'+'.kxev .ama .cd{background:#0a1461;color:#fff;border-radius:12px 0 12px 12px;box-shadow:5px 5px 0 #d61e6e;padding:16px 18px}'+'.kxev .ama .k{font:700 11px/1 Montserrat,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f3c64f}'+'.kxev .ama .h{font:800 20px/1.15 "League Spartan",Montserrat,sans-serif;margin:6px 0 4px}'+'.kxev .ama .x{font:500 14px/1.4 Raleway,Arial,sans-serif;color:#dfe4f5}'+'.kxev .ama .lk{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.kxev .ama .lk a{background:#fff;color:#0a1461;font:700 13.5px Montserrat,Arial,sans-serif;padding:9px 14px;border-radius:999px;text-decoration:none}.kxev .ama .lk a.g{background:#12a150;color:#fff}'+'.kxev .ama .sp{font:500 11px/1.5 Raleway,Arial,sans-serif;color:#7d6a58;margin-top:12px;text-align:right}'+'.kxev.done .cw,.kxev.done .ft{display:block}.kxev.done .bt{display:flex}.kxev.done .env,.kxev.done .tap{display:none}';
document.head.appendChild(st);
var v=document.createElement('div');v.className='kxev';v.setAttribute('role','dialog');v.setAttribute('aria-label','Your Christmas ecard');
v.innerHTML='<div class="sn"></div><div class="in"><div class="kk">A Christmas card for you</div>'+
'<div class="env" tabindex="0" aria-label="Open your card"><div class="eb"></div><div class="ef"></div><div class="ea"></div><div class="seal">\u2744</div></div>'+
'<div class="tap">Tap the envelope to open your card</div><div class="cw"></div>'+
'<div class="bt"><a class="b1" href="https://www.admiraal.ca/christmaspage#xecard" target="_blank" rel="noopener">Make one back</a><a class="b2" href="https://www.admiraal.ca/christmaspage" target="_blank" rel="noopener">See the ChristmasPage</a></div>'+
'<div class="spn"><div class="spk">This page brought to you by <a href="https://www.admiraal.ca/" target="_blank" rel="noopener">admiraal.ca</a></div>'+'<div class="ama" data-ama="ecard-sponsor"><div class="tb">AD</div><div class="cd"><div class="k">Admiraal Real Estate</div><div class="h">Thinking of a move in 2027?</div><div class="x">Find out what your home is worth today. Free, no obligation, from a 21-year REALTOR\u00ae.</div>'+'<div class="lk"><a class="g" href="https://www.admiraal.ca/cmareport" target="_blank" rel="noopener">Get my free CMA report</a><a href="https://www.admiraal.ca/" target="_blank" rel="noopener">Search homes</a></div></div>'+'<div class="sp">Ad \u00b7 Richard Admiraal, REALTOR\u00ae \u00b7 Admiraal Real Estate \u00b7 Advantage Property Management - Real Estate Division</div></div></div>'+'<div class="ft">Made on the ChristmasPage at <a href="https://www.admiraal.ca/christmaspage" target="_blank" rel="noopener">admiraal.ca</a>. Richard Admiraal, REALTOR\u00ae, Admiraal Real Estate, Advantage Property Management - Real Estate Division.</div></div>';
v.querySelector('.ea').textContent=(to?'For '+to:'For you')+(from?' \u00b7 from '+from:'');
document.body.appendChild(v);document.documentElement.style.overflow='hidden';var kc=$('kxcov');if(kc)kc.parentNode.removeChild(kc);if(window.kxCardCode&&history.replaceState)history.replaceState(null,'','/card#'+window.kxCardCode);
var env=v.querySelector('.env');
function open(){if(env.classList.contains('op'))return;env.classList.add('op');setTimeout(function(){var c=card.cloneNode(true);c.removeAttribute('id');var w=document.createElement('div');w.className='xq';w.appendChild(c);v.querySelector('.cw').appendChild(w);v.classList.add('done');v.scrollTop=0},950)}
env.onclick=open;env.onkeydown=function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();open()}};
function close(target){document.documentElement.style.overflow='';if(history.replaceState)history.replaceState(null,'','/christmaspage');v.parentNode.removeChild(v);var t=$(target);if(t)setTimeout(function(){t.scrollIntoView({behavior:'smooth'})},60)}
}
function cov(){var k=$('kxcov');if(k)k.parentNode.removeChild(k)}
if(/[#&](e|card)=/.test(location.hash)){if(document.readyState!='loading')setTimeout(show,0);else document.addEventListener('DOMContentLoaded',function(){setTimeout(show,0)});window.addEventListener('load',function(){setTimeout(cov,1500)})}else cov();
})();
