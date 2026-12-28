/* Moorway interactive demo:one state object drives every surface. Vanilla JS,no build step. */
(function(){
var root=document.getElementById('demo');
if(!root||!window.matchMedia) return;
var RM=matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('demo-ready');
var S={
link:'wifi',slack:1,mirror:false,float:false,app:null,mx:960,my:64,
route:'mac',vol:46,playing:true,tab:'files',browse:false,pick:1,copy:-1,
backup:-1,backed:1272,otp:true,clips:[['Mac','Meeting at 4, room 2B'],['Phone','moorway.pages.dev']],
menu:false,menuSeen:false,linkMenu:false,droid:false,ring:false,macRing:false,rec:-1,flash:false,
toast:{t:'Screenshot copied',s:'Also saved in Downloads',a:'Show'},banner:null
};
var NAME='OnePlus Nord';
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
gear:'M10.4 5.1L10.7 2.7L13.3 2.7L13.6 5.1L15.8 6L17.7 4.5L19.5 6.3L18 8.2L18.9 10.4L21.3 10.7L21.3 13.3L18.9 13.6L18 15.8L19.5 17.7L17.7 19.5L15.8 18L13.6 18.9L13.3 21.3L10.7 21.3L10.4 18.9L8.2 18L6.3 19.5L4.5 17.7L6 15.8L5.1 13.6L2.7 13.3L2.7 10.7L5.1 10.4L6 8.2L4.5 6.3L6.3 4.5L8.2 6ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
search:'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20',
down:'M6 9.5l6 6 6-6',right:'M9.5 6l6 6-6 6',back:'M14.5 6 8.5 12l6 6',
folder:'M3.5 7A1.5 1.5 0 0 1 5 5.5h4.5l2 2.5H19a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z',
dl:'M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14',doc:'M6 4h9l4 4v12H6zM14.5 4v4.5H19M9 13h6M9 16.5h4',
music:'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
mic:'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM6.5 11.5a5.5 5.5 0 0 0 11 0M12 17v3.5',
spk:'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.5a8 8 0 0 1 0 11',
laptop:'M5 6h14v9H5zM3 18h18'
};
var F={prev:'M11.5 7v10L4.5 12zM19.5 7v10l-7-5z',next:'M12.5 7v10l7-5zM4.5 7v10l7-5z',pause:'M8 6h2.5v12H8zM13.5 6H16v12h-2.5z',play:'M8 5.5v13l10-6.5z'};
function ic(n,s,w){return '<svg width="'+(s||18)+'" height="'+(s||18)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+I[n]+'"/></svg>';}
function fi(n,s){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+F[n]+'"/></svg>';}
function mark(s){var r=S.link==='cable'?'M4.5 6H19.5':'M4.5 6Q12 20.5 19.5 6';return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M4.5 5.5V19.5M19.5 5.5V19.5"/><path d="'+r+'"/></svg>';}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var DUSK=['#143F4A','#1D4B56','#38545F','#75606A','#C06E66','#F18C68','#FFB987','#FFEBCF','#2A5862','#0F3641','#1A525D','#13444F','#FFD3A6','#FFF3E2','#FF7D5E','#E3CDB4'];
var DAY=['#A9D5D3','#B7DCD7','#C9E3D8','#DFEAD6','#F4EACB','#FFDDB0','#FFC68C','#FFF8E8','#7FB5B5','#3F868C','#6FB3B6','#5AA2A7','#FFF1D8','#FFFFFF','#E4512F','#D7E6E2'];
function harbour(vb,day,cls){
var p=day?DAY:DUSK,r=[980,770,580,415,280,172,92],o='';
for(var i=0;i<7;i++) o += '<circle cx="800" cy="610" r="'+r[i]+'" fill="'+p[i+1]+'"/>';
return '<svg class="'+(cls||'')+'" viewBox="'+vb+'" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true"><rect x="-900" y="-700" width="3400" height="1400" fill="'+p[0]+'"/>'+o +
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
function phone(w,screen){
var inner=screen||(harbour('556 30 490 1132')+'<div class="dm-pclk dm-disp"><div>'+day()+'</div><b data-clock>'+clock()+'</b></div><div class="dm-papps">'+Array(9).join('<i></i>')+'</div><div class="dm-pdock">'+Array(5).join('<i></i>')+'</div>');
return '<div style="width:'+w+'px;height:'+(w*2.21875)+'px"><div class="dm-ph" style="transform:scale('+w/320+')"><div class="dm-pscr">'+inner+'<i class="dm-pcam"></i></div></div></div>';
}
function ropeD(a,b,k){var len=Math.hypot(b[0]-a[0],b[1]-a[1]);return 'M'+a[0]+' '+a[1]+'Q'+(a[0]+b[0])/2+' '+((a[1]+b[1])/2+k*len*0.21).toFixed(1)+' '+b[0]+' '+b[1];}
function rope(id,a,b,w,h){
var d=ropeD(a,b,S.slack);
return '<svg width="'+w+'" height="'+h+'" style="position:absolute;left:0;top:0;pointer-events:none;overflow:visible" aria-hidden="true" data-rope="'+id+'" data-a="'+a+'" data-b="'+b+'">' +
'<path d="'+d+'" stroke="#021417" stroke-opacity=".3" stroke-width="5" fill="none" transform="translate(-3 8)"/><path d="'+d+'" stroke="'+C.coral+'" stroke-width="4.4" fill="none" stroke-linecap="round"/>' +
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
function seg(act,val,opts){return '<div class="dm-seg" role="group">'+opts.map(function(o){return '<button data-act="'+act+'" data-v="'+o.toLowerCase()+'" aria-pressed="'+(val===o.toLowerCase())+'">'+o+'</button>';}).join('')+'</div>';}
function media(sz){
return '<div class="dm-media"><button class="k" data-act="noop" aria-label="Previous track">'+fi('prev',18)+'</button><button class="k" data-act="play" aria-label="Play or pause">'+fi(S.playing?'pause':'play',20)+'</button><button class="k" data-act="noop" aria-label="Next track">'+fi('next',18)+'</button>' +
'<div class="dm-vol"><div class="f" data-volf style="width:calc(34px + (100% - 34px) * '+S.vol/100+')"></div>'+ic('spk',17)+'<span data-voln>'+S.vol+'</span><input type="range" min="0" max="100" value="'+S.vol+'" data-vol aria-label="Phone volume"></div></div>';
}
function sound(){return '<div class="dm-sound"><div class="lbl">Play phone sound on</div>'+seg('route',S.route,['Phone','Mac','Both'])+'<div style="height:9px"></div>'+media()+'</div>';}
var linkName=function(){return S.link==='cable'?'Cable':'Wi-Fi';};
function linkMenu(x,y){
if(!S.linkMenu) return '';
var m=[['cable','Cable','Fastest for big files','M4 8H42'],['wifi','Wi-Fi','Any shared network, or your hotspot','M4 8Q23 36 42 8']];
return '<div class="dm-menu" role="menu" style="left:'+x+'px;top:'+y+'px">'+m.map(function(o){
return '<button role="menuitemradio" aria-checked="'+(S.link===o[0])+'" data-act="link" data-v="'+o[0]+'"><svg width="46" height="28" viewBox="0 0 46 28" fill="none" stroke-linecap="round" aria-hidden="true"><path d="'+o[3]+'" stroke="'+C.coral+'" stroke-width="2.8"/><path d="M4 5V23M42 5V23" stroke="'+C.ink+'" stroke-width="3.4"/></svg><span><b>'+o[1]+'</b><small>'+o[2]+'</small></span></button>';
}).join('')+'<hr><button role="menuitem" data-act="settings">'+ic('gear',16)+'<b>Connection settings…</b></button></div>';
}
function berth(){
var pw=150,px=59,py=150,out='';
out += '<div style="position:absolute;left:22px;top:38px"><div class="dm-disp" style="font-size:22px">'+NAME+'</div><div style="color:var(--ink2)">71%, charging</div></div>';
out += '<div style="position:absolute;left:232px;top:28px;width:13px;height:64px;border-radius:7px;background:var(--cream)"><i style="position:absolute;left:-2px;top:18px;width:17px;height:6px;background:var(--coral)"></i></div>';
out += rope('berth',[238,40],[px+pw/2,py-2],286,706);
out += '<button class="dm-pill" style="position:absolute;right:30px;top:102px" data-act="linkmenu" aria-haspopup="menu" aria-expanded="'+S.linkMenu+'">'+linkName()+ic('down',12,2.4)+'</button>';
if(S.mirror&&!S.float) out += '<button class="dm-dock" data-act="mirror" style="left:'+px+'px;top:'+py+'px;width:'+pw+'px;height:'+pw*710/320+'px"><b class="dm-disp" style="font-size:14px">On your desktop</b><small>Click to put it back</small></button>';
else out += '<button class="dm-phonebtn '+(S.ring?'dm-shake':'')+'" data-act="mirror" aria-label="Mirror phone" style="left:'+px+'px;top:'+py+'px">'+phone(pw)+(S.flash?'<i class="dm-flash"></i>':'')+'</button>'+(S.ring?'<i class="dm-wave" style="left:'+(px-40)+'px;top:'+(py+60)+'px;width:230px;height:230px"></i>':'');
out += '<div style="position:absolute;left:22px;right:40px;top:500px">'+sound()+'</div>';
var t=[['Screenshot','shot','shot',false],[S.rec>=0?recTime():'Record','rec','rec',S.rec>=0],['Float','float','float',S.float&&S.mirror],[S.ring?'Stop':'Ring','bell','ring',S.ring]];
out += '<div class="dm-tools">'+t.map(function(b){return '<button class="dm-tool'+(b[3]?' on':'')+'" data-act="'+b[2]+'"><span class="c">'+ic(b[1],19)+'</span>'+b[0]+'</button>';}).join('')+'</div>';
return out+linkMenu(20,136);
}
function recTime(){return Math.floor(S.rec/60)+':'+('0'+S.rec % 60).slice(-2);}
var FOLDERS=[['Camera','photo','1,284','9.2 GB','1:12 PM'],['Downloads','dl','63','1.4 GB','12:40 PM'],['Screenshots','shot','218','310 MB','11:48 AM'],['Documents','doc','41','96 MB','Yesterday'],['Music','music','512','3.8 GB','19 Dec'],['Recordings','mic','27','640 MB','14 Dec']];
var CAM=['IMG_2041.jpg','IMG_2040.jpg','VID_2039.mp4','IMG_2038.jpg','IMG_2037.jpg','IMG_2036.jpg','IMG_2035.jpg','IMG_2034.jpg','IMG_2033.jpg'];
function files(){
if(S.browse){
var mac=['Trip plan.pdf','Invoice-December.pdf','Harbour.heic','notes.txt'].concat(S.copy>=100?[CAM[S.pick]]:[]);
return '<button class="dm-pill" data-act="browse">'+ic('back',14,2.2)+'Overview</button>' +
'<button class="dm-pill cta" style="float:right" data-act="copy">'+ic('dl',14,2.2)+' Copy to Mac</button><div style="height:14px"></div>' +
'<div class="dm-panes"><div class="dm-pane"><div class="ph">Mac · Downloads</div>'+mac.map(function(n){return '<div class="dm-row"><span class="n" style="font-weight:500">'+ic('file',15)+esc(n)+'</span></div>';}).join('')+'</div>' +
'<div class="dm-pane"><div class="ph">Phone · DCIM / Camera</div>'+CAM.map(function(n,i){return '<button class="dm-row'+(i===S.pick?' dm-sel':'')+'" data-act="pick" data-v="'+i+'"><span class="n" style="font-weight:500">'+ic(n.indexOf('VID')?'photo':'rec',15)+n+'</span><span class="s">'+(2+i % 4)+'.'+(i*3 % 10)+' MB</span></button>';}).join('')+'</div></div>' +
(S.copy>=0&&S.copy<100?'<div class="dm-xfer" style="position:relative;left:0;right:0;margin-top:12px;bottom:auto"><div style="min-width:220px"><b>Copying '+CAM[S.pick]+' to this Mac</b><br><small style="color:var(--ink2)">Into Downloads, '+Math.max(1,Math.round((100-S.copy)/25))+' seconds left</small></div><div class="dm-prog"><i data-copyp style="width:'+S.copy+'%"></i></div><button class="dm-pill" data-act="copycancel">Cancel</button></div>':'');
}
var th=[['Harbour at dusk','Photo, 1:12 PM',harbour('430 470 460 310'),1.5],['Trip plan','PDF, 12:40 PM','<div style="height:100%;background:#FFF9EF;padding:12px"><i style="display:block;width:55%;height:6px;background:#0E3B46;border-radius:3px"></i><i style="display:block;width:40%;height:4px;margin-top:6px;background:#C06E66;border-radius:2px"></i><i style="display:block;height:30px;margin-top:8px;background:#8AC0C1;border-radius:3px"></i><i style="display:block;width:80%;height:3px;margin-top:8px;background:#BCCBC9"></i><i style="display:block;width:70%;height:3px;margin-top:6px;background:#BCCBC9"></i></div>',.75],['Bay at noon','Video, 12:31 PM',harbour('860 300 620 390',true)+'<span class="badge">▶ 0:24</span>',1.5],['Chat','Screenshot','<div style="height:100%;background:#0B2A33;padding:10px 8px"><i style="display:block;width:60%;height:14px;border-radius:7px;background:#1F5F69"></i><i style="display:block;width:60%;height:12px;margin:8px 0 0 30%;border-radius:6px;background:#FF7D5E"></i><i style="display:block;width:45%;height:12px;margin-top:8px;border-radius:6px;background:#1F5F69"></i><i style="display:block;width:65%;height:18px;margin:8px 0 0 25%;border-radius:7px;background:#FF7D5E"></i></div>',.6],['Low sun','Photo, 11:05 AM',harbour('690 330 230 290'),.85]];
return '<h3 class="dm-disp">New on your phone</h3><div class="dm-thumbs">'+th.map(function(t){return '<button class="dm-th" data-act="browse" style="flex:'+t[3]+'"><div class="im">'+t[2]+'</div><b>'+t[0]+'</b><small>'+t[1]+'</small></button>';}).join('')+'</div>' +
'<div style="display:flex;align-items:center;margin-bottom:4px"><h4 class="dm-disp" style="flex:1">Folders</h4><button class="dm-pill" data-act="browse">'+ic('folder',15)+'Browse everything'+ic('right',11,2.6)+'</button></div>' +
'<div class="dm-row h"><span class="n" style="font-weight:500">Name</span><span class="c">Items</span><span class="s">Size</span><span class="d">Changed</span></div>' +
FOLDERS.map(function(f){return '<button class="dm-row" data-act="browse"><span class="n">'+ic(f[1],18)+f[0]+'</span><span class="c">'+f[2]+'</span><span class="s">'+f[3]+'</span><span class="d">'+f[4]+'</span></button>';}).join('');
}
function photos(){
var run=S.backup>=0&&S.backup<12,done=S.backup>=12;
return '<h3 class="dm-disp">Photos</h3><div class="dm-card"><h4 class="dm-disp">Photo backup</h4><p>Copies new camera photos to ~/Pictures/Moorway Backup, sorted by year and month. Anything already backed up is skipped.</p>' +
'<div class="dm-stats"><div><b>1,284</b><span>on the phone</span></div><div><b>'+S.backed.toLocaleString('en')+'</b><span>backed up</span></div><div><b>'+(done?0:12-Math.max(0,S.backup))+'</b><span>new</span></div></div>' +
(run?'<div style="display:flex;align-items:center;gap:14px"><div style="min-width:200px"><b>Backing up '+(S.backup+1)+' of 12</b><br><small style="color:var(--ink2)">IMG_'+(2030+S.backup)+'.jpg · 18.4 MB/s</small></div><div class="dm-prog"><i style="width:'+S.backup/12*100+'%"></i></div><button class="dm-pill" data-act="backupstop">Stop</button></div>'
:'<button class="dm-pill cta" data-act="backup"'+(done?' disabled style="opacity:.6"':'')+'>'+ic('backup',15)+(done?'All caught up':'Back up new photos')+'</button>')+'</div>' +
'<div class="dm-card"><h4 class="dm-disp">Recent backups</h4><p>Today · 12 photos · 214 MB<br>Yesterday · 31 photos · 602 MB</p></div>';
}
var APPS=[['Maps','com.example.maps','#8AC0C1'],['Notes','com.example.notes','#FFEBD3'],['Camera','com.example.camera','#FFB987'],['Music Player','com.example.music','#FF7D5E'],['Weather','com.example.weather','#B7DCD7'],['Calendar','com.example.calendar','#F4EACB'],['Chat','com.example.chat','#7FD8C4'],['Browser','com.example.browser','#C9E3D8']];
function apps(){
return '<h3 class="dm-disp">Apps</h3><p style="margin:-6px 0 10px;color:var(--ink2)">'+NAME+' · 8 user apps</p>'+APPS.map(function(a,i){
return '<div class="dm-app"><i style="background:'+a[2]+'">'+a[0][0]+'</i><div class="t"><b>'+a[0]+'</b><br><small>'+a[1]+' · v'+(2+i)+'.'+i+'.0</small></div><button class="dm-pill" data-act="openapp" data-v="'+i+'">Open in Mirror</button></div>';
}).join('');
}
function controls(){
return '<h3 class="dm-disp">Phone controls</h3><div class="dm-card"><h4 class="dm-disp" style="margin-bottom:10px">Media &amp; phone volume</h4>'+media()+'</div>' +
'<div class="dm-card"><div style="display:flex;align-items:center;gap:12px"><div style="flex:1"><h4 class="dm-disp">Clipboard &amp; OTP</h4><p>Copy one-time codes from phone messages straight to the Mac clipboard.</p></div>' +
'<span style="font-weight:600">Auto-copy OTP</span><button class="dm-switch" role="switch" aria-checked="'+S.otp+'" aria-label="Auto-copy OTP codes" data-act="otp"></button></div>' +
'<div style="margin:12px 0"><button class="dm-pill" data-act="simotp">'+ic('bell',14)+'Simulate incoming OTP</button></div>' +
'<div style="color:var(--ink2);font-size:12px;margin-bottom:2px">Clipboard history ('+S.clips.length+')</div>'+S.clips.slice(0,4).map(function(c){return '<div class="dm-clip"><em>'+c[0]+'</em>'+esc(c[1])+'</div>';}).join('')+'</div>';
}
function mainWin(){
var tabs=['files','photos','apps','controls'];
var body={files:files,photos:photos,apps:apps,controls:controls}[S.tab]();
return '<div class="dm-win dm-main"><div class="dm-lights"><i></i><i></i><i></i></div><div class="dm-berth">'+berth()+'</div><div class="dm-sheet"><div class="dm-top" role="tablist">' +
tabs.map(function(t){return '<button class="dm-tab dm-disp" role="tab" aria-selected="'+(S.tab===t)+'" data-act="tab" data-v="'+t+'">'+t[0].toUpperCase()+t.slice(1)+'</button>';}).join('') +
'<div class="dm-search">'+ic('search',14,2.2)+'Search the phone</div><button class="dm-gear" data-act="settings" aria-label="Settings">'+ic('gear',19,1.7)+'</button></div><div class="dm-body">'+body+'</div></div></div>';
}
function mirrorWin(){
if(!S.mirror) return '';
var w=S.float?180:250,a=S.app != null?APPS[S.app]:null;
var scr=a?'<div style="height:100%;background:linear-gradient('+a[2]+',#174B57 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#F1F8F6"><i style="width:84px;height:84px;border-radius:22px;background:'+a[2]+';display:grid;place-items:center;font:700 40px/1 sans-serif;color:#082A31;font-style:normal">'+a[0][0]+'</i><b class="dm-disp" style="font-size:20px">'+a[0]+'</b><small style="color:#B4CCCA">Opened from your Mac</small></div>':null;
return '<div class="dm-win dm-mirror'+(S.float?' float':'')+'" style="left:'+S.mx+'px;top:'+S.my+'px" data-mirror><div class="tb" data-drag><button data-act="mirror" aria-label="Put phone back"></button><i></i><i></i><span>'+NAME+(S.float?' · pinned':'')+'</span></div>' +
'<div style="padding:0">'+phone(w,scr)+'</div></div>';
}
function popover(){
if(!S.menu) return '';
var col=function(title,items,side){return '<div class="col" style="'+side+':10px"><p>'+title+'</p>'+items.map(function(b){return '<button data-act="'+b[2]+'">'+ic(b[1],16)+b[0]+'</button>';}).join('')+'</div>';};
var stage='<div class="stg"><div style="position:absolute;left:16px;top:14px"><div class="dm-disp" style="font-size:19px">'+NAME+'</div><div style="color:var(--ink2)">71%, charging</div></div>' +
'<button class="dm-pill" style="position:absolute;right:12px;top:40px;background:none;box-shadow:none" data-act="linktoggle">'+linkName()+ic('down',11,2.4)+'</button>' +
col('To phone',[['File','file','sendfile'],['Clipboard','clip','sendclip'],[S.ring?'Stop':'Ring','bell','ring']],'left') +
col('From phone',[['Screenshot','shot','shot'],[S.rec>=0?recTime():'Recording','rec','rec'],['Photo','photo','capture'],['Scan','scan','capture'],['Backup','backup','backup']],'right') +
(S.mirror&&!S.float?'<div class="dm-dock" style="left:120px;top:60px;width:100px;height:200px;font-size:12px">On your<br>desktop</div>':'<button class="dm-phonebtn" data-act="mirror" aria-label="Mirror phone" style="left:120px;top:60px">'+phone(100)+'</button>')+'</div>';
var t=S.toast;
return '<div class="dm-pop" role="dialog" aria-label="Moorway menu">'+stage+'<div class="dk"><div style="display:flex;gap:10px"><button class="dm-big dm-disp" data-act="mirror">'+(S.mirror?'Put phone back':'Mirror phone')+'</button><button class="dm-round'+(S.float&&S.mirror?' on':'')+'" data-act="float" aria-label="Float in a corner">'+ic('float',18)+'</button></div>' +
'<div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px"><b>Play phone sound on</b>'+seg('route',S.route,['Phone','Mac','Both'])+'</div><div style="margin-top:10px">'+media()+'</div>' +
'<div class="dm-toast">'+mark(20)+'<div><b>'+esc(t.t)+'</b><small>'+esc(t.s)+'</small></div>'+(t.a?'<button class="dm-pill" style="background:none;box-shadow:none" data-act="noop">'+t.a+'</button>':'')+'<button class="dm-gear" data-act="settings" aria-label="Settings">'+ic('gear',17)+'</button></div></div></div>';
}
function droid(){
return '<div class="dm-droid'+(S.droid?'':' off')+'" aria-hidden="'+!S.droid+'"><div class="scr"><div class="hd"><div style="display:flex;align-items:flex-start"><div style="flex:1"><div class="dm-disp" style="font-size:20px">Your Mac</div><div style="color:var(--ink2);font-size:11.5px">Connected '+(S.link==='cable'?'by cable':'over Wi-Fi')+'</div></div>' +
'<button class="dm-pill'+(S.macRing?' on':'')+'" style="height:26px;font-size:11.5px;padding:0 9px" data-act="ringmac"'+(S.droid?'':' tabindex="-1"')+'>'+ic('spk',13)+(S.macRing?'Stop':'Ring Mac')+'</button></div>' +
'<div style="position:absolute;left:30px;top:78px;width:170px;height:96px;border-radius:8px 8px 2px 2px;background:#050B0D;padding:4px;box-shadow:0 0 0 1px #6D7C7E"><div style="height:100%;border-radius:5px;overflow:hidden">'+harbour('420 150 990 640')+'</div></div><i style="position:absolute;left:18px;top:172px;width:194px;height:6px;border-radius:2px;background:linear-gradient(#DDE5E4,#93A1A2)"></i></div>' +
'<div class="bd"><b>Send to Mac</b><div style="display:flex;gap:6px;margin:8px 0 10px">'+['430 470 460 310','690 330 230 290','860 300 620 390'].map(function(v,i){return '<button data-act="sendphoto" style="flex:1;height:58px;border-radius:12px;overflow:hidden"'+(S.droid?'':' tabindex="-1"')+' aria-label="Send photo '+(i+1)+' to the Mac">'+harbour(v,i===2)+'</button>';}).join('')+'</div>' +
'<b>Play media on</b><div style="margin:6px 0 8px">'+seg('route',S.route,['Phone','Mac','Both'])+'</div>'+media()+'</div>' +
'<div class="nav"><b>Home</b><span>Trackpad</span><span>Alerts</span><span>Actions</span></div></div></div>';
}
function stage(){
var b=S.banner;
return '<div class="dm-wall">'+harbour('0 0 1600 1000')+'</div>' +
'<div class="dm-bar"><b>Moorway</b><span>File</span><span>Edit</span><span>View</span><span>Window</span><span>Help</span><span class="sp"></span><button class="dm-mbtn'+(S.menuSeen?'':' invite')+'" data-act="menu" aria-expanded="'+S.menu+'" aria-label="Moorway menu, '+linkName()+'">'+mark(17)+'</button><span data-clock-bar>'+new Date().toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})+' '+clock()+'</span></div>' +
mainWin()+mirrorWin()+popover()+droid() +
(b?'<div class="dm-banner" role="status">'+mark(22)+'<div><b>'+esc(b[0])+'</b><small>'+esc(b[1])+'</small></div></div>':'') +
(S.macRing?'<div class="dm-macring"></div>':'') +
'<div class="dm-hint"><button data-act="mirror">Click the phone to mirror</button><i></i><button data-act="linktoggle">Switch Cable / Wi-Fi</button><i></i><button data-act="routecycle">Route audio</button><i></i><button data-act="menu">Open menu bar</button></div>' +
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
}
function toast(t,s,a){S.toast={t:t,s:s,a:a};}
var bannerTimer;
function banner(t,s){S.banner=[t,s];clearTimeout(bannerTimer);bannerTimer=setTimeout(function(){S.banner=null;render();},3600);}
var timers={};
function every(name,ms,fn){clearInterval(timers[name]);timers[name]=setInterval(fn,ms);}
function stop(name){clearInterval(timers[name]);}
var A={
menu:function(){S.menu=!S.menu;S.menuSeen=true;S.linkMenu=false;},
linkmenu:function(){S.linkMenu=!S.linkMenu;},
link:function(v){S.linkMenu=false;if(S.link!==v){S.link=v;render();tweenSlack(v==='cable'?0:1);return false;}},
linktoggle:function(){return A.link(S.link==='cable'?'wifi':'cable');},
settings:function(){S.linkMenu=false;banner('Settings live in the app','Connection, Phones, Mirror and sound, Saving, This Mac, License');},
mirror:function(){S.mirror=!S.mirror;if(!S.mirror){S.float=false;S.app=null;}else{S.mx=960;S.my=64;} toast(S.mirror?'Mirroring '+NAME:'Phone is back',S.mirror?'Drag the window anywhere':'Mirror window closed',null);},
float:function(){if(!S.mirror){S.mirror=true;S.float=true;}else S.float=!S.float;if(S.float){S.mx=1080;S.my=40;toast('Floating in a corner','Stays on top while you work',null);}else{S.mx=960;S.my=64;}},
openapp:function(v){S.app=+v;S.mirror=true;S.float=false;S.mx=960;S.my=64;toast('Opened '+APPS[v][0]+' in Mirror','On your phone and on this Mac',null);},
route:function(v){S.route=v;toast('Phone sound plays on '+v[0].toUpperCase()+v.slice(1),v==='phone'?'Sound stays on the phone':'Streaming to this Mac',null);},
routecycle:function(){A.route({phone:'mac',mac:'both',both:'phone'}[S.route]);},
play:function(){S.playing=!S.playing;},
shot:function(){S.flash=true;toast('Screenshot copied','Also saved in Downloads','Show');setTimeout(function(){S.flash=false;render();},520);},
rec:function(){
if(S.rec>=0){stop('rec');S.rec=-1;toast('Recording saved','In Downloads','Show');return;}
S.rec=0;toast('Recording your phone','Sound included','Stop');every('rec',1000,function(){S.rec++;render();});
},
ring:function(){S.ring=!S.ring;S.ring?toast('Ringing your phone','Even if it is on silent','Stop'):toast('Phone found','Ringing stopped',null);},
ringmac:function(){S.macRing=!S.macRing;if(S.macRing){banner('Your phone is ringing this Mac','Tap Stop on the phone, or wait');setTimeout(function(){if(S.macRing){S.macRing=false;render();}},4000);}},
sendfile:function(){toast('Sending Trip plan.pdf','You can close this','Cancel');setTimeout(function(){toast('Trip plan.pdf sent','In Downloads on your phone','Show');render();},1500);},
sendclip:function(){toast('Clipboard sent','Ready to paste on your phone',null);},
capture:function(){toast('Camera is open on your phone','The result lands where your cursor is','Cancel');},
sendphoto:function(){banner('Photo received from '+NAME,'Saved in Downloads');toast('Photo received','Saved in Downloads','Show');},
backup:function(){
if(S.backup>=12) return;
S.backup=0;toast('Backing up photos','You can close this','Stop');
every('backup',280,function(){S.backup++;S.backed++;if(S.backup>=12){stop('backup');toast('Backup finished','12 new photos saved',null);} render();});
},
backupstop:function(){stop('backup');S.backup=-1;},
tab:function(v){S.tab=v;S.browse=false;},
browse:function(){S.browse=!S.browse;S.tab='files';},
pick:function(v){S.pick=+v;},
copy:function(){
if(S.copy>=0&&S.copy<100) return;
S.copy=0;every('copy',120,function(){
S.copy=Math.min(100,S.copy+4);var bar=st.querySelector('[data-copyp]');
if(S.copy>=100){stop('copy');toast(CAM[S.pick]+' copied','Into Downloads on this Mac','Show');render();}else if(bar) bar.style.width=S.copy+'%';else render();
});
},
copycancel:function(){stop('copy');S.copy=-1;},
otp:function(){S.otp=!S.otp;},
simotp:function(){
if(S.otp){S.clips.unshift(['Phone','OTP 482910']);banner('OTP 482910 copied to Mac clipboard','From Messages on '+NAME);}
else banner('Messages','Your verification code is 482910');
},
droid:function(){S.droid=!S.droid;},
noop:function(){}
};
function onClick(e){
var b=e.target.closest('[data-act]');
if(!b||!st.contains(b)||b.disabled) return;
var act=b.dataset.act;
if(act!=='linkmenu'&&act!=='link') S.linkMenu=false;
if(A[act]&&A[act](b.dataset.v)!==false) render();
}
function onInput(e){
if(!e.target.matches('[data-vol]')) return;
S.vol=+e.target.value;
st.querySelectorAll('[data-voln]').forEach(function(n){n.textContent=S.vol;});
st.querySelectorAll('[data-volf]').forEach(function(n){n.style.width='calc(34px + (100% - 34px) * '+S.vol/100+')';});
st.querySelectorAll('[data-vol]').forEach(function(n){if(n!==e.target) n.value=S.vol;});
}
var drag=null;
function onDown(e){
kb=false;
var h=e.target.closest('[data-drag]');
if(!h||e.target.closest('button')) return;
var win=h.closest('[data-mirror]'),sc=scale();
drag={win:win,x:e.clientX,y:e.clientY,mx:S.mx,my:S.my,sc:sc};
h.setPointerCapture(e.pointerId);e.preventDefault();
}
function onMove(e){
if(!drag) return;
S.mx=Math.max(-100,Math.min(1180,drag.mx+(e.clientX-drag.x)/drag.sc));
S.my=Math.max(28,Math.min(740,drag.my+(e.clientY-drag.y)/drag.sc));
drag.win.style.left=S.mx+'px';drag.win.style.top=S.my+'px';
}
function onUp(){drag=null;}
function onKey(e){kb=true;if(e.key==='Escape'&&(S.menu||S.linkMenu)){S.menu=false;S.linkMenu=false;render();}}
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
