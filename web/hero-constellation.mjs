// The cosmos is a navigation visualization of the verified story catalogue.
// Orbit/positions express editorial topics only, never a historical relationship.
export function storyPositions(stories){
 const seen=new Set(),ordered=stories.filter(s=>s?.id&&!seen.has(s.id)&&seen.add(s.id));
 const step=Math.PI*(3-Math.sqrt(5));
 return ordered.map((story,i)=>{
  const y=1-2*(i+.5)/ordered.length,r=Math.sqrt(1-y*y),a=i*step;
  return {story,x:2.45*r*Math.cos(a),y:2.45*y,z:2.45*r*Math.sin(a)};
 });
}
export function navigateFeatured(stories,id,delta){
 const sorted=[...stories].sort((a,b)=>a.sinhalaNumber-b.sinhalaNumber);
 const idx=sorted.findIndex(s=>s.id===id);
 return sorted[((idx<0?0:idx)+delta+sorted.length)%sorted.length]??null;
}
export async function mountCosmos(host,{stories,featured,lang,onOpen,onHover,onFailure,showStories=true,showVirtues=true,zoom=1}){
 const destroyers=[];let destroyed=false,renderer,group,animation,resize,visibility,THREE,visible=true;
 const shutdown=()=>{if(destroyed)return;destroyed=true;cancelAnimationFrame(animation);resize?.disconnect();visibility?.disconnect();for(const f of destroyers)f();if(group)group.traverse(o=>{o.geometry?.dispose();if(o.material){for(const m of [].concat(o.material)){m.map?.dispose();m.dispose();}}});renderer?.dispose();renderer?.forceContextLoss();};
 const fail=()=>{shutdown();if(host.isConnected)onFailure?.();};
 try{
  THREE=await import('./vendor/three/three.module.min.js');
  if(!host.isConnected)return shutdown;
  renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.8));renderer.setClearColor(0x201510,0);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  const canvas=renderer.domElement;canvas.className='cosmos-canvas';canvas.setAttribute('aria-hidden','true');host.prepend(canvas);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(39,1,.1,40);camera.position.set(0,0,9.5/zoom);
  group=new THREE.Group();scene.add(group);group.rotation.set(.22,-.25,-.04);
  scene.add(new THREE.AmbientLight(0xffeed2,1.6));
  const sun=new THREE.DirectionalLight(0xffdaa0,2.5);sun.position.set(-4,5,7);scene.add(sun);
  const storyMesh=[],positions=storyPositions(stories);
  const geometry=new THREE.SphereGeometry(.057,20,20),featuredGeometry=new THREE.SphereGeometry(.11,28,24);
  // A radial light sprite conveys a halo, not an extra graph node.
  const textureCanvas=document.createElement('canvas');textureCanvas.width=textureCanvas.height=64;
  const ctx=textureCanvas.getContext('2d'),gradient=ctx.createRadialGradient(32,32,2,32,32,32);gradient.addColorStop(0,'rgba(255,233,168,1)');gradient.addColorStop(.18,'rgba(245,188,86,.65)');gradient.addColorStop(1,'rgba(224,152,52,0)');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,64,64);const haloTex=new THREE.CanvasTexture(textureCanvas);
  const haloMaterial=new THREE.SpriteMaterial({map:haloTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  const themes=new Map();for(const item of positions){
   for(const t of item.story.themes){if(!themes.has(t.id))themes.set(t.id,{theme:t,members:[]});themes.get(t.id).members.push(item);}
   if(!showStories&&item.story.id!==featured.id)continue;
   const active=item.story.id===featured.id;
   const mesh=new THREE.Mesh(active?featuredGeometry:geometry,new THREE.MeshStandardMaterial({color:active?0xfff1be:0xe4ac40,emissive:active?0xffc65e:0xe0932c,emissiveIntensity:active?2:1.1,roughness:.34,metalness:.08}));
   mesh.position.set(item.x,item.y,item.z);mesh.userData.story=item.story;
   const halo=new THREE.Sprite(haloMaterial);halo.scale.setScalar(active?.65:.35);mesh.add(halo);
   group.add(mesh);storyMesh.push(mesh);
  }
  if(showVirtues){
   const sets=[...themes.values()];for(let i=0;i<sets.length;i++){
    const a=2*Math.PI*i/sets.length, radius=1.55, centre=new THREE.Vector3(Math.cos(a)*radius,Math.sin(a)*radius*.62,Math.cos(a*1.7)*.72);
    const vertex=new THREE.Mesh(new THREE.SphereGeometry(.044,12,12),new THREE.MeshBasicMaterial({color:0x7fb8a5}));vertex.position.copy(centre);group.add(vertex);
    // Only show actual story/theme membership arcs, derived from the data.
    for(const item of sets[i].members){if(!showStories&&item.story.id!==featured.id)continue;
     const endpoint=new THREE.Vector3(item.x,item.y,item.z),mid=centre.clone().add(endpoint).multiplyScalar(.54);
     const curve=new THREE.QuadraticBezierCurve3(centre,mid,endpoint);
     group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(18)),new THREE.LineBasicMaterial({color:0xc5a566,transparent:true,opacity:item.story.id===featured.id?.45:.12})));
    }
   }
  }
  for(let j=0;j<3;j++){
   const ringPoints=[];for(let i=0;i<=128;i++){const a=i*Math.PI/64;ringPoints.push(new THREE.Vector3(Math.cos(a)*2.68,Math.sin(a)*2.68,0));}
   const ring=new THREE.Line(new THREE.BufferGeometry().setFromPoints(ringPoints),new THREE.LineBasicMaterial({color:0xb58a4c,transparent:true,opacity:.32}));
   ring.rotation.set(.36+j*1.09,-.21+j*.65,j*.33);group.add(ring);
  }
  let seed=143;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
  const background=[];for(let i=0;i<230;i++){background.push((rand()-.5)*15,(rand()-.5)*9,-3.5-rand()*6);}
  const particles=new THREE.BufferGeometry();particles.setAttribute('position',new THREE.Float32BufferAttribute(background,3));
  const stars=new THREE.Points(particles,new THREE.PointsMaterial({color:0xe3c492,size:.022,transparent:true,opacity:.73}));scene.add(stars);
  destroyers.push(()=>{particles.dispose();stars.material.dispose();geometry.dispose();featuredGeometry.dispose();haloTex.dispose();haloMaterial.dispose();});
  const mq=matchMedia('(prefers-reduced-motion: reduce)');let mouseX=0,mouseY=0,down=null,dragged=false;
  const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
  // Invisible enlarged hit spheres remain limited to actual story positions.
  const hitGeometry=new THREE.SphereGeometry(.15,10,10),hitMaterial=new THREE.MeshBasicMaterial({visible:false});
  const hits=storyMesh.map(mesh=>{const hit=new THREE.Mesh(hitGeometry,hitMaterial);hit.position.copy(mesh.position);hit.userData.story=mesh.userData.story;group.add(hit);return hit;});
  const hit=(ev)=>{const rect=canvas.getBoundingClientRect();pointer.set((ev.clientX-rect.left)/rect.width*2-1,-(ev.clientY-rect.top)/rect.height*2+1);ray.setFromCamera(pointer,camera);return ray.intersectObjects(hits,false)[0]?.object.userData.story;};
  function move(e){const rect=canvas.getBoundingClientRect();mouseX=(e.clientX-rect.left)/rect.width-.5;mouseY=(e.clientY-rect.top)/rect.height-.5;
   if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>8){dragged=true;group.rotation.y+=(e.clientX-down.lastX)*.007;group.rotation.x+=(e.clientY-down.lastY)*.007;down.lastX=e.clientX;down.lastY=e.clientY;}
   const story=hit(e);canvas.style.cursor=story?'pointer':down?'grabbing':'grab';onHover?.(story??null);
  }
  function press(e){down={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY};dragged=false;canvas.setPointerCapture?.(e.pointerId);}
  function up(e){const story=!dragged&&hit(e);down=null;if(story)onOpen(story.id);}
  function leave(){mouseX=mouseY=0;onHover?.(null);}
  function lost(e){e.preventDefault();fail();}
  canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerdown',press);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',leave);canvas.addEventListener('pointerleave',leave);canvas.addEventListener('webglcontextlost',lost,{once:true});
  destroyers.push(()=>{canvas.removeEventListener('webglcontextlost',lost);canvas.remove();});
  resize=new ResizeObserver(()=>{const {width,height}=host.getBoundingClientRect();if(width&&height){camera.aspect=width/height;camera.position.z=(camera.aspect<1?11.5:9.5)/zoom;camera.updateProjectionMatrix();renderer.setSize(width,height,false);renderer.render(scene,camera);}});resize.observe(host);
  visibility=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;});visibility.observe(host);
  function frame(){if(destroyed)return;if(!host.isConnected){shutdown();return;}if(!visible){animation=requestAnimationFrame(frame);return;}if(!down&&!mq.matches){group.rotation.y+=.0022;group.rotation.x+=(mouseY*.35+.18-group.rotation.x)*.025;group.rotation.z+=(mouseX*.10-.04-group.rotation.z)*.03;}renderer.render(scene,camera);animation=requestAnimationFrame(frame);}
  host.dataset.engine='webgl';host.dataset.starCount=String(storyMesh.length);frame();return shutdown;
 }catch(e){fail();return shutdown;}
}
