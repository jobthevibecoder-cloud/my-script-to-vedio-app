import * as THREE from 'three';

const params = new URLSearchParams(window.location.search);
const episodeId = params.get('episode') || 'ep001';
const story = await fetch(`/episodes/${episodeId}/story.json`).then(r => {
  if (!r.ok) throw new Error(`Could not load episode ${episodeId}: HTTP ${r.status}`);
  return r.json();
});

const canvas=document.querySelector('#stage'),renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.setSize(540,960,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x10182b,28,75);const camera=new THREE.PerspectiveCamera(37,540/960,.1,150);
scene.add(new THREE.HemisphereLight(0xc9ddff,0x51402c,2.1));const sun=new THREE.DirectionalLight(0xffe4bd,2.6);sun.position.set(-8,16,10);scene.add(sun);
const skin=0xe6b58c;function mat(c){return new THREE.MeshStandardMaterial({color:c,roughness:.92});}
function box(p,x,y,z,w,h,d,c){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);p.add(m);return m;}
function building(x,z,c=0xd7c9b0,w=9,h=5){box(scene,x,h/2,z,w,h,7,c);box(scene,x,h+.3,z,w+1,.6,8,0x493a34);box(scene,x,h*.52,z-3.56,2.3,2.6,0x553d35);for(let i=-1;i<=1;i+=2)box(scene,x+i*2.8,3,z-3.58,1.7,1.5,0x83b8d4);}
function tree(x,z){box(scene,x,1.2,z,.6,2.4,.6,0x65462f);const c=new THREE.Mesh(new THREE.IcosahedronGeometry(1.5,0),mat(0x497a4e));c.position.set(x,3,z);scene.add(c);}
function character(n,c,pos,yaw=0,roll=0){const g=new THREE.Group();g.name=n;box(g,0,1.45,0,.95,1.15,.52,c);box(g,0,2.35,0,.78,.78,.72,skin);box(g,-.19,2.42,-.37,.09,.09,.04,0x202020);box(g,.19,2.42,-.37,.09,.09,.04,0x202020);box(g,0,2.77,0,.82,.18,.76,0x382c24);box(g,-.61,1.48,0,.24,1,.28,c);box(g,.61,1.48,0,.24,1,.28,c);box(g,-.25,.47,0,.32,.9,.38,0x303847);box(g,.25,.47,0,.32,.9,.38,0x303847);g.position.set(...pos);g.rotation.set(0,yaw,roll);scene.add(g);}
function clear(){for(const o of [...scene.children])if(o.isMesh||o.isGroup)scene.remove(o);}
function fixedWorld(){scene.background=new THREE.Color(0x91b8d8);scene.fog.color.copy(scene.background);box(scene,0,-.25,0,60,.5,60,0x6e8064);
 building(-10,0,0xd7d2c6,12,7);box(scene,-10,.02,-8,5,.08,35,0x555b63);
 box(scene,10,.05,-7,17,.1,20,0x7a654c);box(scene,10,5,-17,12,1,.5,0xf0e8da);
 building(-13,0,0xe4d4b5,8,4);box(scene,-2,1,7,7,2,.7,0x77563b);box(scene,-2,2.2,7,7,.25,.8,0x3d6b57);
 building(12,8,0xe3d4c0,10,5);building(22,12,0xc9d7df,9,5);tree(-18,12);tree(19,-15);for(let i=-2;i<=2;i++)tree(i*9,18);}
const colors={john:0x3767a5,jane:0xd66c91,mike:0x4e4e59,linda:0x7a9c62,friend:0xe0a84c};
function shot(s){clear();fixedWorld();(s.characters||[]).forEach((n,i)=>character(n,colors[n]||0x777777,s.positions[i]||[0,0,0],(s.rotations||[])[i]||0));if(s.extra==='card'){box(scene,0,2,-4,5,3,.15,0x1b2637);box(scene,0,2,-4.1,4.4,2.4,.05,0x283b56);}camera.position.set(...s.camera.from);camera.lookAt(...s.camera.to);document.querySelector('#title').textContent=s.label||'';}
let last=-1;window.renderAt=(t,caption='')=>{const a=story.shots;let i=a.findIndex(s=>t>=s.start&&t<s.end);if(i<0)i=a.length-1;if(i!==last){shot(a[i]);last=i;}const s=a[i],p=Math.max(0,Math.min(1,(t-s.start)/(s.end-s.start)));camera.position.set(s.camera.from[0]+Math.sin(p*Math.PI)*.16,s.camera.from[1]+Math.sin(p*Math.PI)*.08,s.camera.from[2]);camera.lookAt(...s.camera.to);document.querySelector('#caption').textContent=caption;renderer.render(scene,camera);};
window.storyDuration=story.duration;window.renderAt(0,'');
