/* kxSRmsg: plain-language messages for talk-to-text errors (Kai-C, Dec 30, 2026) */window.kxSRmsg=function(c){if(c==='aborted')return '';if(c==='not-allowed'||c==='service-not-allowed')return 'I can\u2019t use your microphone yet. Allow the microphone for admiraal.ca (tap the lock or \u201caA\u201d beside the web address, or check your phone\u2019s settings for your browser), then tap the mic again. You can also type.';if(c==='no-speech')return 'I didn\u2019t hear anything. Tap the mic and try again, or type instead.';if(c==='audio-capture')return 'I couldn\u2019t find a microphone on this device. You can type instead.';if(c==='network')return 'Talk to text needs a connection to the speech service. Please try again in a moment, or type instead.';return 'Talk to text didn\u2019t start this time. Please try again, or type instead.'};window.kxSRiOS=/Android|iP(hone|ad|od)/.test(navigator.userAgent);/* phones: one phrase at a time (Android Chrome and iOS Safari stop or repeat words in continuous mode) */
/*
 * Kai-C assist for admiraal.ca (loaded once per page by kaic.js).
 * Ask Kai-C in the header: talk or type, Help me search | Message Richard, and
 * "I can help you fill out this form" on any page with a form. Pages that already
 * carry their own copy (the new hubs) are left alone.
 * Changes go live only after Richard says "merge". Dec 10, 2026.
 */
/* Kai-C: talk to text -> live MLS search (Dec 10, 2026).
 * "Langley townhomes", "condos in Abbotsford East under 500", "3 bedroom house Sardis".
 * Reads area, home type, price and bedrooms, asks up to two short questions
 * (price range, then bedrooms), then goes to /quick-mls-search-results.
 * Area names come from the site's own MLS search (cached on the device for a week). */
(function(){if(window.kxMls)return;
var HOME=location.origin+'/';
var TYPES=[[/\b(condos?|apartments?|apt|suites? in a building)\b/,'apartmentcondo','condos'],[/\b(town ?homes?|town ?houses?|row ?homes?|rowhouses?)\b/,'townhouse','townhomes'],
 [/\bhalf[- ]duplex(es)?\b/,'half-duplex','half duplexes'],[/\bduplex(es)?\b/,'duplex','duplexes'],[/\b(manufactured|mobile)( homes?)?\b/,'manufactured-home','manufactured homes'],
 [/\b(lots?|land|bare land|building lots?)\b/,'land','land and lots'],[/\b(cabins?|recreational|rec propert(y|ies))\b/,'recreational','recreational properties'],
 [/\b(houses?|detached|single[- ]family|ranchers?|bungalows?|acreages?)\b/,'single-family-residence','houses']];
var GEN=/\b(homes?|listings?|for sale|propert(y|ies)|real estate|places?)\b/;
var ASK={burnaby:[['Burnaby North','*burnaby-north'],['Burnaby South','*burnaby-south'],['Burnaby East','*burnaby-east']],
 vancouver:[['Vancouver West','*vancouver-west'],['Vancouver East','*vancouver-east'],['North Vancouver','*north-vancouver'],['West Vancouver','*west-vancouver']],
 delta:[['North Delta','*n-delta'],['Ladner','*ladner'],['Tsawwassen','*tsawwassen']]};
var ALIAS=[[/\b(east abbotsford|abbotsford east|east abby|abby east)\b/,'abbotsford-east','Abbotsford East'],[/\babby\b/,'*abbotsford','Abbotsford'],[/\bchwk\b/,'*chilliwack','Chilliwack'],
 [/\bcultus( lake)?\b/,'*cultus-lake-area','Cultus Lake'],[/\bharrison( hot springs| lake)?\b/,'*harrison-lake','Harrison'],[/\b(hope bc|in hope|hope area)\b/,'*hope-area','Hope'],
 [/\bfort langley\b/,'fort-langley','Fort Langley'],[/\bwhite rock\b/,'white-rock','White Rock'],[/\bsouth surrey\b/,'*south-surrey-white-rock','South Surrey and White Rock'],[/\bnorth surrey\b/,'*north-surrey','North Surrey'],
 [/\bnorth van(couver)?\b/,'*north-vancouver','North Vancouver'],[/\bwest van(couver)?\b/,'*west-vancouver','West Vancouver'],[/\bnorth delta\b/,'*n-delta','North Delta'],[/\bnew west(minster)?\b/,'*new-westminster','New Westminster'],
 [/\bpoco|port coquitlam\b/,'*port-coquitlam','Port Coquitlam'],[/\bport moody\b/,'*port-moody','Port Moody'],[/\bmaple ridge\b/,'*maple-ridge','Maple Ridge'],[/\bpitt meadows\b/,'*pitt-meadows','Pitt Meadows']];
function norm(s){return (' '+s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9$.,+\- ]/g,' ').replace(/\s+/g,' ')+' ')}
var AREAS=null;
function loadAreas(cb){try{var c=JSON.parse(localStorage.getItem('kxMlsAreas')||'null');if(c&&c.t>Date.now()-6048e5&&c.a&&c.a.length>100){AREAS=c.a;return cb()}}catch(e){}
 fetch(HOME+'quick-mls-search-results',{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(h){var d=new DOMParser().parseFromString(h,'text/html'),seen={},a=[];
  [].forEach.call(d.querySelectorAll('select[name=a] option'),function(o){var v=o.value;if(!v||v==='*-1'||seen[v])return;seen[v]=1;a.push([v,o.textContent.trim().replace(/^All /,'').replace(/&/g,'and')])});
  if(a.length>100){AREAS=a;try{localStorage.setItem('kxMlsAreas',JSON.stringify({t:Date.now(),a:a}))}catch(e){}}cb()}).catch(function(){cb()})}
function money(n){return n>=1e6?'$'+(Math.round(n/1e5)/10)+'M':'$'+Math.round(n/1e3)+'K'}
function num(s){s=s.replace(/[$,\s]/g,'');var m=s.match(/^([\d.]+)(k|m|million|thousand)?$/);if(!m)return null;var v=parseFloat(m[1]),u=m[2]||'';if(/^m/.test(u))v*=1e6;else if(/^(k|t)/.test(u))v*=1e3;else if(v<20)v*=1e6;else if(v<5000)v*=1e3;return v>=50000?Math.round(v):null}
var NUMW={one:1,two:2,three:3,four:4,five:5,six:6};
function prices(l){var q={},m,N='\\$?[\\d.,]+\\s?(?:k|m|million|thousand)?';
 if(m=l.match(new RegExp('(between|from)?\\s('+N+')\\s(and|to|-)\\s('+N+')'))){var a=num(m[2]),b=num(m[4]);if(a&&b){q.c=Math.min(a,b);q.d=Math.max(a,b);return q}}
 if(m=l.match(new RegExp('(under|below|less than|up to|max(imum)?|no more than|budget( of)?|around)\\s('+N+')'))){var v=num(m[4]);if(v)q.d=v}
 if(m=l.match(new RegExp('(over|above|more than|at least|min(imum)?|from)\\s('+N+')'))){var w=num(m[3]);if(w)q.c=w}
 return q}
function beds(l){var m=l.match(/\b(\d|one|two|three|four|five|six)\+?\s?(bed|beds|bedroom|bedrooms|br|bdrm|bdrms)\b/);if(!m)return null;return NUMW[m[1]]||+m[1]}
function findArea(l){for(var i=0;i<ALIAS.length;i++)if(ALIAS[i][0].test(l))return{a:ALIAS[i][1],al:ALIAS[i][2]};
 for(var k in ASK)if(new RegExp('\\b'+k+'\\b').test(l)&&!new RegExp('\\b(north|west|east|south|new) '+k).test(l))return{ask:k};
 if(!AREAS)return null;var best=null;AREAS.forEach(function(x){var nm=x[1].toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();if(nm.length<3)return;
  if(l.indexOf(' '+nm+' ')>=0){var sc=nm.length+(x[0][0]==='*'?0.5:0);if(!best||sc>best.sc)best={a:x[0],al:x[1],sc:sc}}});return best}
var SKIP=/\b(open houses?|price drops?|news|weather|calculator|mortgage|cma|worth|top ?10|top ten|hub|message|richard|cynthia|form)\b/;
function pre(l){if(SKIP.test(l))return false;for(var i=0;i<TYPES.length;i++)if(TYPES[i][0].test(l))return true;var p=prices(l);return GEN.test(l)||!!(p.c||p.d)||!!beds(l)}
function clean(text){return norm(text).replace(/^ (search( for)?|find( me)?|show( me)?|look(ing)? for|i want|i need|im looking for|any|what are the) /,' ')}
function parse(text){var l=clean(text);if(SKIP.test(l))return null;
 var ty=null;for(var i=0;i<TYPES.length;i++)if(TYPES[i][0].test(l)){ty=TYPES[i];break}
 var p=prices(l),b=beds(l);if(!ty&&!GEN.test(l)&&!p.c&&!p.d&&!b)return null;
 var ar=findArea(l);if(!ar)return null;
 return{a:ar.a,al:ar.al,ask:ar.ask,t:ty?ty[1]:'-1',tl:ty?ty[2]:'homes',c:p.c||0,d:p.d||0,b:b||0,priced:!!(p.c||p.d)}}
function url(q){var u=HOME+'quick-mls-search-results?status=A&a='+encodeURIComponent(q.a)+'&t='+q.t;if(q.c)u+='&c='+q.c;if(q.d)u+='&d='+q.d;if(q.b)u+='&b='+q.b;return u+'&order=listdate-desc&view=grid&search=1'}
function desc(q){var s=q.tl+' in '+q.al;if(q.c&&q.d)s+=', '+money(q.c)+' to '+money(q.d);else if(q.d)s+=', up to '+money(q.d);else if(q.c)s+=', '+money(q.c)+' and up';if(q.b)s+=', '+q.b+'+ bedrooms';return s}
var S=null;
function ranges(t){return t==='apartmentcondo'?[[0,400000],[400000,550000],[550000,700000],[700000,0]]:t==='townhouse'?[[0,600000],[600000,800000],[800000,1000000],[1000000,0]]:t==='land'||t==='manufactured-home'||t==='recreational'?[[0,300000],[300000,600000],[600000,1000000],[1000000,0]]:[[0,800000],[800000,1100000],[1100000,1500000],[1500000,0]]}
function rlab(r){return r[0]&&r[1]?money(r[0])+' to '+money(r[1]):r[1]?'Under '+money(r[1]):'Over '+money(r[0])}
function step(){var q=S.q,say=S.say;
 if(q.ask){S.st='area';say('Which part of '+q.ask.replace(/^./,function(c){return c.toUpperCase()})+'?',ASK[q.ask].map(function(o){return{t:o[0],f:function(){q.a=o[1];q.al=o[0];q.ask=null;step()}}}));return}
 if(!q.priced){S.st='price';say('What price range would work best for you?',ranges(q.t).map(function(r){return{t:rlab(r),f:function(){q.c=r[0];q.d=r[1];q.priced=true;S.say_me(rlab(r));step()}}}).concat([{t:'Any price',f:function(){q.priced=true;S.say_me('Any price');step()}}]));return}
 if(!q.b&&q.t!=='land'&&q.t!=='recreational'&&!S.bedsAsked){S.bedsAsked=1;S.st='beds';say('How many bedrooms?',[[1,'1+'],[2,'2+'],[3,'3+'],[4,'4+']].map(function(o){return{t:o[1],f:function(){q.b=o[0];S.say_me(o[1]+' bedrooms');step()}}}).concat([{t:'Any',f:function(){S.say_me('Any');step()}}]));return}
 go()}
function go(){var q=S.q,u=url(q);S.st='go';S.say('Please wait for the search results: '+desc(q)+'. We will navigate to the search results now.',[{t:'Go now →',h:u}]);var s=S;s.timer=setTimeout(function(){if(S===s)location.href=u},2600)}
window.kxMls={
 pending:function(){return !!(S&&S.st&&S.st!=='go')},
 cancel:function(){if(S&&S.timer)clearTimeout(S.timer);S=null},
 /* returns true if it took the message */
 start:function(text,say,me,find,fallback){var self=this;if(!pre(clean(text)))return false;
  function run(){var q=parse(text);if(!q)return false;if(S&&S.timer)clearTimeout(S.timer);S={q:q,say:say,say_me:me||function(){},st:'',bedsAsked:0};
   var page=null;try{if(find){var p=find(clean(text).trim());if(p&&p.h&&!/quick-mls-search-results/.test(p.h))page=p}}catch(e){}
   say('Searching your request on the site now: '+desc(q)+'.',page?[{t:'Or open our page: '+page.t,h:page.h}]:[]);
   setTimeout(step,500);return true}
  if(AREAS||findArea(clean(text)))return run();
  loadAreas(function(){if(!run()&&fallback)fallback()});return true},
 /* typed or spoken answer while a question is open */
 answer:function(text){if(!this.pending())return false;var l=norm(text),q=S.q;
  if(/^ (no|cancel|stop|never ?mind) /.test(l)){this.cancel();return true}
  if(S.st==='area'){var opts=ASK[q.ask]||[];for(var i=0;i<opts.length;i++)if(l.indexOf(opts[i][0].toLowerCase().split(' ')[0])>=0||l.indexOf(opts[i][0].toLowerCase())>=0){q.a=opts[i][1];q.al=opts[i][0];q.ask=null;step();return true}this.cancel();return false}
  if(S.st==='price'){if(/\b(any|doesnt matter|no limit|whatever)\b/.test(l)){q.priced=true;step();return true}var p=prices(l);if(!p.c&&!p.d){var v=num(l.trim());if(v)p.d=v}if(p.c||p.d){q.c=p.c||0;q.d=p.d||0;q.priced=true;var bb=beds(l);if(bb)q.b=bb;step();return true}this.cancel();return false}
  if(S.st==='beds'){if(/\b(any|doesnt matter)\b/.test(l)){step();return true}var m=l.match(/\b(\d|one|two|three|four|five|six)\b/);if(m){q.b=NUMW[m[1]]||+m[1];step();return true}this.cancel();return false}
  return false},
 parse:parse,url:url,load:loadAreas};
loadAreas(function(){});
})();


