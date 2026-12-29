/* Moorway interactive demo: one state object drives every surface. Vanilla JS, no build step. */
(function(){
var root=document.getElementById('demo');
if(!root||!window.matchMedia) return;
var RM=matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('demo-ready');
var NAME='OnePlus Nord CE 3 Lite 5G';
var PHONES=[{id:'nord',name:NAME},{id:'poco',name:'POCO M4 Pro',d:'Last seen yesterday over Wi-Fi'}];
var S={
mode:'auto',cable:false,slack:1,mirror:false,float:false,app:null,mx:968,my:52,
route:'mac',vol:46,tab:'home',settings:null,folder:-1,pick:0,copy:-1,
backup:-1,backed:1272,photo:-1,rec:-1,flash:false,screenOff:false,more:false,
quality:'auto',onTop:true,recPreview:true,reels:false,
gen:{login:true,bar:true,codes:true,notes:true},adv:{off:false,compat:false,border:false},size:0,fps:0,codec:'h.265',
phones:PHONES.slice(),forget:null,appMenu:-1,sys:false,cmdk:false,q:'',
clips:[['Mac','Meeting at 4, room 2B'],['Phone','moorway.pages.dev'],['Phone','Gate B12, boarding 6:40']],
codes:[['Messages','271 828','2 min ago']],tried:{},tryHidden:false,
menu:false,menuSeen:false,linkMenu:false,droid:false,ring:false,macRing:false,
toast:{t:'Screenshot copied',s:'Also saved in Downloads',a:'Show'},toastOn:false,banner:null
};
var C={coral:'#FF7D5E',cream:'#FFF3E2',ink:'#F1F8F6',ink2:'#B4CCCA',twist:'#A93A22'};
var I={
file:'M7 3.5h7l4 4v13H7zM14 3.5V8h4M12.5 17.5v-6.2M10 13.6l2.5-2.5 2.5 2.5',
clip:'M9 5H6v15.5h12V5h-3M9 3.5h6V7H9zM9.5 12h5M9.5 15.5h3',
bell:'M6.5 17v-6a5.5 5.5 0 0 1 11 0v6l1.5 1.5H5zM10.5 21.2h3M12 5.5V3.5',
shot:'M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16',
rec:'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
photo:'M4 8h3.5L9 5.5h6L16.5 8H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
scan:'M6.5 8.5V4h11v4.5M6.5 15.5V20h11v-4.5M3.5 12h17',
backup:'M20 12V5H4v14h8M4 15.5l4.5-4.5 4 4M18 14.5v6M15.5 18l2.5 2.5 2.5-2.5',
float:'M3.5 5.5h17v13h-17zM12.5 12h5v3.5h-5z',
scroff:'M8.5 3.5h7a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1zM4.5 4.5l15 15',
gear:'M10.4 5.1L10.7 2.7L13.3 2.7L13.6 5.1L15.8 6L17.7 4.5L19.5 6.3L18 8.2L18.9 10.4L21.3 10.7L21.3 13.3L18.9 13.6L18 15.8L19.5 17.7L17.7 19.5L15.8 18L13.6 18.9L13.3 21.3L10.7 21.3L10.4 18.9L8.2 18L6.3 19.5L4.5 17.7L6 15.8L5.1 13.6L2.7 13.3L2.7 10.7L5.1 10.4L6 8.2L4.5 6.3L6.3 4.5L8.2 6ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
search:'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20',
down:'M6 9.5l6 6 6-6',right:'M9.5 6l6 6-6 6',
folder:'M3.5 7A1.5 1.5 0 0 1 5 5.5h4.5l2 2.5H19a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z',
dl:'M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14',doc:'M6 4h9l4 4v12H6zM14.5 4v4.5H19M9 13h6M9 16.5h4',
music:'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
mic:'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM6.5 11.5a5.5 5.5 0 0 0 11 0M12 17v3.5',
spk:'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.5a8 8 0 0 1 0 11',
lock:'M6.5 11h11v9h-11zM9 11V8a3 3 0 0 1 6 0v3',
phone:'M8.5 3.5h7a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1zM11 17.5h2',
ok:'M6 12.5l4 4 8-9'
};
function ic(n,s,w){return '<svg width="'+(s||18)+'" height="'+(s||18)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+I[n]+'"/></svg>';}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function cap(t){return t[0].toUpperCase()+t.slice(1);}
/* Which link is up right now: Wi-Fi is always there in the demo, the cable only when "plugged in". */
function link(){return S.mode==='cable'?(S.cable?'cable':null):S.mode==='wifi'?'wifi':(S.cable?'cable':'wifi');}
function linkName(){var l=link();return l?(l==='cable'?'Cable':'Wi-Fi'):'Waiting for cable';}
function mark(s){var l=link(),r=l==='cable'?'M4.5 6H19.5':'M4.5 6Q12 20.5 19.5 6';return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M4.5 5.5V19.5M19.5 5.5V19.5"/><path d="'+(l?r:'M4.5 8H19.5')+'"'+(l?'':' stroke-dasharray="2.5 3.5"')+'/></svg>';}
var DUSK=['#143F4A','#1D4B56','#38545F','#75606A','#C06E66','#F18C68','#FFB987','#FFEBCF','#2A5862','#0F3641','#1A525D','#13444F','#FFD3A6','#FFF3E2','#FF7D5E','#E3CDB4'];
var DAY=['#A9D5D3','#B7DCD7','#C9E3D8','#DFEAD6','#F4EACB','#FFDDB0','#FFC68C','#FFF8E8','#7FB5B5','#3F868C','#6FB3B6','#5AA2A7','#FFF1D8','#FFFFFF','#E4512F','#D7E6E2'];
function harbour(vb,day){
var p=day?DAY:DUSK,r=[980,770,580,415,280,172,92],o='';
for(var i=0;i<7;i++) o += '<circle cx="800" cy="610" r="'+r[i]+'" fill="'+p[i+1]+'"/>';
return '<svg viewBox="'+vb+'" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true"><rect x="-900" y="-700" width="3400" height="1400" fill="'+p[0]+'"/>'+o +
'<path d="M930 612C1010 572 1070 580 1130 556 1210 522 1290 534 1370 500 1470 458 1560 470 1700 424 1840 382 2000 396 2500 350V612Z" fill="'+p[8]+'"/>' +
'<path d="M-900 612V430C-600 402-300 440-80 446 60 450 150 486 250 520 340 550 440 566 520 588 560 600 590 608 640 612Z" fill="'+p[9]+'"/>' +
'<rect x="-900" y="608" width="3400" height="1100" fill="'+p[10]+'"/><rect x="-900" y="760" width="3400" height="950" fill="'+p[11]+'"/>' +
'<path d="M722 624H878M744 645H862M716 668H838M768 692H884M738 718H822M786 746H858" stroke="'+p[12]+'" stroke-width="8" stroke-linecap="round"/>' +
'<g transform="translate(672 706)"><path d="M2-118V2" stroke="'+p[13]+'" stroke-width="4"/><path d="M2-116L-62 0M2-116L58 0" stroke="'+p[13]+'" stroke-width="1.6"/><path d="M4-116L30-107 4-98Z" fill="'+p[14]+'"/>' +
'<path d="M-24-4C-20-16-12-18 0-18H20C30-18 34-10 36-2Z" fill="'+p[15]+'"/><path d="M-70-5C-40 1 30 2 64-5 60 12 48 25 26 26H-22C-46 26-62 12-70-5Z" fill="'+p[13]+'"/>' +
'<path d="M-62 9C-30 14 28 14 57 9L50 17C24 20-30 20-54 17Z" fill="'+p[14]+'"/><path d="M-69-3C-92 34-122 40-150 27" stroke="'+p[14]+'" stroke-width="3.4" fill="none"/></g></svg>';
}
function clock(){var d=new Date();return d.getHours()+':'+('0'+d.getMinutes()).slice(-2);}
function day(){return new Date().toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});}
/* The phone preview: wallpaper and clock only. */
function phone(w,screen){
var inner=screen||(harbour('556 30 490 1132')+'<div class="dm-pclk dm-disp"><div>'+day()+'</div><b data-clock>'+clock()+'</b></div>');
return '<div style="width:'+w+'px;height:'+(w*2.21875)+'px"><div class="dm-ph" style="transform:scale('+w/320+')"><div class="dm-pscr">'+inner+'<i class="dm-pcam"></i></div></div></div>';
}
function ropeD(a,b,k){var len=Math.hypot(b[0]-a[0],b[1]-a[1]);return 'M'+a[0]+' '+a[1]+'Q'+(a[0]+b[0])/2+' '+((a[1]+b[1])/2+k*len*0.21).toFixed(1)+' '+b[0]+' '+b[1];}
function rope(a,b){
var svg='<svg width="316" height="706" class="dm-rope" aria-hidden="true"';
if(!link()) return svg+'><path d="M'+a+'L'+b+'" stroke="'+C.ink2+'" stroke-width="2.4" stroke-dasharray="7 7" fill="none" stroke-linecap="round"/><circle cx="'+b[0]+'" cy="'+b[1]+'" r="5" fill="none" stroke="'+C.ink2+'" stroke-width="2.4"/></svg>';
var d=ropeD(a,b,S.slack);
return svg+' data-rope data-a="'+a+'" data-b="'+b+'"><path d="'+d+'" stroke="#021417" stroke-opacity=".3" stroke-width="5" fill="none" transform="translate(-3 8)"/><path d="'+d+'" stroke="'+C.coral+'" stroke-width="4.4" fill="none" stroke-linecap="round"/>' +
'<path d="'+d+'" stroke="'+C.twist+'" stroke-opacity=".55" stroke-width="4.4" fill="none" stroke-dasharray="1.5 4.5"/><circle cx="'+b[0]+'" cy="'+b[1]+'" r="5.5" fill="#0A2C34" stroke="'+C.coral+'" stroke-width="3.4"/></svg>';
}
function tweenSlack(to){
var from=S.slack,t0=performance.now();
if(RM.matches){S.slack=to;return render();}
(function step(now){
var t=Math.min(1,(now-t0)/1100);
S.slack=t<1?from+(to-from)*(1-Math.exp(-5*t)*Math.cos(24*t)):to;
root.querySelectorAll('[data-rope]').forEach(function(svg){
var a=svg.dataset.a.split(',').map(Number),b=svg.dataset.b.split(',').map(Number),d=ropeD(a,b,S.slack);
svg.querySelectorAll('path').forEach(function(p){p.setAttribute('d',d);});
});
if(t<1) requestAnimationFrame(step);
})(t0);
}
function relink(){render();var to=link()==='cable'?0:1;if(link()&&Math.abs(S.slack-to)>.01) tweenSlack(to);}
function seg(act,val,opts){return '<div class="dm-seg" role="group">'+opts.map(function(o){return '<button data-act="'+act+'" data-v="'+o.toLowerCase()+'" aria-pressed="'+(val===o.toLowerCase())+'">'+o+'</button>';}).join('')+'</div>';}
function vol(){return '<div class="dm-volrow"><div class="dm-vol"><div class="f" data-volf style="width:calc(30px + (100% - 30px) * '+S.vol/100+')"></div>'+ic('spk',16)+'<input type="range" min="0" max="100" value="'+S.vol+'" data-vol aria-label="Phone volume"></div><span class="dm-voln" data-voln>'+S.vol+'</span></div>';}
function check(on,act,v,label){return '<button class="dm-check" role="checkbox" aria-checked="'+on+'" aria-label="'+label+'" data-act="'+act+'" data-v="'+v+'"></button>';}
function enc(){return '<span class="dm-enc">'+ic('lock',12,2)+'AES-256-GCM</span>';}
function card(title,right,body,cls){return '<div class="dm-card'+(cls?' '+cls:'')+'"><div class="dm-ch"><h4 class="dm-disp">'+title+'</h4>'+(right||'')+'</div>'+body+'</div>';}
var MODES=[['auto','Automatic','Cable when plugged in, Wi-Fi when not','M4 8Q23 22 42 8'],['cable','Cable','Fastest for big files','M4 8H42'],['wifi','Wi-Fi','Any shared network, or your hotspot','M4 8Q23 36 42 8']];
function linkMenu(){
if(!S.linkMenu) return '';
return '<div class="dm-menu" role="menu" style="left:44px;top:116px">'+MODES.map(function(o){
return '<button role="menuitemradio" aria-checked="'+(S.mode===o[0])+'" data-act="link" data-v="'+o[0]+'"><svg width="46" height="28" viewBox="0 0 46 28" fill="none" stroke-linecap="round" aria-hidden="true"><path d="'+o[3]+'" stroke="'+C.coral+'" stroke-width="2.8"/><path d="M4 5V23M42 5V23" stroke="'+C.ink+'" stroke-width="3.4"/></svg><span><b>'+o[1]+'</b><small>'+o[2]+'</small></span></button>';
}).join('')+'<hr><button role="menuitem" data-act="tab" data-v="connection">'+ic('gear',16)+'<b>Connection settings…</b></button></div>';
}
function tool(b){return '<button class="dm-tool'+(b[3]?' on':'')+'" data-act="'+b[2]+'"'+(b[4]?' data-v="'+b[4]+'"':'')+'><span class="c">'+ic(b[1],17)+'</span>'+b[0]+'</button>';}
function row(t,items){return '<span class="dm-rl">'+t+'</span>'+items.map(tool).join('')+(items.length<4?'<span></span>':'');}
function recTime(){return Math.floor(S.rec/60)+':'+('0'+S.rec%60).slice(-2);}
function berth(){
var pw=110,px=94,py=128,out='';
out += '<div class="dm-bname"><b class="dm-disp">'+esc(NAME)+'</b><span>71%, charging</span></div><div class="dm-peg"><i></i></div>';
out += rope([268,40],[px+pw/2,py-2]);
out += '<button class="dm-pill dm-linkpill'+(link()?'':' wait')+'" data-act="linkmenu" aria-haspopup="menu" aria-expanded="'+S.linkMenu+'" aria-label="Connection: '+linkName()+'">'+linkName()+ic('down',12,2.4)+'</button>';
if(S.mirror&&!S.float) out += '<button class="dm-dock" data-act="mirror" style="left:'+px+'px;top:'+py+'px;width:'+pw+'px;height:'+Math.round(pw*2.21875)+'px"><b class="dm-disp">On your desktop</b><small>Click to put it back</small></button>';
else out += '<button class="dm-phonebtn'+(S.ring?' dm-shake':'')+'" data-act="mirror" aria-label="Mirror phone" style="left:'+px+'px;top:'+py+'px">'+phone(pw)+(S.flash?'<i class="dm-flash"></i>':'')+'</button>'+(S.ring?'<i class="dm-wave" style="left:'+(px-50)+'px;top:'+(py+20)+'px;width:210px;height:210px"></i>':'');
out += '<button class="dm-big dm-disp dm-mirrorbtn" data-act="mirror">'+(S.mirror?'Put phone back':'Mirror phone')+'</button>';
out += '<div class="dm-rows">'+row('To phone:',[['File','file','sendfile'],['Clipboard','clip','sendclip'],[S.ring?'Stop':'Ring','bell','ring',S.ring]]) +
row('From phone:',[['Screenshot','shot','shot'],[S.rec>=0?recTime():'Record','rec','rec',S.rec>=0],['Photo','photo','capture',false,'photo'],['Scan','scan','capture',false,'scan']])+'</div>';
out += '<div class="dm-bsound"><div class="lbl">Play phone sound on</div>'+seg('route',S.route,['Phone','Mac','Both'])+vol()+'</div>';
return out+linkMenu();
}
function thumbs(){
var th=[['Harbour at dusk','Photo, 1:12 PM',harbour('430 470 460 310'),1.5],['Trip plan','PDF, 12:40 PM','<div class="dm-doc"><i style="width:55%;height:6px;background:#0E3B46"></i><i style="width:40%;height:4px;background:#C06E66"></i><i style="height:22px;background:#8AC0C1"></i><i style="width:80%"></i><i style="width:70%"></i></div>',.75],['Bay at noon','Video, 12:31 PM',harbour('860 300 620 390',true)+'<span class="badge">▶ 0:24</span>',1.5],['Low sun','Photo, 11:05 AM',harbour('690 330 230 290'),.85],['Pier','Photo, 10:47 AM',harbour('520 380 300 300',true),.85]];
return '<div class="dm-thumbs">'+th.map(function(t,i){return '<button class="dm-th" data-act="openfile" data-v="'+i+'" style="flex:'+t[3]+'"><div class="im">'+t[2]+'</div><b>'+t[0]+'</b><small>'+t[1]+'</small></button>';}).join('')+'</div>';
}
var TRY=[['Mirror your phone','See it and use it in a Mac window'],['Send a file to the phone','Or right-click in Finder: Send to Phone with Moorway'],['Bring your photos over','Back up new camera photos'],['Turn on notifications','Phone alerts on your Mac']];
var NOTES=[['Chat','Running 5 minutes late, save me a seat','1:10 PM','#7FD8C4'],['Calendar','Stand-up in 15 minutes','12:45 PM','#F4EACB'],['Weather','Rain expected after 6 PM','11:30 AM','#B7DCD7']];
function home(){
var left='',right='';
if(!S.tryHidden) left += card('Things to try','<button class="dm-pill sm" data-act="tryhide">Hide</button>',TRY.map(function(t,i){return '<button class="dm-try'+(S.tried[i]?' done':'')+'" data-act="trythis" data-v="'+i+'"><span class="ck">'+(S.tried[i]?ic('ok',12,2.6):'')+'</span><span><b>'+t[0]+'</b><small>'+t[1]+'</small></span></button>';}).join(''));
left += card('Copied text',S.clips.length?'<button class="dm-pill sm" data-act="clear">Clear</button>':'',S.clips.length?S.clips.slice(0,4).map(function(c,i){return '<div class="dm-clip"><em>'+c[0]+'</em><span>'+esc(c[1])+'</span><button class="dm-pill sm" data-act="copytext" data-v="'+i+'">Copy</button></div>';}).join(''):'<p>Copied text on Mac or Android appears here.</p>');
right += card('Login codes','<button class="dm-pill sm" data-act="simcode">Simulate a code</button>',S.codes.slice(0,2).map(function(c,i){return '<div class="dm-clip"><em>'+c[0]+'</em><span class="dm-otp" title="'+c[2]+'">'+c[1]+'</span><button class="dm-pill sm" data-act="copycode" data-v="'+i+'">Copy</button></div>';}).join('')+'<p class="dm-fine">'+(S.gen.codes?'Copied to the Mac clipboard as they arrive. Never kept in Copied text.':'Auto-copy is off in Settings → General.')+'</p>');
right += card('Notifications','',NOTES.map(function(n){return '<div class="dm-note"><i style="background:'+n[3]+'">'+n[0][0]+'</i><span><b>'+n[0]+'</b><small>'+esc(n[1])+'</small></span><small>'+n[2]+'</small></div>';}).join(''));
return '<h4 class="dm-disp dm-h4">New on your phone</h4>'+thumbs()+'<div class="dm-cols"><div>'+left+'</div><div>'+right+'</div></div>';
}
/* A QR-looking pattern for the mock pairing card. Not a real code: it encodes nothing. */
function qr(){
var d='';
function fin(x,y){d+='M'+x+' '+y+'h7v7h-7zM'+(x+1)+' '+(y+1)+'v5h5v-5zM'+(x+2)+' '+(y+2)+'h3v3h-3z';}
fin(0,0);fin(18,0);fin(0,18);
for(var y=0;y<25;y++) for(var x=0;x<25;x++){
if((x<8&&y<8)||(x>16&&y<8)||(x<8&&y>16)) continue;
if((x*37+y*61+x*y*13)%7<3) d+='M'+x+' '+y+'h1v1h-1z';
}
return '<svg class="dm-qr" width="112" height="112" viewBox="-2 -2 29 29" aria-label="Sample QR code"><rect x="-2" y="-2" width="29" height="29" rx="2" fill="#fff"/><path d="'+d+'" fill="#082A31" fill-rule="evenodd"/></svg>';
}
function conn(){
var l=link(),missing=S.phones.length<PHONES.length;
return '<h3 class="dm-disp">Connection</h3><p class="dm-sub">How your phone reaches this Mac. Switch whenever you like, there is no need to pair again.</p>' +
'<div class="dm-modes" role="radiogroup" aria-label="Connection mode">'+MODES.map(function(m){return '<button class="dm-mode" role="radio" aria-checked="'+(S.mode===m[0])+'" data-act="link" data-v="'+m[0]+'"><b>'+m[1]+'</b><small>'+m[2]+'</small></button>';}).join('')+'</div>' +
'<h4 class="dm-disp dm-h4">Phones</h4>'+S.phones.map(function(p){
if(S.forget===p.id) return '<div class="dm-prow confirm"><span class="t"><b>Forget '+esc(p.name)+'?</b><small>Removes its key. It will need a pairing code again.</small></span><button class="dm-pill sm" data-act="forgetno">Cancel</button><button class="dm-pill sm danger" data-act="forgetyes" data-v="'+p.id+'">Forget phone</button></div>';
var now=p.id==='nord',d=now?(l?'Files and mirroring · '+(l==='cable'?'Cable':'Wi-Fi')+', connected now':'Waiting for cable'):p.d;
return '<div class="dm-prow"><span class="ic'+(now&&l?' on':'')+'">'+ic('phone',18)+'</span><span class="t"><b>'+esc(p.name)+'</b><small>'+d+'</small></span>'+enc()+'<button class="dm-pill sm" data-act="forget" data-v="'+p.id+'">Forget</button></div>';
}).join('')+(S.phones.length?'':'<p class="dm-fine">No phones paired. Add one below.</p>') +
'<div class="dm-card dm-add">'+qr()+'<div><h4 class="dm-disp">Add a phone</h4><p>Scan this with your phone\'s camera, or type these six digits in Moorway on your phone:</p><div class="dm-code">482 915</div><small>Sample code for this demo. Moorway makes a fresh one on your Mac.</small>'+(missing?'<div><button class="dm-pill sm cta" data-act="repair">Pair the sample phones again</button></div>':'')+'</div></div>' +
'<p class="dm-fine">'+ic('lock',12,2)+' The link to Moorway on your phone is end-to-end encrypted with AES-256-GCM. Wi-Fi debugging for files and mirroring (ADB port 5555) isn\'t encrypted, so use it on networks you trust.</p>';
}
var FOLDERS=[['Camera','photo','1,284','9.2 GB','1:12 PM'],['Downloads','dl','63','1.4 GB','12:40 PM'],['Screenshots','shot','218','310 MB','11:48 AM'],['Documents','doc','41','96 MB','Yesterday'],['Music','music','512','3.8 GB','19 Dec'],['Recordings','mic','27','640 MB','14 Dec']];
var FILES=[['IMG_2041.jpg','IMG_2040.jpg','VID_2039.mp4','IMG_2038.jpg','IMG_2037.jpg','IMG_2036.jpg','IMG_2035.jpg','IMG_2034.jpg'],['Trip plan.pdf','Invoice-December.pdf','Boarding pass.pdf','Podcast episode 12.mp3','Offline map.zip','Recipe.docx'],['Screenshot_1148.png','Screenshot_1102.png','Screenshot_0931.png','Screenshot_0815.png'],['Lease.pdf','Notes.txt','Budget.xlsx','Passport scan.pdf'],['Harbour Song.mp3','Low Tide.flac','Mooring Lines.mp3'],['Voice memo 14 Dec.m4a','Lecture 3.m4a','Interview.m4a']];
function files(){
var f=S.folder,list=f>=0?FILES[f]:null;
var out='<div class="dm-crumbs"><button data-act="folder" data-v="-1">'+esc(NAME)+'</button>'+ic('right',11,2.4)+'<button data-act="folder" data-v="-1">Internal storage</button>'+(f>=0?ic('right',11,2.4)+'<b>'+FOLDERS[f][0]+'</b>':'') +
'<span class="sp"></span>'+(f>=0?'<button class="dm-pill cta" data-act="copy">'+ic('dl',14,2.2)+'Copy to Mac</button>':'<button class="dm-pill" data-act="sendfile">'+ic('file',14)+'Send a file</button>')+'</div>';
if(!list){
out += '<div class="dm-row h"><span class="n" style="font-weight:500">Name</span><span class="c">Items</span><span class="s">Size</span><span class="d">Changed</span></div>' +
FOLDERS.map(function(x,i){return '<button class="dm-row" data-act="folder" data-v="'+i+'"><span class="n">'+ic(x[1],18)+x[0]+'</span><span class="c">'+x[2]+'</span><span class="s">'+x[3]+'</span><span class="d">'+x[4]+'</span></button>';}).join('');
}else{
out += '<div class="dm-row h"><span class="n" style="font-weight:500">Name</span><span class="s">Size</span><span class="d">Changed</span></div>' +
list.map(function(n,i){return '<button class="dm-row sm'+(i===S.pick?' dm-sel':'')+'" data-act="pick" data-v="'+i+'"><span class="n">'+ic(f===0?(n.indexOf('VID')?'photo':'rec'):FOLDERS[f][1],15)+esc(n)+'</span><span class="s">'+(2+i%4)+'.'+(i*3%10)+' MB</span><span class="d">'+(i<3?'Today':'Yesterday')+'</span></button>';}).join('');
if(S.copy>=0&&S.copy<100) out += '<div class="dm-xfer"><div><b>Copying '+esc(list[S.pick])+'</b><small>Into Downloads, '+Math.max(1,Math.round((100-S.copy)/25))+' seconds left</small></div><div class="dm-prog"><i data-copyp style="width:'+S.copy+'%"></i></div><button class="dm-pill sm" data-act="copycancel">Cancel</button></div>';
}
return out+'<p class="dm-fine dm-tip">In Finder, right-click any file and choose <b>Send to Phone with Moorway</b>. If the phone is away, it waits in a queue and goes when the phone is back.</p>';
}
var VB=['430 470 460 310','690 330 230 290','860 300 620 390','520 380 300 300','760 420 260 260','600 250 420 420'];
function photos(){
var run=S.backup>=0&&S.backup<12,done=S.backup>=12,k=0;
var ctl=run?'<div class="dm-bk"><small>Backing up '+(S.backup+1)+' of 12</small><div class="dm-prog"><i style="width:'+S.backup/12*100+'%"></i></div><button class="dm-pill sm" data-act="backupstop">Stop</button></div>'
:'<button class="dm-pill cta" data-act="backup"'+(done?' disabled':'')+'>'+ic('backup',15)+(done?'All caught up':'Back up 12 new photos')+'</button>';
return '<div class="dm-phead"><h3 class="dm-disp">Photos</h3><span class="sp"></span>'+ctl+'</div><p class="dm-sub">1,284 on the phone · <span data-backed>'+S.backed.toLocaleString('en')+'</span> backed up to ~/Pictures/Moorway Backup, by year and month</p>' +
[['Today',6],['Yesterday',6],['22 Dec',4]].map(function(g){
var o='<h4 class="dm-day">'+g[0]+' <small>'+g[1]+' items</small></h4><div class="dm-grid">';
for(var i=0;i<g[1];i++,k++) o += '<button class="dm-ptile'+(S.photo===k?' on':'')+'" data-act="photo" data-v="'+k+'" aria-label="Photo '+(2041-k)+'">'+harbour(VB[(k*5)%6],k%4===1)+(k%5===2?'<span class="badge">▶ 0:'+(10+k)+'</span>':'')+'</button>';
return o+'</div>';
}).join('');
}
var APPS=[['Maps','com.example.maps','#8AC0C1'],['Notes','com.example.notes','#FFEBD3'],['Camera','com.example.camera','#FFB987'],['Music Player','com.example.music','#FF7D5E'],['Weather','com.example.weather','#B7DCD7'],['Calendar','com.example.calendar','#F4EACB'],['Chat','com.example.chat','#7FD8C4'],['Browser','com.example.browser','#C9E3D8']];
var SYS=[['Settings','com.android.settings'],['Phone','com.android.dialer'],['Contacts','com.android.contacts'],['Clock','com.android.deskclock']];
function apps(){
return '<h3 class="dm-disp">Apps</h3><p class="dm-sub">'+esc(NAME)+' · 8 apps. Click one to open it in the mirror.</p>'+APPS.map(function(a,i){
return '<div class="dm-app"><button class="o" data-act="openapp" data-v="'+i+'"><i style="background:'+a[2]+'">'+a[0][0]+'</i><span class="t"><b>'+a[0]+'</b><small>'+a[1]+' · v'+(2+i)+'.'+i+'.0</small></span></button>' +
'<button class="dm-more" data-act="appmenu" data-v="'+i+'" aria-label="More for '+a[0]+'" aria-haspopup="menu" aria-expanded="'+(S.appMenu===i)+'">⋯</button>' +
(S.appMenu===i?'<div class="dm-menu dm-amenu" role="menu"><button role="menuitem" data-act="appfloat" data-v="'+i+'">'+ic('float',16)+'Float</button><button role="menuitem" data-act="appdo" data-v="save">'+ic('dl',16)+'Save a copy</button><button role="menuitem" data-act="appdo" data-v="un">'+ic('phone',16)+'Uninstall…</button><button role="menuitem" data-act="appdo" data-v="info">'+ic('doc',16)+'Details</button></div>':'')+'</div>';
}).join('')+'<button class="dm-sys" data-act="sys" aria-expanded="'+S.sys+'">'+ic(S.sys?'down':'right',12,2.4)+'System ('+(20+SYS.length)+')</button>' +
(S.sys?SYS.map(function(a){return '<div class="dm-app sys"><span class="o"><i>'+a[0][0]+'</i><span class="t"><b>'+a[0]+'</b><small>'+a[1]+'</small></span></span></div>';}).join(''):'');
}
var PANES=[['saving','Saving'],['general','General'],['license','License'],['advanced','Advanced']];
function srow(t,d,ctl){return '<div class="dm-srow"><div class="t"><b>'+t+'</b>'+(d?'<small>'+d+'</small>':'')+'</div>'+ctl+'</div>';}
function hdr(t,d){return '<h3 class="dm-disp">'+t+'</h3>'+(d?'<p class="dm-sub">'+d+'</p>':'');}
function cyc(k,opts){return '<button class="dm-pill sm" data-act="cyc" data-v="'+k+'">'+opts[S[k]]+ic('down',11,2.4)+'</button>';}
function pane(){
var p=S.settings;
if(p==='saving') return hdr('Saving','Where things from your phone land on this Mac.')+[['Screenshots','~/Downloads'],['Recordings','~/Downloads'],['Photos and scans','~/Downloads'],['Files copied to this Mac','~/Downloads'],['Photo backup','~/Pictures/Moorway Backup']].map(function(r,i){return srow(r[0],'<code>'+r[1]+'</code>','<button class="dm-pill sm" data-act="change" data-v="'+i+'">Change…</button>');}).join('');
if(p==='general') return hdr('General','How Moorway behaves on this Mac.')+srow('Open when I log in','',check(S.gen.login,'gen','login','Open when I log in'))+srow('Keep in the menu bar','Moorway stays up there when you close this window.',check(S.gen.bar,'gen','bar','Keep in the menu bar'))+srow('Copy login codes','Codes from the phone\'s notifications go straight to the Mac clipboard.',check(S.gen.codes,'gen','codes','Copy login codes'))+srow('Phone notifications on the Mac','',check(S.gen.notes,'gen','notes','Phone notifications on the Mac'))+srow('Setup guide','Pairing and mirroring, one step at a time.','<button class="dm-pill sm" data-act="setup">Open</button>')+'<p class="dm-fine">Mirror shortcuts: hold ⌘ in the mirror window to see them.</p>';
if(p==='license') return hdr('License')+'<div class="dm-cream"><small>Free trial</small><div class="dm-disp">14 days left</div><p>Every feature is unlocked. After that, the Early Launch Price: <b>$7.99</b> once for a lifetime license on up to 2 Macs. It goes up to $14.99 after v1.0.</p><div class="r"><button class="dm-pill dark" data-act="buy">Buy for $7.99</button><button class="dm-pill ghost" data-act="havekey">I have a key</button></div></div>'+srow('Moving to a new Mac?','Deactivate this Mac here, then activate the same key on the new one.','<button class="dm-pill sm" disabled>Deactivate</button>');
return hdr('Advanced','Exact picture settings, pairing and connection details.')+srow('Picture size','Bigger is sharper, smaller is smoother over Wi-Fi.',cyc('size',['Automatic','1024p','1280p','1600p']))+srow('Frames per second','',cyc('fps',['Automatic','30','60']))+srow('Video format','H.265 uses less data; H.264 works on more phones.',seg('codec',S.codec,['H.265','H.264']))+srow('Turn phone screen off','Only the phone\'s panel turns off while mirroring.',check(S.adv.off,'adv','off','Turn phone screen off'))+srow('Compatibility video encoder','For custom ROMs whose own encoder fails. Moorway switches to it by itself when a phone needs it.',check(S.adv.compat,'adv','compat','Compatibility video encoder'))+srow('Borderless window','Hides the mirror\'s title bar and toolbar.',check(S.adv.border,'adv','border','Borderless window'))+srow('Encryption','The Moorway bridge is end-to-end AES-256-GCM. Wi-Fi debugging (port 5555) isn\'t encrypted.',enc());
}
function settings(){return '<div class="dm-set"><nav aria-label="Settings"><b class="dm-disp">Settings</b>'+PANES.map(function(p){return '<button data-act="pane" data-v="'+p[0]+'" aria-current="'+(S.settings===p[0])+'">'+p[1]+'</button>';}).join('')+'<button class="dm-pill sm" data-act="setdone">Done</button></nav><div class="dm-spane">'+pane()+'</div></div>';}
var CMD=[['Mirror phone','Action','mirror',''],['Send a file to the phone','Action','sendfile',''],['Camera','Folder on the phone','gofolder','0'],['Downloads','Folder on the phone','gofolder','1'],['Maps','App','openapp','0'],['Connection','Pairing, phones, Cable or Wi-Fi','tab','connection'],['Photo backup','Photos','tab','photos'],['Advanced settings','Size, FPS, encoder, encryption','pane','advanced'],['License','Settings','pane','license']];
function cmdRes(){var q=S.q.toLowerCase().trim(),r=CMD.filter(function(c){return !q||(c[0]+' '+c[1]).toLowerCase().indexOf(q)>=0;});
return r.length?r.map(function(c){return '<button data-act="'+c[2]+'" data-v="'+c[3]+'" data-cmd="1"><b>'+c[0]+'</b><small>'+c[1]+'</small></button>';}).join(''):'<p>No matches in this demo.</p>';}
function cmdk(){if(!S.cmdk) return '';return '<div class="dm-cmdbg" data-act="cmdkclose"></div><div class="dm-cmdk" role="dialog" aria-label="Search"><div class="in">'+ic('search',16,2.2)+'<input data-cmdk placeholder="Search files, apps, actions and settings" aria-label="Search files, apps, actions and settings"><kbd>esc</kbd></div><div class="res" data-cmdres>'+cmdRes()+'</div></div>';}
var TABS=[['home','Home'],['connection','Connection'],['files','Files'],['photos','Photos'],['apps','Apps']];
function mainWin(){
var body=S.settings?settings():{home:home,connection:conn,files:files,photos:photos,apps:apps}[S.tab](),t=S.toast;
return '<div class="dm-win dm-main"><div class="dm-lights"><i></i><i></i><i></i></div><div class="dm-berth">'+berth()+'</div><div class="dm-sheet"><div class="dm-top" role="tablist">' +
TABS.map(function(x){return '<button class="dm-tab dm-disp" role="tab" aria-selected="'+(!S.settings&&S.tab===x[0])+'" data-act="tab" data-v="'+x[0]+'">'+x[1]+'</button>';}).join('') +
'<button class="dm-search" data-act="cmdk">'+ic('search',14,2.2)+'Search<kbd>⌘K</kbd></button><button class="dm-gear" data-act="settings" aria-pressed="'+!!S.settings+'" aria-label="Settings">'+ic('gear',19,1.7)+'</button></div>' +
'<div class="dm-body">'+body+'</div><div class="dm-status'+(S.toastOn?' on':'')+'" role="status">'+mark(16)+'<b>'+esc(t.t)+'</b><small>'+esc(t.s)+'</small></div>'+cmdk()+'</div></div>';
}
function mirrorWin(){
if(!S.mirror) return '';
var w=S.float?180:270,a=S.app!=null?APPS[S.app]:null;
var scr=a?'<div class="dm-appscr" style="background:linear-gradient('+a[2]+',#174B57 70%)"><i style="background:'+a[2]+'">'+a[0][0]+'</i><b class="dm-disp">'+a[0]+'</b><small>Opened from your Mac</small></div>':null;
var T=[[S.float?'Put back':'Float','float','float',S.float],['Screenshot','shot','shot'],[S.rec>=0?recTime():'Record','rec','rec',S.rec>=0],['Screen off','scroff','scroff',S.screenOff]];
return '<div class="dm-win dm-mirror'+(S.float?' float':'')+'" style="left:'+S.mx+'px;top:'+S.my+'px;width:'+w+'px" data-mirror><div class="tb" data-drag><button data-act="mirror" aria-label="Put phone back"></button><i></i><i></i><span>'+esc(S.float?'Floating':NAME)+'</span></div>' +
'<div class="dm-mtb" role="toolbar" aria-label="Mirror toolbar">'+T.map(function(b){return '<button class="'+(b[3]?'on':'')+'" data-act="'+b[2]+'" title="'+b[0]+'" aria-pressed="'+!!b[3]+'">'+ic(b[1],16)+'<span>'+b[0]+'</span></button>';}).join('') +
'<button class="dots'+(S.more?' open':'')+'" data-act="more" title="More" aria-label="More" aria-haspopup="menu" aria-expanded="'+S.more+'">⋯</button></div>' +
'<div class="scrw">'+phone(w,scr)+'</div></div>'+moreMenu(w);
}
function moreMenu(w){
if(!S.more||!S.mirror) return '';
var Q=[['auto','Automatic'],['sharper','Sharper'],['smoother','Smoother']];
var X=[['onTop','Always on top',S.onTop],['border','Borderless window',S.adv.border],['recPreview','Preview while recording',S.recPreview],['reels','Arrow keys scroll Reels / Shorts',S.reels]];
return '<div class="dm-menu dm-mmenu" role="menu" style="left:'+Math.min(1012,S.mx+w-258)+'px;top:'+(S.my+28+(S.float?36:46))+'px"><p>Quality</p>' +
Q.map(function(q){return '<button role="menuitemradio" aria-checked="'+(S.quality===q[0])+'" data-act="quality" data-v="'+q[0]+'"><span class="tick">'+ic('ok',13,2.4)+'</span>'+q[1]+'</button>';}).join('')+'<hr>' +
X.map(function(x){return '<button role="menuitemcheckbox" aria-checked="'+x[2]+'" data-act="mopt" data-v="'+x[0]+'"><span class="tick">'+ic('ok',13,2.4)+'</span>'+x[1]+'</button>';}).join('')+'</div>';
}
function popover(){
if(!S.menu) return '';
var col=function(title,items,side){return '<div class="col" style="'+side+':10px"><p>'+title+'</p>'+items.map(function(b){return '<button data-act="'+b[2]+'"'+(b[3]?' data-v="'+b[3]+'"':'')+'>'+ic(b[1],16)+b[0]+'</button>';}).join('')+'</div>';};
var stg='<div class="stg"><div class="nm"><div class="dm-disp">'+esc(NAME)+'</div><div>71%, charging</div></div>' +
'<button class="dm-pill" style="position:absolute;right:12px;top:52px" data-act="linkmenu">'+linkName()+'</button>' +
col('To phone',[['File','file','sendfile'],['Clipboard','clip','sendclip'],[S.ring?'Stop':'Ring','bell','ring']],'left') +
col('From phone',[['Screenshot','shot','shot'],[S.rec>=0?recTime():'Record','rec','rec'],['Photo','photo','capture','photo'],['Scan','scan','capture','scan']],'right') +
(S.mirror&&!S.float?'<div class="dm-dock" style="left:120px;top:72px;width:100px;height:180px;font-size:12px">On your<br>desktop</div>':'<button class="dm-phonebtn" data-act="mirror" aria-label="Mirror phone" style="left:120px;top:72px">'+phone(82)+'</button>')+'</div>';
var t=S.toast;
return '<div class="dm-pop" role="dialog" aria-label="Moorway menu">'+stg+'<div class="dk"><div style="display:flex;gap:10px"><button class="dm-big dm-disp" data-act="mirror">'+(S.mirror?'Put phone back':'Mirror phone')+'</button><button class="dm-round'+(S.float&&S.mirror?' on':'')+'" data-act="float" aria-label="Float in a corner">'+ic('float',18)+'</button></div>' +
'<div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px"><b>Play phone sound on</b>'+seg('route',S.route,['Phone','Mac','Both'])+'</div><div style="margin-top:10px">'+vol()+'</div>' +
'<div class="dm-toast">'+mark(20)+'<div><b>'+esc(t.t)+'</b><small>'+esc(t.s)+'</small></div>'+(t.a?'<button class="dm-pill" style="background:none;box-shadow:none" data-act="noop">'+t.a+'</button>':'')+'<button class="dm-gear" data-act="settings" aria-label="Settings">'+ic('gear',17)+'</button></div></div></div>';
}
function droid(){
var l=link(),ti=S.droid?'':' tabindex="-1"';
return '<div class="dm-droid'+(S.droid?'':' off')+'" aria-hidden="'+!S.droid+'"><div class="scr"><div class="hd"><div style="display:flex;align-items:flex-start"><div style="flex:1"><div class="dm-disp" style="font-size:20px">Your Mac</div><div style="color:var(--ink2);font-size:11.5px">'+(l?'Connected '+(l==='cable'?'by cable':'over Wi-Fi'):'Waiting for the cable')+'</div></div>' +
'<button class="dm-pill'+(S.macRing?' on':'')+'" style="height:26px;font-size:11.5px;padding:0 9px" data-act="ringmac"'+ti+'>'+ic('spk',13)+(S.macRing?'Stop':'Ring Mac')+'</button></div>' +
'<div class="lap"><div>'+harbour('420 150 990 640')+'</div></div><i class="lapb"></i></div>' +
'<div class="bd"><b>Send to Mac</b><div style="display:flex;gap:6px;margin:8px 0 10px">'+VB.slice(0,3).map(function(v,i){return '<button data-act="sendphoto" style="flex:1;height:58px;border-radius:12px;overflow:hidden"'+ti+' aria-label="Send photo '+(i+1)+' to the Mac">'+harbour(v,i===2)+'</button>';}).join('')+'</div>' +
'<b>Play media on</b><div style="margin:6px 0 10px">'+seg('route',S.route,['Phone','Mac','Both'])+'</div>'+vol()+'</div>' +
'<div class="nav"><b>Home</b><span>Trackpad</span><span>Alerts</span><span>Actions</span></div></div></div>';
}
function stage(){
var b=S.banner;
return '<div class="dm-wall">'+harbour('0 0 1600 1000')+'</div>' +
'<div class="dm-bar"><b>Moorway</b><span>File</span><span>Edit</span><span>View</span><span>Window</span><span>Help</span><span class="sp"></span><button class="dm-mbtn'+(S.menuSeen?'':' invite')+'" data-act="menu" aria-expanded="'+S.menu+'" aria-label="Moorway menu, '+linkName()+'">'+mark(17)+'</button><span>'+day()+' <span data-clock>'+clock()+'</span></span></div>' +
mainWin()+mirrorWin()+popover()+droid() +
(b?'<div class="dm-banner" role="status">'+mark(22)+'<div><b>'+esc(b[0])+'</b><small>'+esc(b[1])+'</small></div></div>':'') +
(S.macRing?'<div class="dm-macring"></div>':'') +
'<div class="dm-hint"><button data-act="mirror">'+(S.mirror?'Put phone back':'Mirror phone')+'</button><i></i><button data-act="cable">'+(S.cable?'Unplug the cable':'Plug in a cable')+'</button><i></i><button data-act="routecycle">Route audio</button><i></i><button data-act="menu">Open menu bar</button></div>' +
'<button class="dm-pill dm-droidbtn" data-act="droid" aria-pressed="'+S.droid+'">'+(S.droid?'Hide':'Show')+' Android Companion</button>';
}
var frame,st,kb=false;
function render(){
var a=document.activeElement,act=kb&&a&&st.contains(a)&&a.dataset.act;
var zone=act&&a.closest('.dm-pop,.dm-droid,.dm-mirror,.dm-berth,.dm-sheet,.dm-bar,.dm-hint');
var zc=zone?'.'+[].filter.call(zone.classList,function(c){return /^dm-(pop|droid|mirror|berth|sheet|bar|hint)$/.test(c);})[0]+' ':'';
st.innerHTML=stage();
if(act){
var q='[data-act="'+act+'"]'+(a.dataset.v?'[data-v="'+a.dataset.v+'"]':'');
var n=st.querySelector(zc+q)||st.querySelector(q);
if(n) n.focus({preventScroll:true});
}
var inp=S.cmdk&&st.querySelector('[data-cmdk]');
if(inp){inp.value=S.q;if(!act) inp.focus({preventScroll:true});}
}
var toastTimer,bannerTimer;
function toast(t,s,a){S.toast={t:t,s:s||'',a:a||null};S.toastOn=true;clearTimeout(toastTimer);toastTimer=setTimeout(function(){S.toastOn=false;var n=st.querySelector('.dm-status');if(n) n.classList.remove('on');},2800);}
function banner(t,s){S.banner=[t,s];clearTimeout(bannerTimer);bannerTimer=setTimeout(function(){S.banner=null;render();},3600);}
var timers={};
function every(name,ms,fn){clearInterval(timers[name]);timers[name]=setInterval(fn,ms);}
function stop(name){clearInterval(timers[name]);}
function home2mirror(){S.mx=968;S.my=52;}
var A={
menu:function(){S.menu=!S.menu;S.menuSeen=true;S.linkMenu=false;},
linkmenu:function(){S.linkMenu=!S.linkMenu;},
link:function(v){S.linkMenu=false;S.mode=v;var l=link();toast(l?'Connected '+(l==='cable'?'by cable':'over Wi-Fi'):'Waiting for a cable',l?'Mode: '+MODES.filter(function(m){return m[0]===v;})[0][1]:'Plug the phone in, or pick Wi-Fi or Automatic');relink();return false;},
cable:function(){S.cable=!S.cable;toast(S.cable?'Cable plugged in':'Cable unplugged',S.mode==='wifi'?'Still on Wi-Fi, as you picked':'');relink();return false;},
tab:function(v){S.tab=v;S.settings=null;S.folder=-1;},
settings:function(){S.settings=S.settings?null:'saving';S.menu=false;},
pane:function(v){S.settings=v;},
setdone:function(){S.settings=null;},
mirror:function(){S.mirror=!S.mirror;S.more=false;if(!S.mirror){S.float=false;S.app=null;S.screenOff=false;}else home2mirror();toast(S.mirror?'Mirroring your phone':'Phone is back',S.mirror?'Drag the window anywhere':'Mirror window closed');},
float:function(){if(!S.mirror){S.mirror=true;S.float=true;}else S.float=!S.float;if(S.float){S.mx=1086;S.my=40;toast('Floating in a corner','Stays on top while you work');}else home2mirror();},
more:function(){S.more=!S.more;},
quality:function(v){S.quality=v;toast('Quality: '+cap(v),v==='auto'?'Moorway picks for the connection':'Applies when the mirror restarts');},
mopt:function(v){if(v==='border'){S.adv.border=!S.adv.border;toast('Borderless window '+(S.adv.border?'on':'off'),'Changes apply when the mirror restarts');}else S[v]=!S[v];},
scroff:function(){S.screenOff=!S.screenOff;toast(S.screenOff?'Phone screen off':'Phone screen on',S.screenOff?'The mirror keeps working. Wake it here, not with Power':'');},
openapp:function(v){S.app=+v;S.mirror=true;S.float=false;home2mirror();toast('Opened '+APPS[v][0]+' in the mirror','On your phone and on this Mac');},
appmenu:function(v){S.appMenu=S.appMenu===+v?-1:+v;},
appfloat:function(v){A.openapp(v);S.float=true;S.mx=1086;S.my=40;},
appdo:function(v){toast({save:'Saving a copy of the app',un:'Uninstall asks on the phone first',info:'App details'}[v],{save:'Into Downloads on this Mac',un:'Nothing is removed in this demo',info:'Version, size and permissions'}[v]);},
sys:function(){S.sys=!S.sys;},
route:function(v){S.route=v;toast('Phone sound plays on '+cap(v),v==='phone'?'Sound stays on the phone':'Streaming to this Mac');},
routecycle:function(){A.route({phone:'mac',mac:'both',both:'phone'}[S.route]);},
shot:function(){S.flash=true;toast('Screenshot copied','Also saved in Downloads','Show');setTimeout(function(){S.flash=false;render();},520);},
rec:function(){
if(S.rec>=0){stop('rec');S.rec=-1;toast('Recording saved','In Downloads','Show');return;}
S.rec=0;toast('Recording your phone','Sound included','Stop');every('rec',1000,function(){S.rec++;render();});
},
ring:function(){S.ring=!S.ring;S.ring?toast('Ringing your phone','Even if it is on silent','Stop'):toast('Phone found','Ringing stopped');},
ringmac:function(){S.macRing=!S.macRing;if(S.macRing){banner('Your phone is ringing this Mac','Tap Stop on the phone, or wait');setTimeout(function(){if(S.macRing){S.macRing=false;render();}},4000);}},
sendfile:function(){toast('Sending Trip plan.pdf','You can close this','Cancel');setTimeout(function(){toast('Trip plan.pdf sent','In Downloads on your phone','Show');render();},1500);},
sendclip:function(){toast('Clipboard sent','Ready to paste on your phone');},
capture:function(v){toast(v==='scan'?'Scanner is open on your phone':'Camera is open on your phone','The result lands where your cursor is','Cancel');},
sendphoto:function(){banner('Photo received from your phone','Saved in Downloads');toast('Photo received','Saved in Downloads','Show');},
backup:function(){
if(S.backup>=12) return;
S.backup=0;toast('Backing up photos','You can close this','Stop');
every('backup',280,function(){S.backup++;S.backed++;if(S.backup>=12){stop('backup');toast('Backup finished','12 new photos saved');}render();});
},
backupstop:function(){stop('backup');S.backup=-1;},
folder:function(v){S.folder=+v;S.pick=0;S.copy=-1;stop('copy');},
gofolder:function(v){S.tab='files';S.settings=null;A.folder(v);},
openfile:function(v){A.gofolder(0);S.pick=Math.min(+v,7);},
pick:function(v){S.pick=+v;},
copy:function(){
if(S.copy>=0&&S.copy<100) return;
var name=FILES[S.folder][S.pick];
S.copy=0;every('copy',120,function(){
S.copy=Math.min(100,S.copy+4);var bar=st.querySelector('[data-copyp]');
if(S.copy>=100){stop('copy');toast(name+' copied','Into Downloads on this Mac','Show in Finder');render();}else if(bar) bar.style.width=S.copy+'%';else render();
});
},
copycancel:function(){stop('copy');S.copy=-1;},
photo:function(v){S.photo=+v;toast('IMG_'+(2041-v)+'.jpg','Space for Quick Look, or Copy to Mac');},
trythis:function(v){S.tried[v]=true;[A.mirror,A.sendfile,function(){S.tab='photos';},function(){S.settings='general';}][v]();},
tryhide:function(){S.tryHidden=true;},
clear:function(){S.clips=[];toast('Copied text cleared');},
copytext:function(v){toast('Copied to the Mac clipboard',S.clips[v][1]);},
copycode:function(v){toast('Code copied',S.codes[v][1]);},
simcode:function(){S.codes.unshift(['Bank','314 159','now']);S.gen.codes?banner('Login code 314 159 copied','Sample code from the phone\'s notifications'):banner('Bank','Your sample code is 314 159');},
forget:function(v){S.forget=v;},
forgetno:function(){S.forget=null;},
forgetyes:function(v){var p=S.phones.filter(function(x){return x.id===v;})[0];S.phones=S.phones.filter(function(x){return x.id!==v;});S.forget=null;banner(p.name+' forgotten','Its key is removed and the pairing code renewed');},
repair:function(){S.phones=PHONES.slice();banner('Paired again','In the app you scan the QR or type the code');},
gen:function(v){S.gen[v]=!S.gen[v];},
adv:function(v){S.adv[v]=!S.adv[v];},
cyc:function(v){S[v]=(S[v]+1)%(v==='size'?4:3);},
codec:function(v){S.codec=v;},
change:function(){toast('Choose a folder','In the app this opens a Finder picker');},
setup:function(){toast('Setup guide','Walks through pairing and mirroring again');},
buy:function(){banner('Buying happens inside Moorway','Settings → License → Buy opens the secure checkout');},
havekey:function(){toast('Paste your key in the app','Settings → License, then Activate');},
cmdk:function(){S.cmdk=true;S.q='';},
cmdkclose:function(){},
droid:function(){S.droid=!S.droid;},
noop:function(){}
};
function closeMenus(){var o=S.linkMenu||S.more||S.appMenu>=0;S.linkMenu=false;S.more=false;S.appMenu=-1;return o;}
function onClick(e){
var b=e.target.closest('[data-act]');
if(!b||!st.contains(b)||b.disabled){if(!e.target.closest('.dm-menu')&&closeMenus()) render();return;}
var act=b.dataset.act;
if(act!=='linkmenu'&&act!=='link') S.linkMenu=false;
if(act!=='more'&&!b.closest('.dm-mmenu')) S.more=false;
if(act!=='appmenu'&&!b.closest('.dm-amenu')) S.appMenu=-1;
if(b.dataset.cmd||act==='cmdkclose') S.cmdk=false;
if(A[act]&&A[act](b.dataset.v)!==false) render();
}
function onInput(e){
if(e.target.matches('[data-cmdk]')){S.q=e.target.value;st.querySelector('[data-cmdres]').innerHTML=cmdRes();return;}
if(!e.target.matches('[data-vol]')) return;
S.vol=+e.target.value;
st.querySelectorAll('[data-voln]').forEach(function(n){n.textContent=S.vol;});
st.querySelectorAll('[data-volf]').forEach(function(n){n.style.width='calc(30px + (100% - 30px) * '+S.vol/100+')';});
st.querySelectorAll('[data-vol]').forEach(function(n){if(n!==e.target) n.value=S.vol;});
}
var drag=null;
function onDown(e){
kb=false;
var h=e.target.closest('[data-drag]');
if(!h||e.target.closest('button')) return;
if(S.more){S.more=false;var m=st.querySelector('.dm-mmenu');if(m) m.remove();}
drag={win:h.closest('[data-mirror]'),x:e.clientX,y:e.clientY,mx:S.mx,my:S.my,sc:scale()};
h.setPointerCapture(e.pointerId);e.preventDefault();
}
function onMove(e){
if(!drag) return;
S.mx=Math.max(-100,Math.min(1180,drag.mx+(e.clientX-drag.x)/drag.sc));
S.my=Math.max(28,Math.min(740,drag.my+(e.clientY-drag.y)/drag.sc));
drag.win.style.left=S.mx+'px';drag.win.style.top=S.my+'px';
}
function onUp(){drag=null;}
function onKey(e){
kb=true;
if((e.metaKey||e.ctrlKey)&&e.key&&e.key.toLowerCase()==='k'){e.preventDefault();S.cmdk=true;S.q='';render();return;}
if(e.key==='Enter'&&e.target.matches('[data-cmdk]')){var f=st.querySelector('[data-cmdres] button');if(f) f.click();return;}
if(e.key==='Escape'&&(S.cmdk||S.menu||closeMenus())){S.cmdk=false;S.menu=false;render();}
}
function scale(){return frame.clientWidth/1280;}
function fit(){st.style.transform='scale('+scale()+')';}
root.innerHTML='<div class="demo-head"><h2>Try Moorway live in your browser <span class="demo-live"><i></i>Interactive</span></h2><p>A clickable demo. Nothing here touches your devices.</p></div><div class="dm-frame"><div class="dm-stage" role="application" aria-label="Interactive Moorway desktop demo"></div></div>';
frame=root.querySelector('.dm-frame');st=root.querySelector('.dm-stage');
render();fit();
(window.ResizeObserver?new ResizeObserver(fit).observe(frame):addEventListener('resize',fit));
st.addEventListener('click',onClick);
st.addEventListener('input',onInput);
st.addEventListener('pointerdown',onDown);
st.addEventListener('pointermove',onMove);
st.addEventListener('pointerup',onUp);
st.addEventListener('keydown',onKey);
setInterval(function(){st.querySelectorAll('[data-clock]').forEach(function(n){n.textContent=clock();});},15000);
})();
