import * as THREE from 'three';

const params = new URLSearchParams(location.search);
const episodeId = params.get('episode') || 'ep001';
const story = await fetch('/episodes/' + episodeId + '/story.json').then(r => {
  if (!r.ok) throw new Error('Could not load ' + episodeId + ': HTTP ' + r.status);
  return r.json();
});
const W=540,H=960,canvas=document.querySelector('#stage');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.setSize(W,H,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9bb5c8);scene.fog=new THREE.Fog(0x9bb5c8,32,90);
const camera=new THREE.PerspectiveCamera(34,W/H,.1,180);
scene.add(new THREE.HemisphereLight(0xdcecff,0x66503e,2));
const key=new THREE.DirectionalLight(0xffe2bd,2.4);key.position.set(-10,18,12);scene.add(key);
const fill=new THREE.DirectionalLight(0x9bbcff,.55);fill.position.set(10,8,-10);scene.add(fill);
const world=new THREE.Group();scene.add(world);
const mats=new Map();
function mat(color,roughness=.88,metalness=0){const k=[color,roughness,metalness].join(':');if(!mats.has(k))mats.set(k,new THREE.MeshStandardMaterial({color,roughness,metalness}));return mats.get(k);}
function cube(parent,x,y,z,w,h,d,color,opts={}){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color,opts.roughness??.88,opts.metalness??0));m.position.set(x,y,z);parent.add(m);return m;}
function plane(parent,x,y,z,w,d,color){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat(color));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);parent.add(m);return m;}
function group(parent=world){const g=new THREE.Group();parent.add(g);return g;}
function setBackground(color){scene.background.set(color);scene.fog.color.set(color);}
function ground(color){plane(world,0,-.06,0,90,90,color);}
function windowPane(parent,x,y,z,w,h){cube(parent,x,y,z,w,h,.12,0x8ec2d8);cube(parent,x,y,z+.08,w+.12,.09,.08,0xe8e0ce);cube(parent,x,y,z+.08,.09,h+.12,.08,0xe8e0ce);}
function tree(x,z){cube(world,x,1,z,.45,2,.45,0x76513a);const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.15,1),mat(0x4e8053));crown.position.set(x,2.8,z);world.add(crown);}
function bench(x,z){cube(world,x,.65,z,2.7,.16,.7,0x80563a);for(const dx of [-1,1])cube(world,x+dx,.32,z,.16,.65,.55,0x4a4039);}
function buildSchool(){
 setBackground(0x9abbd4);ground(0x71876c);cube(world,-12,3,-7,13,6,8,0xd8d1bd);cube(world,-12,6.15,-7,13.5,.3,8.5,0x66584b);
 for(let x=-16;x<=-8;x+=4)windowPane(world,x,3.6,-2.94,2.1,2.1);
 cube(world,0,.015,3,5,.04,35,0xc5b28e);cube(world,0,.04,-8,2,.06,16,0xbba47e);
 for(let z=-12;z<=12;z+=8)tree(-9,z);bench(-5,2);bench(7,-5);cube(world,15,2,-10,8,4,7,0xe3d7c3);
 for(let x=13;x<=17;x+=2)windowPane(world,x,2.5,-6.42,1.2,1.6);
 cube(world,-4,2,-2,2.2,3,.25,0x70513d);cube(world,-4,3.8,-1.82,3,.55,.12,0xf1e7d1);
}
function buildCorridor(){
 setBackground(0x8795a5);ground(0x9a9587);cube(world,0,4,-7,25,8,.6,0xe1d9c9);cube(world,-12,4,0,.6,8,15,0xd1c8b8);cube(world,12,4,0,.6,8,15,0xd1c8b8);
 for(let x=-9;x<=9;x+=4){cube(world,x,2,-6.55,2.2,3.2,.18,0x765b4c);cube(world,x,2,-6.42,1.9,2.9,.08,0x4e6474);cube(world,x,3.8,-6.4,2.2,.16,.2,0xe4d8c3);}
 for(let x=-8;x<=8;x+=4){cube(world,x,1.2,7.35,2.6,2.3,.25,0x9e7657);cube(world,x,7.9,0,.35,.18,14,0xddd6c7);}
 for(let x=-8;x<=8;x+=8)cube(world,x,7.85,0,2.2,.12,1.1,0xffedc5);
}
function buildGym(){
 setBackground(0x8b9db0);ground(0xb68b58);cube(world,0,5,-8,27,10,.5,0x8795a4);
 for(let x=-10;x<=10;x+=5)cube(world,x,3,-7.68,3.2,4,.16,0x657c91);
 const line=mat(0xf0e2c5);const mark=new THREE.Mesh(new THREE.PlaneGeometry(20,.09),line);mark.rotation.x=-Math.PI/2;mark.position.set(0,.01,0);world.add(mark);
 const center=new THREE.Mesh(new THREE.RingGeometry(2.1,2.2,48),line);center.rotation.x=-Math.PI/2;center.position.y=.02;world.add(center);
 cube(world,0,4,-6.7,.2,3,.2,0xe6e0d3);cube(world,0,5.4,-6.7,2.3,.18,.2,0xe6e0d3);
 for(let x=-9;x<=9;x+=6){cube(world,x,.45,6,.22,.9,.22,0x5b5046);cube(world,x,.9,6,.9,.12,.9,0x9b7959);}
 const hoop=new THREE.Mesh(new THREE.TorusGeometry(.48,.07,8,24),mat(0xd56d39));hoop.position.set(0,4.7,-6.25);world.add(hoop);
 for(let x=-9;x<=9;x+=6)cube(world,x,.7,5,3,.18,1.4,0x76533b);
}
function buildShop(){
 setBackground(0x9bb3c4);ground(0x877966);cube(world,0,3,-7,24,6,.5,0xe7d7bd);cube(world,0,6,-7,24,.35,.7,0x4f6b63);
 for(let x=-9;x<=9;x+=6){cube(world,x,2.5,-6.55,4.2,4.7,.2,0x755a43);for(let y=1.3;y<=4;y+=1.3)cube(world,x,y,-6.35,4,.12,.35,0xd0b58a);
  for(let j=0;j<3;j++){cube(world,x-1.3+j*1.3,2,-6.1,.48,.7,.45,[0xc46b48,0x769b6e,0xd3b85e][j]);cube(world,x-1.3+j*1.3,3.5,-6.1,.48,.7,.45,[0x6b91b2,0xb9788a,0xd6c8a4][j]);}}
 cube(world,0,1.1,-1.5,12,1.8,1.5,0x6b4937);cube(world,0,2.08,-1.5,12.3,.18,1.65,0x9c754b);cube(world,0,4,-6.35,8,.5,.15,0xece2cf);
}
function buildOffice(){
 setBackground(0x68788b);ground(0x6d6256);cube(world,0,5,-7,24,10,.5,0x344252);
 for(let x=-9;x<=9;x+=6){cube(world,x,4,-6.65,4,6,.18,0x43576b);for(let y=1;y<=6;y+=1.5)cube(world,x,y,-6.5,3.7,.06,.08,0x7b8792);}
 cube(world,0,1.2,0,7,.3,3.2,0x80583c);cube(world,0,1.65,-.6,2.3,.18,1.4,0x493b32);cube(world,0,2.7,-1.1,1.6,1.7,.15,0x202b37);cube(world,0,2.7,-1,1.4,1.5,.04,0x8bb5c5);
 cube(world,-3,1.8,-1,1.2,1.8,1.2,0x5a4638);cube(world,4,2,-3,2.8,4,.3,0x4c5d68);
 cube(world,7,1.4,-1.8,2.4,.18,1.1,0x9a7956);cube(world,7,1.9,-1.8,2.2,.12,.9,0x5a4638);
 for(let x=-8;x<=8;x+=4)cube(world,x,8,-1,.4,.12,2,0xf0dfb8);
}
function buildHome(){
 setBackground(0x8e9cac);ground(0x897966);cube(world,0,5,-9,24,10,.7,0xd5c3a8);cube(world,-10,5,-5,.7,10,8,0xd5c3a8);cube(world,10,5,-5,.7,10,8,0xd5c3a8);cube(world,0,10,-9,25,.6,9,0x4b3c37);
 cube(world,6,3.4,-8.35,.28,6.8,.35,0x684a37);cube(world,9,3.4,-8.35,.28,6.8,.35,0x684a37);cube(world,7.5,6.8,-8.35,3.3,.28,.35,0x684a37);cube(world,7.5,3.3,-8.52,2.6,6.1,.12,0x5a4033);cube(world,8.4,3.2,-8.35,.12,.35,.15,0xd9b86d);
 cube(world,-2,1.15,-5,6,1.5,2.2,0x6c796f);cube(world,-2,2,-5,6,.35,2.25,0x9a7861);cube(world,-5,1.8,-5,1,2,.5,0x6c796f);cube(world,2,1.8,-5,1,2,.5,0x6c796f);
 cube(world,-3,2.8,-8.45,2.4,1.4,.15,0x725944);cube(world,-3,2.8,-8.32,2.1,1.1,.05,0x9cb4bd);
 cube(world,7.5,.18,-4.8,7,.36,5.2,0x9b8064);cube(world,7.5,.32,-2.4,4.8,.64,1.2,0x80664f);cube(world,7.5,.12,-1.2,5.8,.24,1.2,0xb59a7c);
 cube(world,4.8,1,-7.8,.18,2,.18,0x755a42);cube(world,10.2,1,-7.8,.18,2,.18,0x755a42);cube(world,7.5,7.4,-8.25,4,.16,.3,0xf0d6a0);
 cube(world,4,.1,0,14,.2,8,0xbca98f);cube(world,11,1,-2,.25,2,.25,0x755a42);cube(world,-3,1,-2,.25,2,.25,0x755a42);tree(-12,3);tree(14,4);
}
function buildEnvironment(name){world.traverse(o=>{if(o.geometry)o.geometry.dispose();});world.clear();const f={school:buildSchool,corridor:buildCorridor,gym:buildGym,store:buildShop,shop:buildShop,office:buildOffice,home:buildHome,livingroom:buildLivingroom};(f[name]||buildSchool)();}

