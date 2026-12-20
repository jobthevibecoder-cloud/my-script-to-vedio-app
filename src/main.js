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
 setBackground(0x899eac);ground(0x4d565e);
 // Full fitness-club shell: deep rear wall, side walls and a high industrial ceiling.
 cube(world,0,5,-9,30,10,.55,0x687a83);cube(world,-15,5,0,.55,10,18,0x62727c);cube(world,15,5,0,.55,10,18,0x62727c);cube(world,0,10,0,30,.35,18,0x3e4c55);
 // Bright upper windows and broad mirror panels make the room feel open and occupied.
 for(let x=-11;x<=11;x+=5.5){cube(world,x,7.45,-8.64,4.2,2.25,.12,0xa8cbd4);cube(world,x,7.45,-8.52,.1,2.35,.08,0xe4e1d5);cube(world,x,7.45,-8.51,4.3,.1,.08,0xe4e1d5);}
 for(let x=-10;x<=10;x+=5){cube(world,x,4.45,-8.61,4.25,3.4,.12,0x253640);cube(world,x,4.45,-8.5,4.03,3.18,.05,0x78949d);cube(world,x,4.45,-8.43,.07,3.15,.04,0xc5d0ce);}
 // Rubber training lanes and floor markings.
 for(let x=-13;x<=13;x+=2.6)cube(world,x,.012,0,2.45,.025,17,0x657079);
 for(let x of [-8,0,8])cube(world,x,.035,0,.07,.02,16,0xe5d8bc);
 for(let z of [-6,0,6])cube(world,0,.036,z,27,.02,.06,0x9aa4a6);
 // Long dumbbell rack, with visible paired weights along the left wall.
 cube(world,-11,.75,-3.2,5.4,.22,1.15,0x27343b);cube(world,-11,1.25,-3.2,5.1,.16,.95,0x879398);
 for(let i=0;i<7;i++){const x=-13.1+i*.7;const g=new THREE.Group();world.add(g);const bar=new THREE.Mesh(new THREE.CylinderGeometry(.065,.065,.62,10),mat(0x9ea6a8));bar.rotation.z=Math.PI/2;bar.position.set(x,1.63,-3.2);g.add(bar);for(const dx of [-.34,.34]){const plate=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.16,10),mat(0x303942));plate.rotation.z=Math.PI/2;plate.position.set(x+dx,1.63,-3.2);g.add(plate);}}
 // Adjustable bench and a second flat bench in the foreground-side lane.
 cube(world,-7,.75,-.7,3.6,.22,1.05,0x2b353d);cube(world,-7,1.08,-.7,3.25,.35,.9,0x8c5d46);
 for(const x of [-8.35,-5.65])cube(world,x,.4,-.7,.16,.8,.16,0x323d45);
 cube(world,-1,.62,-5.4,3.1,.2,1.05,0x303b43);cube(world,-1,.96,-5.4,2.9,.38,.9,0x775540);
 // Squat rack / power cage with barbell and large plates.
 for(const x of [5.6,9.7]){cube(world,x,2.8,-4.4,.22,5.6,.22,0x313d45);cube(world,x,2.8,-4.4,.42,.12,.42,0x59656b);for(let y=1;y<5;y+=.65)cube(world,x,y,-4.25,.28,.08,.08,0xb4a27e);}
 cube(world,7.65,4.35,-4.4,4.5,.15,.15,0xb3bdc0);
 for(const x of [5.45,9.85]){const plate=new THREE.Mesh(new THREE.CylinderGeometry(.58,.58,.22,12),mat(0x303a42));plate.rotation.z=Math.PI/2;plate.position.set(x,4.35,-4.4);world.add(plate);}
 // Two treadmills along the right-side lane.
 for(const x of [11.4,12.9]){cube(world,x,.55,1.1,1.1,.18,3.1,0x252f37);cube(world,x,.68,1.1,.85,.08,2.65,0x4a555c);for(const dx of [-.42,.42]){cube(world,x+dx,1.45,-.05,.09,1.8,.09,0x313c44);cube(world,x+dx,2.35,.55,.1,.1,1.4,0x89979b);}cube(world,x,2.4,-.02,1,.12,.12,0x303b43);}
 // Storage lockers, water station and wall-mounted fitness boards.
 for(let x=-13;x<=-9;x+=1.35){cube(world,x,2.1,-8.15,1.1,4.1,.18,0x52636c);cube(world,x,2.1,-8.02,.9,3.9,.05,0x74858a);cube(world,x+.32,2.1,-7.96,.05,.25,.04,0xc8b58d);}
 cube(world,13.65,1.8,-6.9,1.1,3.4,.8,0x9fb8b9);cube(world,13.65,3.6,-6.9,1.15,.18,.85,0xd8dfd8);
 cube(world,0,6.2,-8.28,3.8,1.1,.12,0x263d49);cube(world,0,6.2,-8.18,3.45,.82,.05,0xc1d2d0);
 // Ceiling beams and bright rectangular light panels.
 for(let x=-12;x<=12;x+=6){cube(world,x,9.74,0,.18,.12,17,0x65727a);cube(world,x,9.58,-1,2.5,.1,1.25,0xf4e8c9);}
 for(let z of [-5,2,7])cube(world,0,9.82,z,27,.08,.15,0x35444e);
 // Entrance door and reception-style divider at the far side.
 cube(world,13.8,3.2,-8.55,1.8,6.4,.16,0x43535b);cube(world,13.8,3.2,-8.43,1.45,6.05,.05,0x8caeb4);
 cube(world,10.8,1.1,-7.3,3.2,.2,1.2,0x6c5644);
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
 setBackground(0x8b9aaa);ground(0x718064);
 // Residential plot and a broad paved street/drive leading to the front path.
 cube(world,0,.15,1,46,.3,38,0x879078);cube(world,0,-.02,17,48,.12,5,0x555e61);cube(world,0,.045,17,48,.025,.12,0xd9c99f);
 // Low front boundary fence with a deliberate pedestrian gate opening.
 for(let x=-20;x<=1;x+=3){cube(world,x,1.05,12,.18,2.1,.18,0x795b43);cube(world,x,2.1,12,.18,.16,.18,0xc2a77d);}
 for(let x=14;x<=20;x+=3){cube(world,x,1.05,12,.18,2.1,.18,0x795b43);cube(world,x,2.1,12,.18,.16,.18,0xc2a77d);}
 for(let z of [10.2,11.1]){cube(world,-9.5,1.4,z,21,.13,.13,0xc2a77d);cube(world,17,1.4,z,6,.13,.13,0xc2a77d);}
 // House body, side return walls, pitched roof, fascia and chimney.
 cube(world,0,4.8,-8,24,9.6,.8,0xd7c5aa);cube(world,-11.6,4.8,-3,.8,9.6,10,0xc9b89f);cube(world,11.6,4.8,-3,.8,9.6,10,0xc9b89f);
 const a=cube(world,-6.1,10,-7.7,13,.42,11,0x59433a);a.rotation.z=-.42;const b=cube(world,6.1,10,-7.7,13,.42,11,0x59433a);b.rotation.z=.42;cube(world,0,10.9,-7.7,.35,.4,12,0x493a34);
 cube(world,-9.8,11,-7.8,1.8,3.6,1.5,0xb9aa95);cube(world,-9.8,13,-7.8,2.1,.25,1.8,0x59433a);
 cube(world,0,5.1,-8.48,22,.25,.18,0xe7d9c4);cube(world,-11.4,4.8,-2,.25,9.3,9.8,0xbca98f);
 // Window frames, glazing crossbars and flower boxes.
 for(const x of [-8,-2]){cube(world,x,4.9,-8.48,3.2,3.1,.18,0x6a4b38);cube(world,x,4.9,-8.36,2.8,2.7,.08,0x9fc1c9);cube(world,x,4.9,-8.29,.12,2.7,.08,0xe6d8c0);cube(world,x,4.9,-8.28,2.8,.12,.08,0xe6d8c0);cube(world,x,3.25,-8.3,3.5,.2,.5,0xe3d2b8);cube(world,x,3.02,-8.05,2.6,.28,.42,0x6c7650);for(let j=0;j<4;j++){const f=new THREE.Mesh(new THREE.IcosahedronGeometry(.22,0),mat([0xc87567,0xe0b85d,0x9aaf79][j%3]));f.position.set(x-1+j*.65,3.28,-8.05);world.add(f);}}
 // Main entrance, glass side light, porch canopy, trim, columns and layered steps.
 cube(world,7.5,3.4,-8.48,2.7,6.8,.22,0x563d31);cube(world,7.5,3.4,-8.32,2.35,6.45,.06,0x6d4937);cube(world,8.45,3.25,-8.2,.12,.32,.12,0xd8b66e);
 cube(world,9.7,3.6,-8.35,.9,4.7,.1,0x9bc2c5);cube(world,9.7,3.6,-8.27,.08,4.6,.04,0xe9ddca);
 cube(world,7.5,7.1,-7.4,8,.24,3.2,0x59453a);cube(world,7.5,7.24,-7.4,8.4,.16,3.45,0x9c8063);
 cube(world,7.5,.35,-5.2,8,.7,6.3,0xa88b6b);cube(world,7.5,.8,-7.5,7,.2,2.1,0x765c49);
 for(const x of [4.1,10.9]){cube(world,x,2.8,-7.4,.28,5.6,.28,0xe4d3b7);cube(world,x,5.7,-7.4,.55,.22,.55,0xb79b79);}
 cube(world,7.5,.16,-1.8,5.8,.32,2.4,0xbba88c);cube(world,7.5,.1,2.2,4.4,.2,6,0xc7b99f);cube(world,7.5,.08,6.7,3.4,.16,4,0xd2c4a8);
 // Clearly visible stepping stones linking the gate, lawn and front steps.
 for(let i=0;i<9;i++)cube(world,7.5,.12,8.9-i*1.25,3.25,.16,1.02,i%2?0xc9b99d:0xb8a88f);
 // Porch bench, wall lights, planters and mail box at the gate.
 cube(world,2.8,.72,-6.2,2.4,.18,.65,0x805a3f);for(const x of [1.9,3.7])cube(world,x,.38,-6.2,.12,.7,.12,0x563f31);
 for(const x of [3.4,11.5]){cube(world,x,4.8,-8.02,.32,.8,.22,0x53483d);const glow=new THREE.Mesh(new THREE.SphereGeometry(.19,10,8),mat(0xf2dca2));glow.position.set(x,4.65,-7.88);world.add(glow);}
 cube(world,12.5,1.15,9.7,.7,1.4,.7,0x70513b);cube(world,12.5,1.9,9.7,1.05,.25,.85,0x8b684c);
 // Garden beds, shrubs, flower clusters and mature trees for a sense of place.
 for(const [x,z] of [[-10,-2],[-5,-1],[0,-1],[12,-2],[14,4],[-15,4]]){cube(world,x,.22,z,2.4,.44,3.4,0x5c704d);for(let j=0;j<4;j++){const bush=new THREE.Mesh(new THREE.IcosahedronGeometry(.58,1),mat([0x53774d,0x648451,0x496b49][j%3]));bush.position.set(x-.7+j*.46,.86,z);world.add(bush);}for(let j=0;j<3;j++){const bloom=new THREE.Mesh(new THREE.IcosahedronGeometry(.17,0),mat([0xc87567,0xe1bd65,0xe1ddd0][j]));bloom.position.set(x-.55+j*.55,1.15,z-.12);world.add(bloom);}}
 for(const [x,z] of [[-17,2],[-15,-7],[17,5],[17,-4],[0,15]])tree(x,z);
 // Front walkway lights and a small boundary gate.
 for(const x of [2.8,12.2]){cube(world,x,.55,3,.16,1.1,.16,0x4a4b43);const lamp=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),mat(0xf2dca2));lamp.position.set(x,1.2,3);world.add(lamp);}
 cube(world,5.4,1.2,12,.12,2.3,.12,0x795b43);cube(world,9.6,1.2,12,.12,2.3,.12,0x795b43);cube(world,7.5,2.1,12,4.3,.15,.15,0xc2a77d);
}
function buildLivingroom(){
 setBackground(0x6f7b85);ground(0x6b5b50);cube(world,0,4.5,-7,24,9,.45,0xd8c5aa);cube(world,-12,4.5,0,.45,9,15,0xcdb99f);cube(world,12,4.5,0,.45,9,15,0xcdb99f);cube(world,0,9,0,24,.25,15,0x55483f);
 cube(world,0,.08,0,22,.12,13,0x8c735e);cube(world,0,.18,1,12,.12,7,0x9c8066);cube(world,-4,.8,-3,6,1.1,1.6,0x536a66);cube(world,-4,1.5,-3.6,6,1.2,.55,0x657d77);cube(world,-6.7,1.15,-3,.45,1.3,1.6,0x455b56);cube(world,-1.3,1.15,-3,.45,1.3,1.6,0x455b56);
 cube(world,1,.65,-.2,4,.22,2.4,0x76523c);for(const x of [-.6,2.6])for(const z of [-1,.6])cube(world,x,.32,z,.14,.7,.14,0x533c30);cube(world,8,1.2,-6,5,2.4,1,0x72513d);cube(world,-7,4.5,-6.65,3.2,2.5,.15,0x72513d);cube(world,-7,4.5,-6.53,2.9,2.2,.05,0x9db7bc);
 cube(world,9,3,-1,.18,6,.18,0x51483e);const shade=new THREE.Mesh(new THREE.ConeGeometry(.8,1.1,8),mat(0xe0c69a));shade.position.set(9,6,-1);world.add(shade);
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
 const desiredFov=s.camera?.fov||34;if(camera.fov!==desiredFov){camera.fov=desiredFov;camera.updateProjectionMatrix();}
 let x=from[0],y=from[1],z=from[2];
 if(move==='push'){x+=(to[0]-from[0])*.08*p;y+=.12*p;z+=(to[2]-from[2])*.08*p;}
 if(move==='pull'){x-=.3*p;z+=1*p;}
 if(move==='orbit'){x+=Math.sin(p*Math.PI)*.8;z+=Math.cos(p*Math.PI)*.5;}
 camera.position.set(x,y,z);camera.lookAt(to[0],to[1]+Math.sin(p*Math.PI)*.06,to[2]);
 document.querySelector('#caption').textContent=caption;renderer.render(scene,camera);
};
window.storyDuration=story.duration;window.renderAt(0,'');
