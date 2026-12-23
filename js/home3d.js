/* INDUS PMO: scroll-driven Lego-style 3D story */
(function(){
var host=document.getElementById('scene');if(!host||!window.THREE)return;
var R;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
host.appendChild(R.domElement);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
document.documentElement.classList.add('anim'); /* split layout only when 3D works */
var V=THREE,sc=new V.Scene(),cam=new V.PerspectiveCamera(38,1,1,300),GAP=22;
var ZOOM=1.3; /* camera distance: bigger number = more zoomed out */
sc.fog=new V.Fog(0x0b54ee,36,75);
sc.add(new V.HemisphereLight(0xffffff,0x4466bb,.72));var sun=new V.DirectionalLight(0xfff1d6,.72);sun.position.set(6,14,9);sc.add(sun);sc.add(sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;sun.shadow.normalBias=.02;
var sh=sun.shadow.camera;sh.left=sh.bottom=-14;sh.right=sh.top=14;sh.far=60;
var W=0xffffff,Y=0xffd400,N=0x0a1f4d,B=0x1f6cf6,L=0xbcd9ff,RED=0xe8413c,G=0x2fbf71,O=0xff8a1f,SKIN=0xffd23f,GREY=0x8c99b3;
var mats={};function mat(c){return mats[c]||(mats[c]=new V.MeshPhongMaterial({color:c,shininess:90,specular:0x333333}))}
function add(g,c,x,y,z,p){var m=new V.Mesh(g,mat(c));m.position.set(x,y,z);(p||sc).add(m);return m}
function box(w,h,d,c,x,y,z,p){return add(new V.BoxGeometry(w,h,d),c,x,y,z,p)}
function cyl(a,b,h,c,x,y,z,p,n){return add(new V.CylinderGeometry(a,b,h,n||20),c,x,y,z,p)}
function grp(p,x,y,z){var g=new V.Group();g.position.set(x||0,y||0,z||0);(p||sc).add(g);return g}
var stud=new V.CylinderGeometry(.17,.17,.14,14);
function brick(w,h,d,c,x,y,z,p){var g=grp(p,x,y,z);box(w,h,d,c,0,0,0,g);for(var i=.5;i<w;i++)for(var j=.5;j<d;j++)add(stud,c,i-w/2,h/2+.07,j-d/2,g);return g}
/* Lego-style minifigure. kind: 'hat' or 'hair' */
function person(p,x,z,shirt,legs,kind,extra){var g=grp(p,x,0,z);
[-.27,.27].forEach(function(s){box(.48,.85,.55,legs,s,.45,0,g);box(.48,.2,.72,legs,s,.1,.08,g)});
box(1.08,.2,.6,legs,0,.98,0,g);var t=cyl(.62,.78,1.1,shirt,0,1.62,0,g,4);t.rotation.y=Math.PI/4;t.scale.z=.62;
var arms=[-1,1].map(function(s){var a=grp(g,s*.62,2,0);a.rotation.z=s*.18;cyl(.17,.17,.85,shirt,0,-.4,0,a);var h=add(new V.TorusGeometry(.13,.07,8,14,4.7),SKIN,0,-.92,.05,a);h.rotation.x=1.3;return a});
var head=grp(g,0,2.6,0);cyl(.44,.44,.7,SKIN,0,0,0,head);cyl(.2,.2,.16,SKIN,0,.42,0,head);
[-.15,.15].forEach(function(s){add(new V.SphereGeometry(.055,8,8),N,s,.08,.43,head)});
var mouth=add(new V.TorusGeometry(.17,.03,6,14,Math.PI),N,0,-.07,.43,head);mouth.rotation.z=Math.PI;
if(kind=='hat'){add(new V.SphereGeometry(.52,20,10,0,6.3,0,1.6),extra||Y,0,.22,0,head);cyl(.62,.62,.07,extra||Y,0,.24,0,head)}else add(new V.SphereGeometry(.49,20,10,0,6.3,0,1.35),extra||N,0,.12,-.04,head);
g.userData={arms:arms,head:head};return g}
function ground(i){var g=grp(sc,i*GAP);box(14,.4,9,N,0,-.2,0,g);for(var x=-6.5;x<7;x+=1.3)for(var z=-3.9;z<4;z+=1.3)add(stud,N,x,.07,z,g);return g}
function building(p,x,z,n){return Array.from({length:n},function(_,i){var f=grp(p,x,0,z);brick(5,.3,3,i%2?L:W,0,1.15,0,f);[-2.3,-.75,.75,2.3].forEach(function(a){box(.3,1,.3,GREY,a,.5,1.2,f);box(.3,1,.3,GREY,a,.5,-1.2,f)});var win=[-1.5,0,1.5].map(function(a){return box(1,.75,.1,B,a,.55,1.2,f)});f.userData={y:i*1.3,win:win};return f})}
/* 0: construction site */
var g0=ground(0),floors=building(g0,.6,-1.2,5);
box(.35,10.5,.35,Y,-4.2,5.2,-2,g0);for(var i=0;i<9;i++)box(.65,.1,.65,O,-4.2,1+i*1.1,-2,g0);
var jib=grp(g0,-4.2,10.5,-2);box(8,.3,.3,Y,2.8,0,0,jib);box(1.2,.8,.8,N,-1.4,-.2,0,jib);var rope=box(.06,1,.06,N,5.5,0,0,jib),load=brick(2,.6,1,RED,5.5,0,0,jib);
var mixer=grp(g0,4.9,1,1.6);box(2,.4,1,Y,0,-.4,0,mixer);var drum=cyl(.45,.75,1.3,O,0,.35,0,mixer,10);drum.rotation.z=.7;
[-.7,.7].forEach(function(a){var w=cyl(.35,.35,1.3,N,a,-.65,0,mixer);w.rotation.x=1.57});
var w1=person(g0,-2,2.6,O,B,'hat'),w2=person(g0,1.2,3.1,G,N,'hat',W),carry=brick(2,.45,1,Y,0,1.55,.75,w2);
/* 1: team taps in the daily details */
var g1=ground(1),crew=[[-3.6,O],[0,G],[3.6,RED]].map(function(a,i){var p=person(g1,a[0],1,a[1],N,'hat',i==1?W:Y);p.scale.setScalar(1.25);
var ph=grp(p,0,1.75,.85);box(.75,1.15,.1,N,0,0,0,ph);box(.62,.95,.04,W,0,0,.07,ph);p.userData.arms.forEach(function(r){r.rotation.x=-1.15});
var card=grp(g1,a[0],5.4,.5);box(2.3,2,.15,W,0,0,0,card);p.userData.ticks=[0,1,2].map(function(k){var t=grp(card,-.6,.55-k*.55,.15);box(.35,.35,.08,G,0,0,0,t);box(1,.14,.06,GREY,.9,0,0,t);return t});return p});
/* 2: office computer */
function screen(p,w,h,y,z){var s=grp(p,0,y,z);box(w+.4,h+.4,.3,N,0,0,0,s);box(w,h,.1,W,0,0,.18,s);
var bars=[.4,.6,.5,.85].map(function(v,i){var b=box(w*.08,1,.1,i==3?Y:B,-w*.4+i*w*.11,0,.28,s);b.userData={h:v*h*.55,base:-h*.4};return b});
[G,B,O].forEach(function(c,i){box(w*.27,h*.2,.08,c,(i-1)*w*.31,h*.32,.27,s);box(w*.14,.12,.04,W,(i-1)*w*.31,h*.32,.33,s)});
var ring=add(new V.TorusGeometry(h*.17,h*.06,10,30,4.6),G,w*.27,-h*.14,.3,s);return{bars:bars,ring:ring}}
var g2=ground(2),pc=screen(g2,6,3.8,5.1,-.5);box(.5,1.6,.3,GREY,0,2.5,-.6,g2);box(9,.3,3,L,0,1.7,.3,g2);[-4,4].forEach(function(a){box(.3,1.6,2.6,GREY,a,.8,.3,g2)});
var kb=grp(g2,-2.1,1.93,1.25);kb.rotation.y=-.45;box(1.7,.12,.7,N,0,0,0,kb);for(var k=-3;k<=3;k++)[-.18,.12].forEach(function(z){box(.16,.06,.18,W,k*.22,.08,z,kb)});box(.35,.14,.5,N,-.8,1.93,1.15,g2);
/* seated analyst: back to the viewer, facing the screen, hands on the keyboard */
var analyst=person(g2,-2.6,2.35,B,N,'hair',0x6b3f1d);analyst.rotation.y=Math.PI-.45;analyst.scale.setScalar(1.2);
analyst.children.slice(0,4).forEach(function(c){c.visible=false});
[-.27,.27].forEach(function(x){box(.48,.42,1.1,N,x,.82,.45,analyst);box(.48,.8,.45,N,x,.4,.95,analyst)});
box(1.4,.18,1.1,RED,0,.52,-.05,analyst);box(1.4,.75,.18,RED,0,1.2,-.62,analyst);box(.2,.5,.2,GREY,0,.25,-.05,analyst);box(1.2,.1,1.2,GREY,0,.05,-.05,analyst);
/* 3: leaders see all details */
var g3=ground(3),wall=screen(g3,11,6,5,-2.8);
var boss=[[-3.2,N,'hair',GREY],[0,0x39415c,'hat',W],[3.2,RED,'hair',0x3b2314]].map(function(a,i){var p=person(g3,a[0],2.4,a[1],N,a[2],a[3]);p.scale.setScalar(1.15);p.rotation.y=Math.PI-(i-1)*.35;box(.16,.7,.05,i?Y:RED,0,1.75,.45,p);return p});
/* 4: handover day */
var g4=ground(4),done=building(g4,0,-1.8,5);done.forEach(function(f){f.position.y=f.userData.y});
box(.12,2.4,.12,W,0,7.9,-1.8,g4);var flag=box(1.6,.9,.08,Y,.85,8.6,-1.8,g4);
var cheer=[-5,-2.6,0,2.6,5].map(function(x,i){return person(g4,x,2.4,[O,G,B,RED,N][i],N,i<3?'hat':'hair')});
var confetti=Array.from({length:110},function(_,i){var m=box(.2,.2,.06,[Y,RED,G,W,O][i%5],0,0,0,g4);m.userData={x:Math.random()*14-7,z:Math.random()*6-3,o:Math.random()};return m});
var data=[];for(var s=0;s<4;s++)for(i=0;i<10;i++){var m=brick(1,.3,1,[Y,W,G,O][s],0,0,0);m.scale.setScalar(.45);m.userData={s:s,o:i/10};data.push(m)}
sc.traverse(function(o){if(o.isMesh)o.castShadow=o.receiveShadow=true});
var last=0,secs=[].slice.call(document.querySelectorAll('[data-scene]')),still=matchMedia('(prefers-reduced-motion: reduce)').matches,cur=0,px=0,start=performance.now();
function target(){var mid=innerHeight/2,c=secs.map(function(e){var r=e.getBoundingClientRect();return r.top+r.height/2}),v=function(i){return +secs[i].dataset.scene};
if(mid<=c[0])return v(0);for(var i=1;i<c.length;i++)if(mid<=c[i])return v(i-1)+(v(i)-v(i-1))*(mid-c[i-1])/(c[i]-c[i-1]);return v(c.length-1)}
function ease(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function near(i){return still?1:ease(1.6-Math.abs(cur-i)*1.6)}
function chart(c,k,T){c.bars.forEach(function(b,i){var h=Math.max(.05,b.userData.h*ease(k*2-i*.25)*(1+Math.sin(T*2+i)*.06));b.scale.y=h;b.position.y=b.userData.base+h/2});c.ring.rotation.z=T*.6}
function size(){R.setPixelRatio(Math.min(devicePixelRatio,2));var w=host.clientWidth,h=host.clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();if(still)draw(start)}
function draw(now){
var T=still?0:(now-start)/1000;var dt=Math.min(.05,(now-last)/1000);last=now;cur=still?Math.round(target()):cur+(target()-cur)*(1-Math.pow(.93,dt*60));
floors.forEach(function(f,i){var u=still?1:Math.max(0,Math.min(1,(T%14)*.8-i*.9)),v=u-1,k=1+2.1*v*v*v+1.1*v*v;f.visible=u>0;f.position.y=f.userData.y+(1-k)*7});
jib.rotation.y=Math.sin(T*.5)*.5;var d=2.2+Math.sin(T)*1.2;rope.scale.y=d;rope.position.y=-d/2;load.position.y=-d;drum.rotation.y=T*3;
w1.userData.arms[1].rotation.x=-1.4+Math.sin(T*7)*.7;w2.position.x=1.2+Math.sin(T*.7)*1.6;w2.rotation.y=Math.cos(T*.7)*.8;w2.children.slice(0,4).forEach(function(l,i){l.position.z=(i%2?.08:0)+Math.sin(T*6+(i<2?0:Math.PI))*.16*Math.abs(Math.cos(T*.7))});w2.userData.arms.forEach(function(a){a.rotation.x=-1.2});
crew.forEach(function(p,i){p.userData.arms[1].rotation.x=-1.15+Math.max(0,Math.sin(T*9+i*2))*.25;p.userData.head.rotation.x=.25;p.userData.ticks.forEach(function(t,k){t.scale.setScalar(.01+(still?1:ease((T*.9+i*.4)%4.5-k))*near(1))})});
analyst.userData.arms.forEach(function(a,i){a.rotation.x=-1.35+Math.max(0,Math.sin(T*11+i*3.1))*.16;a.rotation.z=(i?-1:1)*.08});analyst.userData.head.rotation.x=-.06+Math.sin(T*1.3)*.05;chart(pc,near(2),T);chart(wall,near(3),T);
boss[2].userData.arms[0].rotation.x=-2+Math.sin(T*2)*.15;boss.forEach(function(p,i){p.userData.head.rotation.y=Math.sin(T+i*2)*.3});
flag.rotation.y=Math.sin(T*4)*.25;done.forEach(function(f,i){f.userData.win.forEach(function(w,k){w.material=mat(Math.sin(T*2+i+k*2)>-.3?Y:B)})});
cheer.forEach(function(p,i){var j=still?0:Math.abs(Math.sin(T*4+i));p.position.y=j*.6;p.userData.arms.forEach(function(a,k){a.rotation.z=(k?1:-1)*(2.4+j*.4)})});
confetti.forEach(function(m){var u=(m.userData.o+T*.18)%1;m.visible=!still;m.position.set(m.userData.x+Math.sin(T+u*9)*.4,11*(1-u),m.userData.z);m.rotation.set(T*3+u*9,T*2,0)});
data.forEach(function(m){var q=m.userData,u=(T*.2+q.o)%1;m.visible=!still&&Math.abs(cur-q.s-.5)<.9;m.position.set((q.s+u)*GAP,4+Math.sin(u*Math.PI)*4.5,1);m.rotation.set(u*6,u*5,0)});
var x=cur*GAP,dist=Math.max(22,17/(.688*cam.aspect))*ZOOM;
sc.fog.near=dist+14;sc.fog.far=dist+53; /* fog moves with the camera so colours stay clear */
dist*=1+.12*Math.abs(Math.sin(cur*Math.PI));
sun.position.set(x+6,14,9);sun.target.position.set(x,0,0);
cam.position.set(x+px*2+Math.sin(T*.3),4.4+5.6*ZOOM,dist);cam.lookAt(x,4.4,0);R.render(sc,cam);
/* show only the text for the section in the middle of the screen */
var mid=innerHeight/2,best=0,min=1e9;secs.forEach(function(e,i){var r=e.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-mid);if(d<min){min=d;best=i}});
secs.forEach(function(e,i){e.classList.toggle('on',i==best)})}
addEventListener('resize',size);addEventListener('pointermove',function(e){px=still?0:e.clientX/innerWidth-.5});
size();
if(still)addEventListener('scroll',function(){draw(start)});else(function loop(n){requestAnimationFrame(loop);draw(n||performance.now())})(start);
})();