(function(){if(window.kxAssistLoaded)return;window.kxAssistLoaded=1;
if(/\/manage(\/|$)/.test(location.pathname))return;
function start(){
/* page finder (talk "go to ...") */
if(!window.kxFind){(function(){var SYN=[[/\bten\b/g,'10'],[/fifty[\s-]?five( plus)?|55 ?(plus|\+)/g,'55'],[/what('?s| is) (my|our) (home|house|property) worth|how much is my (home|house)|value (of )?my (home|house)/g,'cma report'],[/over 55|seniors?|retire\w*/g,'55'],[/what'?s my home worth|home value|value my home|appraisal/g,'cma report'],[/calculator|mortgage/g,'mortgage calculator'],[/price drops?|reduced|reductions?/g,'price drops'],[/open houses?/g,'open houses'],[/condos?|apartments?/g,'condos'],[/town ?homes?|town ?houses?/g,'townhomes']];
function norm(t){t=t.toLowerCase().replace(/[’']/g,"'");SYN.forEach(function(x){t=t.replace(x[0],x[1])});return t.replace(/[^a-z0-9+ ]/g,' ').replace(/\b(the|a|an|to|me|please|page|go|open|show|take|find|on|for|of|in|and|my)\b/g,' ').split(/\s+/).filter(Boolean)}
var KXDIR=null;function loadDir(){if(KXDIR)return;KXDIR=[];try{var c=sessionStorage.getItem('kxDir');if(c){KXDIR=JSON.parse(c);return}}catch(e){}fetch('/sitemap.xml').then(function(r){return r.text()}).then(function(t){var m,re=/<loc>([^<]+)<\/loc>/g,out=[];while(m=re.exec(t)){var u=m[1].replace(/https?:\/\/[^/]+/,'');if(/^\/(listings\/view|blog\/)/.test(u)||u==='/')continue;var nm=/^\/buildings\/view\//.test(u)?u.split('/')[4]:u.slice(1);nm=decodeURIComponent(nm).replace(/[-_]+/g,' ').replace(/\b(\w)/g,function(a){return a.toUpperCase()});out.push([u,nm])}KXDIR=out;try{sessionStorage.setItem('kxDir',JSON.stringify(out))}catch(e){}}).catch(function(){})}
loadDir();
var KXKEY=[['/chilliwack-price-drops','Chilliwack price drops','chilliwack price drops'],['/sardis-price-drops','Sardis price drops','sardis price drops'],['/abbotsford-east-price-drops','Abbotsford East price drops','abbotsford east abby price drops'],['/langley-price-drops','Langley price drops','langley price drops'],['/aldergrove-real-estate#price-drops','Aldergrove price drops','aldergrove price drops'],['/chilliwack-sardis-age-55-gated-communities','55+ and gated communities, Chilliwack and Sardis','55 gated communities chilliwack sardis homes'],['/abbotsford-age-55-','Abbotsford 55+ homes','abbotsford 55 homes'],['/CMAreport',"CMA Report: what's my home worth?",'cma report home worth value'],['/mortgagecalculator','Mortgage calculator','mortgage calculator payment first time buyers'],['/seniors-real-estate-specialist','SRES: Seniors Real Estate Specialist','sres seniors downsizing 55'],['/chilliwack-news','Chilliwack Headline News','chilliwack news headlines'],['/abbotsford-east-news','Abbotsford East News','abbotsford east abby news'],['/open-houses','Open houses','open houses'],['/strata-news','Strata in the News','strata news'],['/building-directory','Building directory','buildings building directory condos strata'],['/beournextbestseller','Be our next best seller','sell selling my home best seller'],['/contact','Contact Richard','contact richard phone email call'],['/chilliwack','Chilliwack hub','chilliwack homes for sale listings'],['/sardis','Sardis hub','sardis homes for sale listings'],['/abbotsford-east','Abbotsford East hub','abbotsford east abby homes for sale listings'],['/agassiz','Agassiz hub','agassiz homes for sale'],['/harrisonlake','Harrison hub','harrison hot springs lake homes for sale'],['/hope-bc-real-estate','Hope hub','hope homes for sale'],['/promontory','Promontory','promontory homes'],['/garrisoncrossing','Garrison Crossing','garrison crossing homes'],['/greendale','Greendale','greendale homes'],['/ryder-lake','Ryder Lake','ryder lake homes'],['/cultus-lake','Cultus Lake','cultus lake homes'],['/yarrow-majubahill','Yarrow','yarrow majuba hill homes'],['/sardis-townhomes','Sardis townhomes','sardis townhomes townhouses'],['/sardis-condos','Sardis condos','sardis condos apartments'],['/chilliwack-condos','Chilliwack condos','chilliwack condos apartments'],['/top-10-chilliwack-executive-homes-for-sale','Top 10 executive homes','top 10 executive homes luxury'],['/top-10-chilliwack-multigenerational-homes','Top 10 multigenerational homes','top 10 multigenerational homes suite carriage']];
function findPage(said,all){var w=norm(said);if(!w.length)return all?[]:null;var seen={},C=[];function add(h,label,txt){var k=h.replace(/https?:\/\/(www\.)?admiraal\.ca/,'').replace(/[?#].*$/,'').replace(/\/$/,'').toLowerCase();if(!k||seen[k])return;seen[k]=1;var tw=norm(txt),hit=0;w.forEach(function(x){if(tw.indexOf(x)>=0)hit++});if(!hit)return;C.push({h:h,t:label,hit:hit,full:hit===w.length,sc:hit/w.length+1/(4+tw.length)})}
KXKEY.forEach(function(d){add(d[0],d[1],d[2]+' '+d[1]);var c=C[C.length-1];if(c&&c.h===d[0])c.sc+=.3});[].forEach.call(document.querySelectorAll('a[href]'),function(a){var h=a.getAttribute('href')||'';if(!/^(\/|https?:\/\/(www\.)?admiraal\.ca)/.test(h)||/#|mailto|tel:|\/manage/.test(h))return;add(h,a.textContent.replace(/\s+/g,' ').trim()||h,a.textContent+' '+h.replace(/https?:\/\/[^/]+/,'').replace(/[-\/_]/g,' '))});
(KXDIR||[]).forEach(function(d){add(d[0],d[1],/^\/buildings\/view\//.test(d[0])?d[1]:d[1]+' '+d[0].replace(/[-\/_]/g,' '))});
C.sort(function(a,b){return b.sc-a.sc});if(all)return C.slice(0,3);var b=C[0],n=C[1];if(!b||!b.full)return null;if(n&&n.full&&b.sc-n.sc<.05)return null;return b}
window.kxFind=findPage;})();}
/* Ask Kai-C */
try{(function(){if(window.kxAsk)return;var ORB='https://conceptoasis.com/admiraal/kai-c.png',SRc=window.SpeechRecognition||window.webkitSpeechRecognition;
var st=document.createElement('style');st.textContent='.kxa-btn.kxa-float{position:fixed!important;right:14px;bottom:84px;z-index:9997;background:#fff!important;border-radius:16px!important;padding:6px 8px!important;box-shadow:0 6px 18px rgba(10,20,97,.25)!important}.kxa-btn,.kxa-btn:hover,.kxa-btn:focus{display:inline-flex!important;flex-direction:column;align-items:center;gap:2px;background:none!important;background-image:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;cursor:pointer;margin:0 0 0 14px!important;vertical-align:middle;padding:0!important;width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;color:#0a1461!important}.kxa-btn .o{position:relative;width:46px;height:46px}.kxa-btn .o img{width:46px;height:46px;border-radius:50%;background:#fff;box-shadow:0 4px 12px rgba(10,20,97,.25)}.kxa-btn .o b{position:absolute;right:-3px;bottom:-3px;width:20px;height:20px;border-radius:50%;background:#12a150;border:2px solid #fff;display:flex;align-items:center;justify-content:center}.kxa-btn .o b svg{width:11px;height:11px}.kxa-btn span{font:800 11px "League Spartan",Arial,sans-serif;color:#0a1461;letter-spacing:.04em}.kxa{position:fixed;z-index:99998;width:360px;max-width:calc(100vw - 20px);background:#fff;border:2px solid #0a1461;border-radius:16px;box-shadow:0 18px 40px rgba(10,20,97,.28);display:none;flex-direction:column;font:15px/1.45 Arial,sans-serif;color:#1d2433;overflow:hidden}.kxa.on{display:flex}.kxa .hd{display:flex;align-items:center;gap:8px;background:#fff;color:#0a1461;padding:9px 10px;border-bottom:1px solid #d5dbe5}.kxa .hd img{width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px #0a1461}.kxa .hd b{font:800 16px "League Spartan",Arial,sans-serif;flex:1}.kxa .hd small{font:400 11px Arial;color:#5b6b85;display:block}.kxa .hd button{background:none;border:0;color:#0a1461;font-size:20px;cursor:pointer;padding:0 4px}.kxa .log{max-height:240px;overflow:auto;padding:10px 12px 0}.kxa .log:empty{display:none}.kxa .m{margin:0 0 8px;padding:8px 11px;border-radius:12px;max-width:88%}.kxa .m.k{background:#fff;border:1.5px solid #c9d1e3}.kxa .m.u{background:#0a1461;color:#fff;margin-left:auto}.kxa .m a.c{display:inline-block;margin:6px 6px 0 0;padding:5px 11px;border-radius:999px;background:#12a150;color:#fff;text-decoration:none;font:800 13px "League Spartan",Arial,sans-serif;cursor:pointer}.kxa .in{display:flex;align-items:flex-end;gap:6px;padding:10px}.kxa textarea{flex:1;resize:none;border:2px solid #9aa6bf;border-radius:12px;padding:10px 12px;font:17px/1.35 Arial,sans-serif;height:48px;color:#1d2433}.kxa textarea:focus{outline:none;border-color:#0a1461}.kxa .mic,.kxa .snd{border:0;border-radius:50%;width:46px;height:46px;flex:0 0 46px;cursor:pointer;display:flex;align-items:center;justify-content:center}.kxa .mic{background:#0a1461}.kxa .mic.on{background:#d61e6e}.kxa .snd{background:#12a150;color:#fff;font:800 18px Arial}.kxa .ft{font:12px/1.4 Arial,sans-serif;color:#5b6b85;padding:0 12px 10px}.kxa .ft a{color:#5b6b85}@media(max-width:700px){.kxa{left:10px!important;right:10px!important;width:auto;bottom:10px!important;top:auto!important}.kxa-btn{display:none}}';document.head.appendChild(st);
var MICS='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="#fff"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3M9 20.5h6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
var sb=[].filter.call(document.querySelectorAll('input'),function(i){return /search an area/i.test(i.placeholder||'')})[0];
var btn=document.createElement('button');btn.type='button';btn.className='kxa-btn';btn.setAttribute('aria-label','Ask Kai-C: talk or type to search, find a page or message Richard');btn.innerHTML='<span class="o"><img src="'+ORB+'" alt=""><b>'+MICS.replace('22','11').replace('22','11')+'</b></span><span>Ask Kai-C</span>';
if(sb){var go=null,n=sb.parentNode;for(var k=0;k<4&&n&&!go;k++){go=[].filter.call(n.querySelectorAll('button,a'),function(b){return /^\s*go/i.test(b.textContent)})[0];n=n.parentNode}var anchor=go||sb;anchor.parentNode.insertBefore(btn,anchor.nextSibling)}else{btn.classList.add('kxa-float');document.body.appendChild(btn)}
var anc=btn;var box=document.createElement('div');box.className='kxa';box.setAttribute('role','dialog');box.setAttribute('aria-label','Ask Kai-C');box.innerHTML='<div class="hd"><img src="'+ORB+'" alt=""><b>Ask Kai-C<small>AI assistant to Admiraal Real Estate</small></b><button type="button" class="x" aria-label="Close">✕</button></div><div class="log" aria-live="polite"></div><div class="kxl" hidden aria-live="assertive"></div><div class="in"><textarea rows="1" maxlength="1000" aria-label="Talk or type your question"></textarea><button type="button" class="cx" aria-label="Clear the text" hidden>Clear</button>'+(SRc?'<button type="button" class="mic" aria-label="Talk to Text">'+MICS+'</button>':'')+'<button type="button" class="snd" aria-label="Send">➜</button></div><div class="acts"><button type="button" data-a="find">\u{1F50E} Help me search</button><button type="button" data-a="msg">\u2709 Message Richard</button><button type="button" data-a="form" hidden>\u270D I can help you fill out this form</button><small class="cnt">0 / 1000</small></div><div class="ft">Talk or type. Nothing goes to Richard until you tap Send to Richard. Suggestions use pages you viewed this visit, kept in your browser. <a href="#" class="clr">Clear</a> · AI can make mistakes. <a href="https://conceptoasis.com" target="_blank" rel="noopener">co|co forms</a></div>';document.body.appendChild(box);
var ta=box.querySelector('textarea'),log=box.querySelector('.log'),mic=box.querySelector('.mic'),cx=box.querySelector('.cx'),cnt=box.querySelector('.cnt');
function sync(){cx.hidden=!ta.value;cnt.textContent=ta.value.length+' / 1000';ta.style.height='48px';ta.style.height=Math.min(140,Math.max(48,ta.scrollHeight))+'px'}ta.addEventListener('input',sync);
cx.addEventListener('click',function(){if(window.kxRec)try{window.kxRec.stop()}catch(e){}ta.value='';sync();ta.focus()});
var fb=box.querySelector('[data-a=form]');function formsHere(){return !!document.querySelector('form[data-kxf], form#ttt-form, form.ma-f')}
box.querySelector('[data-a=find]').addEventListener('click',function(){var v=ta.value.trim();if(v){handle('search '+v)}else{say('What would you like to find? Try \u201cLangley townhomes under 700K\u201d, a street, an MLS\u00ae number or a page, then tap the arrow.');ta.focus()}});
box.querySelector('[data-a=msg]').addEventListener('click',function(){var v=ta.value.trim();if(v){me(v);ta.value='';sync()}MF=null;startMsg(v)});
fb.addEventListener('click',function(){me('Help me fill out this form');handle2form()});
function handle2form(){if(window.kxFormHelp&&window.kxFormHelp()){say('Happy to help. I\u2019ll follow along box by box: tap my orb beside each box and talk. Say \u201cnext\u201d to move on. Nothing is sent until you tap Send.');close();return}say('There\u2019s no form on this page. I can help you send Richard a message instead.',[{t:'Message Richard',f:function(){startMsg('')}}])}
/* this visit: remember area pages viewed (browser only) */
var AREAS=['Chilliwack','Sardis','Promontory','Garrison Crossing','Greendale','Ryder Lake','Cultus Lake','Yarrow','Agassiz','Harrison','Hope','Abbotsford East','Langley','Aldergrove'];
try{var seen=JSON.parse(sessionStorage.getItem('kxSeen')||'[]');var tt=document.title;AREAS.forEach(function(a){if(tt.indexOf(a)>=0&&seen.indexOf(a)<0)seen.unshift(a)});sessionStorage.setItem('kxSeen',JSON.stringify(seen.slice(0,4)))}catch(e){var seen=[]}
box.querySelector('.clr').addEventListener('click',function(e){e.preventDefault();try{sessionStorage.removeItem('kxSeen')}catch(x){}seen=[];say('Cleared. I won’t use your earlier pages for suggestions.')});
function sugg(){var L=['Search Sardis townhomes','Show me Langley price drops','What’s my home worth?','Send a message to Richard','Open houses this weekend','Today’s Chilliwack news','55+ homes in Chilliwack','Mortgage calculator'];if(seen[0])L.unshift(seen[0]+' price drops','Newest listings in '+seen[0]);if(document.querySelector('form#ttt-form, form.ma-f, form[data-kxf]'))L.push('Help me fill out this form');return L}
/* typewriter placeholder: type, pause, erase, next; rest at a cursor between rounds */
var tw={on:false,t:null};function phLoop(){var L=sugg(),i=0,shown=0;tw.on=true;function next(){if(!tw.on)return;if(shown>=3){shown=0;ta.placeholder='Talk or type here|';var blink=0;tw.t=setInterval(function(){ta.placeholder=(blink++%2?'Talk or type here':'Talk or type here|')},600);setTimeout(function(){clearInterval(tw.t);if(tw.on)next()},8000);return}var w='Try: '+L[i++%L.length],c=0;shown++;(function typ(){if(!tw.on)return;ta.placeholder=w.slice(0,++c)+'|';if(c<w.length)tw.t=setTimeout(typ,55);else tw.t=setTimeout(function er(){if(!tw.on)return;c--;ta.placeholder=w.slice(0,c)+'|';if(c>5)tw.t=setTimeout(er,22);else tw.t=setTimeout(next,300)},1700)})()}next()}
function phStop(){tw.on=false;clearTimeout(tw.t);clearInterval(tw.t);ta.placeholder='Talk or type here'}
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
ta.addEventListener('focus',phStop);ta.addEventListener('input',phStop);
function say(t,chips){var d=document.createElement('div');d.className='m k';d.textContent=t;(chips||[]).forEach(function(c){var a=document.createElement('a');a.className='c';a.textContent=c.t;if(c.h)a.href=c.h;a.addEventListener('click',function(e){if(c.f){e.preventDefault();c.f()}});d.appendChild(document.createElement('br'));d.appendChild(a)});log.appendChild(d);log.scrollTop=log.scrollHeight}
function me(t){var d=document.createElement('div');d.className='m u';d.textContent=t;log.appendChild(d);log.scrollTop=log.scrollHeight}
function toTalk(msg){if(window.kxTalk){var R=document.getElementById('talk-to-richard');if(R&&R.classList.contains('closed'))window.kxTalk();var m=document.getElementById('ttt-msg');if(m&&msg){m.value=msg}close();return true}location.href='/contact';return true}
var MF=null;
function startMsg(pre){MF={s:'msg',d:{}};if(pre&&pre.length>3){MF.d.message=pre;MF.s='name';say('Got it: “'+pre+'”\nAnd your name?',[{t:'Cancel message',f:function(){me('Cancel');flow('cancel')}}]);return}say('Happy to. What would you like to tell Richard? Talk or type it in your own words.\nTip: if it’s about a home, mention the address or MLS® number.',[{t:'Cancel message',f:function(){me('Cancel');flow('cancel')}}])}
function flow(q){var l=q.toLowerCase().replace(/[.!?]+$/,'').trim();if(/^(cancel|stop|never ?mind|forget it)$/.test(l)){MF=null;say('No problem. Nothing was sent.');return}
if(MF.s==='msg'){MF.d.message=q;MF.s='name';say('Thanks. And your name?',[{t:'Cancel message',f:function(){me('Cancel');flow('cancel')}}]);return}
if(MF.s==='name'){MF.d.name=q.replace(/^(my name is|i am|i’m|im|it’s|its)\s+/i,'');MF.s='contact';say('Nice to meet you, '+MF.d.name.split(' ')[0]+'. What’s the best phone number or email to reach you?',[{t:'Cancel message',f:function(){me('Cancel');flow('cancel')}}]);return}
if(MF.s==='contact'){var em=l.replace(/\s+at\s+/g,'@').replace(/\s+dot\s+/g,'.').replace(/\s/g,''),dg=q.toLowerCase().replace(/\b(zero|oh|one|two|three|four|five|six|seven|eight|nine)\b/g,function(w){return {zero:0,oh:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9}[w]}).replace(/\D/g,'');delete MF.d.email;delete MF.d.phone;if(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(em))MF.d.email=em;else if(dg.length>=7)MF.d.phone=dg;else{say('I didn’t catch a phone number or email. Could you say or type it again?');return}MF.s='when';say('When’s a good time to reach you?',['Morning','Afternoon','Evening','Any time'].map(function(t){return{t:t,f:function(){me(t);flow(t)}}}));return}
if(MF.s==='when'){MF.d.best_time=q;MF.s='review';review();return}
if(MF.s==='review'){if(/^(send|yes|send it|send to richard)$/.test(l)){send();return}if(/start over|change|edit|^no$/.test(l)){MF={s:'msg',d:{}};say('Okay, let’s start over. What would you like to tell Richard?');return}review()}}
function review(){var d=MF.d;say('Here’s your message for Richard:\n“'+d.message+'”\n'+d.name+' · '+(d.phone||d.email)+' · best time: '+d.best_time+'\nPlease don’t include bank, account or ID numbers. Ready to send?',[{t:'Send to Richard',f:function(){me('Send to Richard');send()}},{t:'Start over',f:function(){me('Start over');flow('start over')}},{t:'Cancel',f:function(){me('Cancel');flow('cancel')}}])}
function send(){if(!MF||MF.s!=='review')return;var d=MF.d,fd=new FormData();fd.append('_subject','Ask Kai-C: message for Richard (talk to text)');fd.append('form','Ask Kai-C chat on '+location.pathname);fd.append('page',location.href);for(var k in d)fd.append(k,d[k]);MF.s='sending';say('Sending…');
fetch('https://formspree.io/f/xbggejnn',{method:'POST',body:fd,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;MF=null;say('Sent! Richard will be in touch'+(/morning|afternoon|evening/i.test(d.best_time)?' in the '+d.best_time.toLowerCase():'')+'. Thank you, '+d.name.split(' ')[0]+'.')}).catch(function(){MF.s='review';say('Sorry, that didn’t go through. Please try again, or call 604-701-2955.',[{t:'Try again',f:function(){send()}}])})}
function handle(q){q=q.trim();if(!q)return;stat('');me(q);ta.value='';sync();if(window.kxMls&&window.kxMls.answer(q))return;if(MF){if(MF.s!=='msg'&&/^(show me|search|find|look for|open|go to|take me|what’s|what is|whats|help me fill|price drops|newest listings)/i.test(q.trim())){MF=null;say('I’ve set your message to Richard aside. Tap Message Richard any time to start again.')}else{flow(q);return}}var l=q.toLowerCase().replace(/[.!?]+$/,'');var m;
if(window.kxMls&&window.kxMls.start(q,say,me,window.kxFind,function(){say('I couldn\u2019t match that to an area yet. Try something like \u201cLangley townhomes under 700K\u201d.',[{t:'Send this to Richard',f:function(){startMsg(q)}}])}))return;
if(m=l.match(/^(search( for)?|find|look for|listings? (in|for))\s+(.+)/)){var term=m[4];if(sb){sb.value=term;say('Searching listings for “'+term+'”…');var g=btn.previousSibling;setTimeout(function(){var go2=null,n=sb.parentNode;for(var k=0;k<4&&n&&!go2;k++){go2=[].filter.call(n.querySelectorAll('button,a'),function(b){return /^\s*go/i.test(b.textContent)})[0];n=n.parentNode}if(go2)go2.click();else if(sb.form)sb.form.submit()},700)}return}
if(/(send|message|tell|email|call|contact).{0,20}richard|^contact|^call me/.test(l)){var rest=q.replace(/^.*?richard[:,]?\s*/i,'');startMsg(rest&&rest!==q?rest:'');return}
if(/fill (out )?(this|the) form|help (me )?(with|fill)/.test(l)){if(window.kxFormHelp&&window.kxFormHelp()){say('Happy to help. I\u2019ll follow along box by box: tap my orb beside each box and talk. Say \u201cnext\u201d to move on. Nothing is sent until you tap Send.');return}var f=document.querySelector('form.ma-f, form#ttt-form');say('Happy to help. Tap a box in the form and tap “Speak”, or use the mic beside each box. I’ll put your words in.');if(f){if(window.kxTalk&&f.id==='ttt-form'){var R=document.getElementById('talk-to-richard');if(R&&R.classList.contains('closed'))window.kxTalk()}else f.scrollIntoView({behavior:'smooth',block:'start'})}close();return}
var t=l.replace(/^(go to|open|show me|take me to|i want|i’m looking for|im looking for)\s+/,'');
if(window.kxFind){var p=window.kxFind(t);if(p){say('I read: \u201c'+q+'\u201d. Here\u2019s what I recommend:',[{t:'Open '+p.t,h:p.h},{t:'Search listings for \u201c'+t+'\u201d',f:function(){handle('search '+t)}},{t:'Send this to Richard',f:function(){startMsg(q)}}]);return}var o=window.kxFind(t,true);if(o.length){say('I read: \u201c'+q+'\u201d. Did you mean one of these?',o.map(function(x){return{t:x.t,h:x.h}}).concat([{t:'Send this to Richard',f:function(){startMsg(q)}}]));return}}
say('I’m still learning. I can search listings, open a page, or pass your question to Richard.',[{t:'Send this to Richard',f:function(){startMsg(q)}},{t:'Search listings for it',f:function(){handle('search '+q)}}])}
box.querySelector('.snd').addEventListener('click',function(){handle(ta.value)});
ta.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();handle(ta.value)}});
/* Talk to Text, easy version (Dec 30, 2026): one tap starts listening, words appear in the box as you speak, nothing is sent until you check them and tap Send. If the phone won't let the page listen, offer the keyboard's own mic. */
(function(){var c=document.createElement('style');c.textContent='.kxa .kxl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 10px 0;padding:10px 12px;border-radius:12px;background:#eef1fb;color:#0a1461;font:600 15px/1.35 Inter,Arial,sans-serif}.kxa .kxl[hidden]{display:none}.kxa .kxl span{flex:1 1 180px}.kxa .kxl button{border:0;border-radius:999px;padding:9px 15px;font:700 14px Inter,Arial,sans-serif;background:#0a1461;color:#fff;cursor:pointer}.kxa .kxl button.go{background:#12a150}.kxa .kxl button.go:hover{background:#0e8a44}.kxa .kxl.on{background:#e8f7ee;color:#0e5e31}.kxa .kxl.on span:before{content:"";display:inline-block;width:12px;height:12px;border-radius:50%;background:#d61e6e;margin-right:8px;vertical-align:-1px;animation:kxp 1s infinite}@keyframes kxp{50%{opacity:.25;transform:scale(.7)}}@media(prefers-reduced-motion:reduce){.kxa .kxl.on span:before{animation:none}}';document.head.appendChild(c)})();
var rec=null,quiet=null,typed=false,kst=box.querySelector('.kxl');
function stat(t,btns,on){kst.textContent='';kst.className='kxl'+(on?' on':'');if(!t){kst.hidden=true;return}kst.hidden=false;var s=document.createElement('span');s.textContent=t;kst.appendChild(s);(btns||[]).forEach(function(b){var e=document.createElement('button');e.type='button';e.textContent=b.t;if(b.go)e.className='go';e.addEventListener('click',b.f);kst.appendChild(e)})}
function kbd(){stat('Tap the mic on your keyboard and talk. Your words appear in the box, then tap \u279C to send.');ta.focus()}
function noMic(){stat('Your phone didn\u2019t let me listen here. No problem: use the mic on your keyboard instead.',[{t:'Use my keyboard mic',go:1,f:kbd}])}
function again(){ta.value='';sync();talk()}
function talk(){if(rec){rec.stop();return}if(!SRc){kbd();return}phStop();typed=false;var base=ta.value?ta.value.replace(/\s*$/,' '):'';if(window.kxRec){try{window.kxRec.abort()}catch(x){}}rec=new SRc();window.kxRec=rec;rec.lang='en-CA';rec.continuous=!window.kxSRiOS;rec.interimResults=true;var started=false,err=false;
rec.onstart=function(){started=true;stat('Talk to Text: listening\u2026 speak now',[{t:'Done',go:1,f:function(){if(rec)rec.stop()}}],1)};
rec.onresult=function(e){var t='';for(var i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;ta.value=(base+t).slice(0,1000);sync();clearTimeout(quiet);quiet=setTimeout(function(){if(rec)rec.stop()},2500)};
rec.onerror=function(ev){var c=ev&&ev.error;if(c==='aborted')return;err=true;if(c==='no-speech')stat('I didn\u2019t hear anything.',[{t:'Talk again',go:1,f:again},{t:'Type instead',f:function(){stat('');ta.focus()}}]);else noMic()};
rec.onend=function(){clearTimeout(quiet);rec=null;window.kxRec=null;mic.classList.remove('on');if(typed){stat('');return}if(err)return;if(!started){noMic();return}if(ta.value.trim())stat('Check your words above. Fix anything by typing, then send.',[{t:'Send \u279C',go:1,f:function(){handle(ta.value)}},{t:'Talk again',f:again}]);else stat('I didn\u2019t hear anything.',[{t:'Talk again',go:1,f:again},{t:'Type instead',f:function(){stat('');ta.focus()}}])};
mic.classList.add('on');try{rec.start()}catch(x){rec=null;window.kxRec=null;mic.classList.remove('on');noMic()}}
if(mic)mic.addEventListener('click',function(){if(rec){rec.stop();return}if(ta.value.trim()&&!kst.hidden&&/Check your words/.test(kst.textContent))again();else talk()});
ta.addEventListener('input',function(){if(rec){typed=true;try{rec.abort()}catch(x){}}});
function place(){if(innerWidth<=700)return;var r=anc.getBoundingClientRect();box.style.top=Math.max(10,Math.min(r.bottom+8,innerHeight-box.offsetHeight-10))+'px';box.style.left=Math.min(innerWidth-box.offsetWidth-10,Math.max(10,r.left-150))+'px'}
function open(){box.classList.add('on');fb.hidden=!formsHere();sync();place();if(!log.children.length)say(SRc?'Hi, I’m Kai-C. Talk to Text is on: just speak. Your words appear in the box so you can check them, then tap Send. Or type if you like.':'Hi, I’m Kai-C. Type your question, or tap the box and use the mic on your keyboard. Or tap Help me search or Message Richard below.');if(SRc&&!ta.value&&!MF){ta.placeholder='Your words appear here';talk()}else if(!RM&&!ta.value)phLoop();else ta.placeholder='Talk or type here'}
function close(){box.classList.remove('on');phStop();if(rec){typed=true;try{rec.abort()}catch(x){}}stat('')}
window.kxAsk=function(){box.classList.contains('on')?close():open()};btn.addEventListener('click',function(){anc=btn;window.kxAsk()});
var trr=document.getElementById('talk-to-richard');if(trr&&document.getElementById('kc-hero')){var lb=document.createElement('div');lb.className='kxa-low';lb.id='talk-to-text';var b2=btn.cloneNode(true);b2.setAttribute('aria-label','Talk to Text with Kai-C');lb.appendChild(b2);var tx=document.createElement('div');tx.innerHTML='<b>Talk to Text</b><span class="t">Tap and talk. Your words appear so you can check them, then send: search listings, find a page, or message Richard.</span>';lb.appendChild(tx);trr.parentNode.insertBefore(lb,trr);trr.style.display='none';b2.addEventListener('click',function(){anc=b2;window.kxAsk()})}box.querySelector('.x').addEventListener('click',close);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});window.addEventListener('scroll',function(){if(box.classList.contains('on'))place()},{passive:true});
})();}catch(e){}
/* form helper */
try{
(function(){if(window.kxFormHelp)return;
var SRc=window.SpeechRecognition||window.webkitSpeechRecognition,ORB='https://conceptoasis.com/admiraal/kai-c.png';
var BIG=/seniors-real-estate-specialist|55|golden/i.test(location.pathname);
var MIC='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="12" fill="#12a150"/><rect x="9.4" y="4.6" width="5.2" height="9.2" rx="2.6" fill="#fff"/><path d="M7.3 11.2a4.7 4.7 0 0 0 9.4 0M12 15.9v2.6M9.4 18.9h5.2" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg>';
var st=document.createElement('style');st.textContent=
'.kxf-bar{display:flex!important;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 14px!important;padding:8px 12px!important;background:#fff!important;border:1px solid #e3e7ef!important;border-radius:999px!important;font:600 15px/1.3 "League Spartan",Arial,sans-serif!important;color:#0a1461!important;text-transform:none!important;letter-spacing:normal!important;grid-column:1/-1}'+
'.kxf-bar img{width:34px;height:34px;border-radius:50%;background:#fff;flex:none}.kxf-bar span{flex:1;min-width:160px}'+
'.kxf-bar button{border:1.5px solid #0a1461!important;background:#fff!important;color:#0a1461!important;border-radius:999px!important;padding:7px 14px!important;font:800 14px "League Spartan",Arial,sans-serif!important;cursor:pointer;text-transform:none!important;height:auto!important;box-shadow:none!important;width:auto!important}'+
'.kxf-bar button.on{background:#0a1461!important;color:#fff!important}'+
'.kxf-orb{position:absolute;z-index:9998;width:46px;height:46px;border:0;padding:0;border-radius:50%;background:#fff;box-shadow:0 4px 14px rgba(10,20,97,.28);cursor:pointer;transition:top .25s ease,left .25s ease}'+
'.kxf-orb img{width:100%;height:100%;border-radius:50%}.kxf-orb svg{position:absolute;right:-4px;bottom:-4px;width:20px;height:20px}'+
'.kxf-orb.on{box-shadow:0 0 0 4px rgba(214,30,110,.35),0 4px 14px rgba(10,20,97,.28);animation:kxfP 1.2s ease-in-out infinite}@keyframes kxfP{50%{transform:scale(1.08)}}'+
'.kxf-tip{position:absolute;z-index:9998;max-width:300px;background:#fff;border:2px solid #0a1461;border-radius:14px;padding:10px 12px;font:400 14px/1.4 Arial,sans-serif;color:#111;box-shadow:0 8px 22px rgba(10,20,97,.18)}'+
'.kxf-tip b{display:block;color:#0a1461;font:800 15px "League Spartan",Arial,sans-serif;margin-bottom:3px}.kxf-tip .ch{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}'+
'.kxf-tip .ch span{border:1px solid #c9d1e3;border-radius:999px;padding:2px 9px;font:600 13px Arial,sans-serif;color:#0a1461}.kxf-tip small{display:block;margin-top:6px;color:#5b6b85;font-size:12px}'+
'.kxf-big .kxf-bar{font-size:19px!important;padding:12px 16px!important}.kxf-big .kxf-bar button{font-size:18px!important;padding:10px 18px!important}.kxf-big .kxf-orb{width:60px;height:60px}.kxf-big .kxf-tip{max-width:380px;font-size:18px}.kxf-big .kxf-tip b{font-size:19px}.kxf-big .kxf-tip .ch span{font-size:16px;padding:4px 12px}'+
'.kxf-hit{outline:3px solid #12a150!important;outline-offset:2px}body.kxf-active .kxsp{display:none!important}'+
'@media(prefers-reduced-motion:reduce){.kxf-orb,.kxf-orb.on{transition:none;animation:none}}';
document.head.appendChild(st);if(BIG)document.documentElement.classList.add('kxf-big');
var orb=null,tip=null,active=null,rec=null,fld=null;
var NUM={zero:0,none:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12};
function norm(t){return String(t||'').toLowerCase().replace(/&/g,' and ').replace(/\b(zero|none|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/g,function(w){return NUM[w]}).replace(/[^a-z0-9+$ ]+/g,' ').replace(/\s+/g,' ').trim()}
function vis(e){return !!(e.offsetWidth||e.offsetHeight||e.getClientRects().length)}
var SENS=/password|passw|sin\b|social.?insur|bank|account.?n|routing|transit|card.?num|credit|cvv|licen[cs]e.?num|passport|driver/i;
function fields(f){return [].filter.call(f.elements,function(e){var t=(e.type||'').toLowerCase();return vis(e)&&!e.disabled&&!e.readOnly&&/^(text|email|tel|number|search|url|textarea|select-one|select-multiple|radio|checkbox|date)$/.test(t)&&e.name!=='_gotcha'})}
function labelOf(e){var l='';if(e.id){var x=document.querySelector('label[for="'+e.id+'"]');if(x)l=x.textContent}
if(!l&&e.closest('label'))l=e.closest('label').textContent;if(!l)l=e.getAttribute('aria-label')||e.placeholder||'';
if(!l&&(e.type==='radio'||e.type==='checkbox')){var fs=e.closest('fieldset');if(fs&&fs.querySelector('legend'))l=fs.querySelector('legend').textContent}
if(!l){var p=e.parentElement,i=0;while(p&&i<3&&!l){var c=[].filter.call(p.childNodes,function(n){return n.nodeType===3&&n.textContent.trim()}).map(function(n){return n.textContent.trim()})[0];if(c)l=c;p=p.parentElement;i++}}
return (l||e.name||'this box').replace(/\s+/g,' ').replace(/\*/g,'').trim().slice(0,70)}
function groupOf(e){if(e.type!=='radio'&&e.type!=='checkbox')return null;var f=e.form;return [].filter.call(f.elements,function(x){return x.type===e.type&&x.name===e.name&&vis(x)})}
function optText(x){var l=x.id&&document.querySelector('label[for="'+x.id+'"]');return ((l&&l.textContent)||(x.closest('label')&&x.closest('label').textContent)||x.value||'').replace(/\s+/g,' ').trim()}
function choices(e){if(e.tagName==='SELECT')return [].filter.call(e.options,function(o){return o.value!==''||o.text.trim()}).map(function(o){return o.text.trim()}).filter(function(t){return t&&!/^(select|choose|--)/i.test(t)});var g=groupOf(e);return g&&g.length>1?g.map(optText):null}
function groupLabel(e){var g=groupOf(e);if(!g||g.length<2)return labelOf(e);var fs=e.closest('fieldset');if(fs&&fs.querySelector('legend'))return fs.querySelector('legend').textContent.trim();
var c=e.parentElement;while(c&&!g.every(function(x){return c.contains(x)}))c=c.parentElement;for(var i=0;c&&i<3;i++,c=c.parentElement){var ps=c.previousElementSibling;if(ps&&!ps.querySelector('input,select,textarea')){var t=ps.textContent.replace(/\s+/g,' ').trim();if(t&&t.length<90)return t.replace(/\*/g,'')}}
return e.name.replace(/[_-]/g,' ')}
function best(said,opts){var s=norm(said),bi=-1,bs=0;opts.forEach(function(o,i){var n=norm(o);if(!n)return;var sc=0;if(s===n)sc=100;else if(s.indexOf(n)>=0)sc=60+n.length;else if(n.indexOf(s)>=0&&s.length>2)sc=50+s.length;else{var w=s.split(' '),hit=n.split(' ').filter(function(x){return x.length>1&&w.indexOf(x)>=0}).length;sc=hit?20*hit/n.split(' ').length:0}if(sc>bs){bs=sc;bi=i}});return bs>=10?bi:-1}
function place(){if(!orb||!fld)return;var r=fld.getBoundingClientRect(),sx=window.pageXOffset,sy=window.pageYOffset,W=document.documentElement.clientWidth,ow=orb.offsetWidth;
var x=r.right+10+ow<W?r.right+10:r.right-ow-6,y=r.top+Math.max(0,(Math.min(r.height,60)-ow)/2);orb.style.left=(x+sx)+'px';orb.style.top=(y+sy)+'px';
if(tip&&!tip.hidden){var tw=tip.offsetWidth,tx=Math.min(Math.max(8,x+ow-tw),W-tw-8);tip.style.left=(tx+sx)+'px';tip.style.top=(y+sy+ow+8)+'px'}}
function show(html){if(!tip)return;tip.innerHTML=html;tip.hidden=false;place()}
function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}
function prompt(e){var ch=choices(e),lab=ch?groupLabel(e):labelOf(e),h='<b>'+esc(lab)+'</b>';
if(SENS.test(lab+' '+e.name)){show(h+'Please type this one yourself. For your privacy, Kai-C doesn’t fill in account or ID numbers.');return}
if(ch)h+='Tap me and say one of:<div class="ch">'+ch.slice(0,10).map(function(c){return '<span>'+esc(c)+'</span>'}).join('')+'</div>';
else if(e.type==='checkbox')h+='Tap me and say “yes” or “no”.';
else if(e.type==='email')h+='Tap me and say your email, like “jane at gmail dot com”.';
else if(e.type==='tel')h+='Tap me and say your phone number.';
else if(e.tagName==='TEXTAREA')h+='Tap me and tell me in your own words. Tap again when you’re done.';
else h+='Tap me and say it.';
h+='<small>Say “next” or “back” to move. Nothing is sent until you tap Send. AI can make mistakes.</small>';show(h)}
function list(){return active?fields(active):[]}
function move(d){var L=list(),cur=fld;if(cur&&(cur.type==='radio'||cur.type==='checkbox')){var g=groupOf(cur);if(g&&g.length>1)cur=d>0?g[g.length-1]:g[0]}var i=L.indexOf(cur)+d;while(L[i]&&L[i].type==='radio'&&L[i-d]&&L[i-d].name===L[i].name&&d<0)i+=d;
if(L[i]){L[i].focus();L[i].scrollIntoView({block:'center',behavior:'smooth'});setTimeout(place,350)}else{var sb=active.querySelector('[type=submit], button:not([type=button])');if(sb){sb.scrollIntoView({block:'center',behavior:'smooth'});fld=sb;show('<b>All done?</b>Read it over, then tap '+esc((sb.textContent||sb.value||'Send').trim())+' yourself when you’re ready.');setTimeout(place,350)}}}
function flash(e){e.classList.add('kxf-hit');setTimeout(function(){e.classList.remove('kxf-hit')},900)}
function apply(e,said,final){var t=said.trim(),n=norm(t);if(!t)return;
if(final&&/^(next|skip|next one|next box)$/.test(n)){move(1);return}if(final&&/^(back|go back|previous)$/.test(n)){move(-1);return}
if(final&&/^(done|i m done|that s it|send|send it)$/.test(n)){move(99);return}
var ch=choices(e);
if(e.tagName==='SELECT'){if(!final)return;var opts=[].slice.call(e.options),i=best(t,opts.map(function(o){return o.text}));if(i<0){show('<b>'+esc(groupLabel(e))+'</b>Sorry, I heard “'+esc(t)+'”. Please say one of the choices shown, or pick it yourself.');return}e.value=opts[i].value;e.dispatchEvent(new Event('change',{bubbles:true}));flash(e);setTimeout(function(){move(1)},700);return}
if(ch&&e.type==='radio'){if(!final)return;var g=groupOf(e),j=best(t,g.map(optText));if(j<0){show('<b>'+esc(groupLabel(e))+'</b>I heard “'+esc(t)+'”. Please say one of the choices shown.');return}g[j].checked=true;g[j].dispatchEvent(new Event('change',{bubbles:true}));g[j].focus();flash(g[j].closest('label')||g[j]);setTimeout(function(){move(1)},700);return}
if(ch&&e.type==='checkbox'){if(!final)return;var g2=groupOf(e),k=best(t,g2.map(optText));if(k<0){show('<b>'+esc(groupLabel(e))+'</b>I heard “'+esc(t)+'”. Say a choice, or “next”.');return}g2[k].checked=!/\b(no|not|uncheck|remove)\b/.test(n);g2[k].dispatchEvent(new Event('change',{bubbles:true}));flash(g2[k].closest('label')||g2[k]);prompt(e);return}
if(e.type==='checkbox'){if(!final)return;e.checked=!/^(no|nope|uncheck|not)/.test(n);e.dispatchEvent(new Event('change',{bubbles:true}));flash(e.closest('label')||e);setTimeout(function(){move(1)},700);return}
if(e.type==='email')t=t.toLowerCase().replace(/\s+at\s+/g,'@').replace(/\s+dot\s+/g,'.').replace(/\s/g,'');
else if(e.type==='tel')t=norm(t.replace(/\boh\b/gi,'0').replace(/\bdouble\s+(\w+)/gi,'$1 $1')).replace(/[^0-9+]/g,'');
else if(e.type==='number')t=(norm(t).match(/[0-9.]+/)||[''])[0];
else if(e.tagName==='TEXTAREA'){t=t.charAt(0).toUpperCase()+t.slice(1)}
e.value=(e.tagName==='TEXTAREA'&&e.getAttribute('data-kxf-base')?e.getAttribute('data-kxf-base'):'')+t;e.dispatchEvent(new Event('input',{bubbles:true}));
if(final){e.dispatchEvent(new Event('change',{bubbles:true}));flash(e);if(e.tagName!=='TEXTAREA')setTimeout(function(){move(1)},800)}}
function stop(){if(rec){try{rec.stop()}catch(x){}}}
function listen(){if(!fld||!SRc)return;if(rec){stop();return}var e=fld;if(SENS.test(labelOf(e)+' '+e.name)){prompt(e);return}
if(e.tagName==='TEXTAREA')e.setAttribute('data-kxf-base',e.value?e.value.replace(/\s*$/,' '):'');
if(window.kxRec){try{window.kxRec.abort()}catch(x){}}rec=new SRc();window.kxRec=rec;rec.lang='en-CA';rec.interimResults=true;rec.continuous=e.tagName==='TEXTAREA'&&!window.kxSRiOS;
var prev=e.value;rec.onresult=function(ev){var t='',fin=false;for(var i=0;i<ev.results.length;i++){t+=ev.results[i][0].transcript;fin=ev.results[i].isFinal}if(e.tagName==='TEXTAREA'||!/^\s*(next|skip|back|go back|previous|done|send)\s*$/i.test(t))apply(e,t,false);if(fin)rec._done=t};
rec.onend=function(){orb.classList.remove('on');var r=rec;rec=null;if(e.tagName==='TEXTAREA'){e.removeAttribute('data-kxf-base');var v=e.value.trim();if(/[\s,.]*\bnext( box)?[.!]?$/i.test(v)){e.value=v.replace(/[\s,.]*\bnext( box)?[.!]?$/i,'');move(1)}else{flash(e);prompt(e)}}else if(r&&r._done){if(/^\s*(next|skip|back|go back|previous|done|send)\s*$/i.test(r._done))e.value=prev;apply(e,r._done,true)}else if(!(r&&r._err))prompt(e)};
rec.onerror=function(ev){var m=window.kxSRmsg(ev&&ev.error);if(m&&rec){rec._err=1;show(m)}};orb.classList.add('on');show('<b>Listening…</b>Go ahead. Tap me to stop.');try{rec.start()}catch(x){rec=null;orb.classList.remove('on');show(window.kxSRmsg('start'))}}
function begin(f,btn){if(active&&active!==f)end();active=f;document.body.classList.add('kxf-active');[].forEach.call(document.querySelectorAll('.kxf-bar button'),function(b){b.classList.toggle('on',b===btn);b.textContent=b===btn?'Stop helping':'Help me fill it out'});
if(!orb){orb=document.createElement('button');orb.type='button';orb.className='kxf-orb';orb.setAttribute('aria-label','Kai-C: tap to talk into this box');orb.innerHTML='<img src="'+ORB+'" alt="">'+MIC;document.body.appendChild(orb);orb.addEventListener('mousedown',function(ev){ev.preventDefault()});orb.addEventListener('click',listen);
tip=document.createElement('div');tip.className='kxf-tip';tip.setAttribute('aria-live','polite');tip.hidden=true;document.body.appendChild(tip);window.addEventListener('resize',place)}
orb.hidden=false;var L=fields(f);if(L[0]){L[0].focus({preventScroll:true});f.scrollIntoView({block:'start',behavior:'smooth'});setTimeout(function(){fld=L[0];prompt(L[0]);place()},400)}}
function end(){stop();active=null;fld=null;document.body.classList.remove('kxf-active');if(orb)orb.hidden=true;if(tip)tip.hidden=true;[].forEach.call(document.querySelectorAll('.kxf-bar button'),function(b){b.classList.remove('on');b.textContent='Help me fill it out'})}
document.addEventListener('focusin',function(ev){var e=ev.target;if(!active||!active.contains(e)||fields(active).indexOf(e)<0)return;if(rec&&fld!==e)stop();fld=e;prompt(e)});
function skip(f){if(f.closest('.kxa,.kjs,[role=search]')||f.getAttribute('data-kxf')==='off')return true;if(/mls-search|search/i.test((f.getAttribute('name')||'')+' '+(f.className||'')+' '+(f.getAttribute('action')||'')))return true;
var L=fields(f);if(L.length<2)return true;if(L.some(function(e){return e.type==='password'}))return true;return false}
function scan(){[].forEach.call(document.querySelectorAll('form'),function(f){if(f.getAttribute('data-kxf')||skip(f))return;f.setAttribute('data-kxf','1');
var bar=document.createElement('div');bar.className='kxf-bar';bar.innerHTML='<img src="'+ORB+'" alt=""><span>'+(SRc?'Kai-C (AI), on site: I can help you fill out this form with talk to text.':'Kai-C (AI), on site: talk to text works in Chrome and Edge. You can still type here.')+'</span>'+(SRc?'<button type="button">Help me fill it out</button>':'');
f.insertBefore(bar,f.firstChild);var b=bar.querySelector('button');if(b)b.addEventListener('click',function(){if(active===f)end();else begin(f,b)})})}
window.kxFormSay=function(t){if(fld&&active){apply(fld,String(t||''),true);return true}return false};
window.kxFormHelp=function(f){if(!SRc)return false;scan();f=f||[].filter.call(document.querySelectorAll('form[data-kxf]'),function(x){var r=x.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight})[0]||document.querySelector('form[data-kxf]');if(!f)return false;var b=f.querySelector('.kxf-bar button');begin(f,b);return true};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();window.addEventListener('load',scan);var st2=null;document.addEventListener('click',function(){clearTimeout(st2);st2=setTimeout(scan,400)});
})();
}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
