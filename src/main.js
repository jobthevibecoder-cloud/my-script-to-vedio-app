import * as THREE from 'three';
import story from '../episodes/ep001/story.json';
const canvas=document.querySelector('#stage');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.setSize(540,960,false);renderer.setClearColor(0x10182b);renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x10182b,28,75);
const camera=new THREE.PerspectiveCamera(37,540/960,.1,150);
scene.add(new THREE.HemisphereLight(0xc9ddff,0x51402c,2.1));const sun=new THREE.DirectionalLight(0xffe4bd,2.6);sun.position.set(-8,16,10);scene.add(sun);
const mats={skin:0xe6b58c};function mat(c){return new THREE.MeshStandardMaterial({color:c,roughness:.92});}
function box(parent,x,y,z,w,h,d,color){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color));m.position.set(x,y,z);parent.add(m);return m;}
function ground(color=0x64765c){box(scene,0,-.25,0,60,.5,60,color);}
function building(x,z,color=0xd7c9b0,w=9,h=5){box(scene,x,h/2,z,w,h,7,color);box(scene,x,h+.3,z,w+1,.6,8,0x493a34);box(scene,x,h*.52,z-3.56,2.3,2.6,0x553d35);for(let i=-1;i<=1;i+=2)box(scene,x+i*2.8,3,z-3.58,1.7,1.5,0x83b8d4);}
function tree(x,z){box(scene,x,1.2,z,.6,2.4,.6,0x65462f);const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.5,0),mat(0x497a4e));crown.position.set(x,3,z);scene.add(crown);}
function character(name,color,position,yaw=0){const g=new THREE.Group();g.name=name;box(g,0,1.45,0,.95,1.15,.52,color);box(g,0,2.35,0,.78,.78,.72,mats.skin);box(g,-.19,2.42,-.37,.09,.09,.04,0x202020);box(g,.19,2.42,-.37,.09,.09,.04,0x202020);box(g,0,2.77,0,.82,.18,.76,0x382c24);box(g,-.61,1.48,0,.24,1,.28,color);box(g,.61,1.48,0,.24,1,.28,color);box(g,-.25,.47,0,.32,.9,.38,0x303847);box(g,.25,.47,0,.32,.9,.38,0x303847);g.position.set(...position);g.rotation.y=yaw;scene.add(g);}
function clearWorld(){for(const o of [...scene.children])if(o.isMesh||o.isGroup)scene.remove(o);}
function setupWorld(kind){scene.background=new THREE.Color(kind==='night'?0x111a34:kind==='home'?0x83b9e7:0x91b8d8);scene.fog.color.copy(scene.background);ground(kind==='home'?0x547d52:0x6e8064);
 if(['school','corridor','gym'].includes(kind)){building(-9,0,0xd7d2c6,11,6);building(11,3,0xb8c4d4,10,5);for(let i=-2;i<=2;i++)tree(i*7,12);}
 if(kind==='school')box(scene,0,.02,-9,5,.08,35,0x555b63);
 if(kind==='gym'){box(scene,0,.05,-4,15,.1,22,0x7a654c);box(scene,0,5,-14,12,1,.5,0xf0e8da);}
 if(kind==='store'){building(-8,0,0xe4d4b5,12,5);box(scene,0,1,-2,7,2,.7,0x77563b);box(scene,0,2.2,-2,7,.25,.8,0x3d6b57);}
 if(kind==='home'){building(-8,0,0xe3d4c0,11,5);building(10,4,0xc9d7df,9,5);tree(-13,10);tree(14,12);}
 if(kind==='office'){building(0,-3,0x4e6078,15,7);box(scene,0,.1,4,18,.2,12,0x343e4d);}
 if(['school','corridor','gym','home','office'].includes(kind))for(let i=-1;i<=1;i++)tree(i*12,-13);
}
const colors={john:0x3767a5,jane:0xd66c91,mike:0x4e4e59,linda:0x7a9c62,friend:0xe0a84c};
function applyShot(s){clearWorld();setupWorld(s.environment);(s.characters||[]).forEach((n,i)=>character(n,colors[n]||0x777777,s.positions[i]||[0,0,0],(s.rotations||[])[i]||0));if(s.extra==='card'){box(scene,0,2,-4,5,3,.15,0x1b2637);box(scene,0,2,-4.1,4.4,2.4,.05,0x283b56);}camera.position.set(...s.camera.from);camera.lookAt(...s.camera.to);document.querySelector('#title').textContent=s.label||'';}
let last=-1;window.renderAt=(time,caption='')=>{const shots=story.shots;let idx=shots.findIndex(s=>time>=s.start&&time<s.end);if(idx<0)idx=shots.length-1;if(idx!==last){applyShot(shots[idx]);last=idx;}const s=shots[idx],p=Math.max(0,Math.min(1,(time-s.start)/(s.end-s.start)));camera.position.x+=Math.sin(p*Math.PI)*.16;camera.position.y+=Math.sin(p*Math.PI)*.08;camera.lookAt(...s.camera.to);document.querySelector('#caption').textContent=caption;renderer.render(scene,camera);};window.storyDuration=story.duration;window.renderAt(0,'');