const colors={john:0x356eaa,jane:0xd66e91,mike:0x454958,linda:0x6f9b70,friend:0xd4a34e,friend2:0x7c9eaf};
const skins={john:0x9b6548,jane:0x8b5a43,mike:0x9a684e,linda:0x9b684b,friend:0x93644b,friend2:0x855d48};
const characters=new Map();
function makeCharacter(name){
 const root=group(),skin=skins[name]||0x9b684b,cloth=colors[name]||0x777777;
 cube(root,0,1.55,0,.94,1.18,.5,cloth);cube(root,0,2.18,0,.25,.25,.25,skin);
 const head=group(root);head.position.set(0,2.62,0);cube(head,0,0,0,.78,.78,.7,skin);cube(head,0,.39,-.015,.82,.22,.74,0x292321);cube(head,-.37,.19,0,.08,.42,.72,0x292321);
 cube(head,-.18,.06,.36,.085,.085,.035,0x211d1b);cube(head,.18,.06,.36,.085,.085,.035,0x211d1b);cube(head,0,-.12,.38,.16,.035,.035,0x633d37);
 const leftArm=group(root);leftArm.position.set(-.58,1.95,0);cube(leftArm,0,-.42,0,.25,.85,.28,cloth);cube(leftArm,0,-.9,.02,.25,.18,.28,skin);
 const rightArm=group(root);rightArm.position.set(.58,1.95,0);cube(rightArm,0,-.42,0,.25,.85,.28,cloth);cube(rightArm,0,-.9,.02,.25,.18,.28,skin);
 const leftLeg=group(root);leftLeg.position.set(-.25,.95,0);cube(leftLeg,0,-.43,0,.32,.9,.36,0x29313d);cube(leftLeg,0,-.91,.12,.38,.16,.55,0x292321);
 const rightLeg=group(root);rightLeg.position.set(.25,.95,0);cube(rightLeg,0,-.43,0,.32,.9,.36,0x29313d);cube(rightLeg,0,-.91,.12,.38,.16,.55,0x292321);
 const phone=group(rightArm);phone.position.set(0,-.98,.18);cube(phone,0,0,0,.23,.36,.045,0x17212d);cube(phone,0,0,.026,.18,.29,.012,0x91b9c8);phone.visible=false;
 const leftWeight=group(leftArm);leftWeight.position.set(0,-.98,.08);cube(leftWeight,0,0,0,.72,.16,.16,0x333943);cube(leftWeight,-.28,0,0,.2,.36,.36,0x333943);cube(leftWeight,.28,0,0,.2,.36,.36,0x333943);leftWeight.visible=false;
 const rightWeight=group(rightArm);rightWeight.position.set(0,-.98,.08);cube(rightWeight,0,0,0,.72,.16,.16,0x333943);cube(rightWeight,-.28,0,0,.2,.36,.36,0x333943);cube(rightWeight,.28,0,0,.2,.36,.36,0x333943);rightWeight.visible=false;
 const sh=new THREE.Mesh(new THREE.CircleGeometry(.8,24),new THREE.MeshBasicMaterial({color:0x1d252b,transparent:true,opacity:.2,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.015;root.add(sh);
 return {root,head,leftArm,rightArm,leftLeg,rightLeg,phone,leftWeight,rightWeight,home:new THREE.Vector3(),homeYaw:0};
}
function smooth(p){return p*p*(3-2*p);}
function actionPose(c,action,t,p,target=null,end=null){
  const phase=t*5.5,walk=Math.sin(phase),q=smooth(Math.max(0,Math.min(1,p)));
  c.leftArm.rotation.set(0,0,0);c.rightArm.rotation.set(0,0,0);
  c.leftLeg.rotation.set(0,0,0);c.rightLeg.rotation.set(0,0,0);
  c.phone.visible=action==='phone';c.leftWeight.visible=action==='workout';c.rightWeight.visible=action==='workout';
  c.head.rotation.set(0,0,0);c.root.rotation.set(0,0,0);
  c.root.position.copy(c.home);
  c.root.rotation.y=c.homeYaw;
  if(action==='approach_knock'){
    if(end)c.root.position.lerpVectors(c.home,end,Math.min(1,p/.72));
    c.leftLeg.rotation.x=-walk*.3;c.rightLeg.rotation.x=walk*.3;
    c.leftArm.rotation.x=walk*.2;
    c.rightArm.rotation.x=p<.72? -walk*.2 : -.95+Math.sin(t*13)*.16;
    c.rightArm.rotation.z=-.08;
    if(p>=.72)c.root.rotation.y=Math.PI;
  } else if(action==='walk'||action==='leave'){
    if(end)c.root.position.lerpVectors(c.home,end,q);
    else c.root.position.x+=(action==='leave'?2.8:1.7)*q;
    c.leftArm.rotation.x=walk*.5;c.rightArm.rotation.x=-walk*.5;
    c.leftLeg.rotation.x=-walk*.62;c.rightLeg.rotation.x=walk*.62;
    c.root.position.y+=Math.abs(Math.sin(phase))*.075;
    if(target){const dx=target.x-c.root.position.x,dz=target.z-c.root.position.z;c.root.rotation.y=Math.atan2(dx,dz);}
  } else if(action==='kiss'){
    if(target){const dx=target.x-c.home.x,dz=target.z-c.home.z;c.root.rotation.y=Math.atan2(dx,dz);}
    c.head.rotation.x=.28;c.head.rotation.z=(target&&target.x<c.home.x?-.16:.16);c.root.position.x+=(target&&target.x<c.home.x?-.22:.22);
    c.leftArm.rotation.x=-.12;c.rightArm.rotation.x=-.12;
  } else if(action==='shock'){
    c.head.rotation.x=-.14;c.leftArm.rotation.z=-.58;c.rightArm.rotation.z=.58;
    c.root.position.z+=.08*Math.sin(p*Math.PI);
  } else if(action==='talk'||action==='argue'){
    if(target){const dx=target.x-c.home.x,dz=target.z-c.home.z;c.root.rotation.y=Math.atan2(dx,dz);}
    c.leftArm.rotation.x=-.35+Math.sin(t*4.2)*.18;
    c.rightArm.rotation.x=-.58+Math.sin(t*4.2+.8)*.22;
    c.rightArm.rotation.z=action==='argue'?.35:.08;
    c.head.rotation.y=Math.sin(t*2.1)*.09;
  } else if(action==='reject'){
    c.rightArm.rotation.x=-1.05;c.rightArm.rotation.z=-.22;
    c.root.position.x-=.32*q;c.head.rotation.y=-.12;
  } else if(action==='work'){
    c.head.rotation.x=.2;
    c.leftArm.rotation.x=-.82+Math.sin(t*3.2)*.07;
    c.rightArm.rotation.x=-.82+Math.sin(t*3.2+.6)*.07;
    c.leftArm.rotation.z=.12;c.rightArm.rotation.z=-.12;
  } else if(action==='phone'){
    c.rightArm.rotation.x=-1.18;c.rightArm.rotation.z=-.28;
    c.head.rotation.x=.18;c.head.rotation.y=-.08;
  } else if(action==='help'){
    c.leftLeg.rotation.x=-.65;c.rightLeg.rotation.x=-.65;c.root.position.y-=.22;
    c.leftArm.rotation.x=-1.25;c.leftArm.rotation.z=-.28;c.rightArm.rotation.x=-.45;
    c.head.rotation.x=-.18;
  } else if(action==='workout'){
    const curl=(Math.sin(t*2.4)+1)*.5;c.leftArm.rotation.x=-.25-1.05*curl;c.rightArm.rotation.x=-.25-1.05*((Math.sin(t*2.4+Math.PI)+1)*.5);
    c.leftLeg.rotation.x=.04;c.rightLeg.rotation.x=-.04;c.head.rotation.x=.08;
  } else if(action==='faint'){
    c.root.rotation.z=-1.25*q;c.root.position.y=1.05*q;
    c.leftArm.rotation.z=-.9*q;c.rightArm.rotation.z=.72*q;
    c.leftLeg.rotation.x=.18*q;c.rightLeg.rotation.x=-.18*q;
  } else if(action==='idle'){
    c.root.position.y=Math.sin(t*1.8)*.018;
    c.head.rotation.y=Math.sin(t*1.1)*.025;
  }
}
function stageShot(s){
 buildEnvironment(s.environment||'school');characters.clear();
 if(s.extra==='card'){cube(world,3.4,3.8,1.1,3.2,2.2,.18,0x1d2937);cube(world,3.4,4.35,1.0,2.55,.12,.08,0x9db5c4);cube(world,2.75,3.55,.98,.75,.48,.08,0x75a6b8);cube(world,4.15,3.55,.98,.45,.48,.08,0xc95b5b);cube(world,4.15,3.55,.91,.08,.58,.05,0xc95b5b);}
 (s.characters||[]).forEach((name,i)=>{const c=makeCharacter(name),pos=(s.positions||[])[i]||[0,0,0];c.home.set(pos[0],pos[1],pos[2]);c.root.position.copy(c.home);c.homeYaw=(s.rotations||[])[i]||0;c.root.rotation.y=c.homeYaw;world.add(c.root);characters.set(name,c);});
 document.querySelector('#title').textContent='';
}
let lastShot=-1;
window.renderAt=(t,caption='')=>{
 const shots=story.shots;let i=shots.findIndex(s=>t>=s.start&&t<s.end);if(i<0)i=shots.length-1;const s=shots[i];
 if(i!==lastShot){stageShot(s);lastShot=i;}
 const p=Math.max(0,Math.min(1,(t-s.start)/Math.max(.001,s.end-s.start)));
 for(const [name,c] of characters){
   const idx=(s.characters||[]).indexOf(name);
   const action=(s.actions||{})[name]||'idle';
   const partner=(s.characters||[]).find(n=>n!==name&&(
     action==='kiss'?(s.actions||{})[n]==='kiss':
     ['talk','argue','reject'].includes(action)?(s.actions||{})[n]!=='idle':true
   ));
   const target=partner?characters.get(partner)?.home:null;
   const rawEnd=(s.endPositions||[])[idx];
   const end=rawEnd?new THREE.Vector3(rawEnd[0],rawEnd[1],rawEnd[2]):null;
   actionPose(c,action,t,p,target,end);
 }
 const from=s.camera?.from||[7,5,12],to=s.camera?.to||[0,1.5,0],move=s.camera?.move||'push';
 let x=from[0],y=from[1],z=from[2];
 if(move==='push'){x+=(to[0]-from[0])*.08*p;y+=.12*p;z+=(to[2]-from[2])*.08*p;}
 if(move==='pull'){x-=.3*p;z+=1*p;}
 if(move==='orbit'){x+=Math.sin(p*Math.PI)*.8;z+=Math.cos(p*Math.PI)*.5;}
 camera.position.set(x,y,z);camera.lookAt(to[0],to[1]+Math.sin(p*Math.PI)*.06,to[2]);
 document.querySelector('#caption').textContent=caption;renderer.render(scene,camera);
};
window.storyDuration=story.duration;window.renderAt(0,'');
