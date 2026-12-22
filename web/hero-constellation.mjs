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
// Place measured label rectangles in CSS pixels; active story wins every collision.
export function layoutLabels(items,width,height,{limit=6,padding=6,reserve=52}={}){
 const boxes=[],placed=[];
 const sorted=[...items].sort((a,b)=>Number(b.active)-Number(a.active)||b.depth-a.depth||a.id.localeCompare(b.id));
 for(const item of sorted){
  if(placed.length>=limit)break;
  if(item.depth<0)continue;
  if(item.kind==='virtue'&&placed.some(x=>x.kind==='virtue'))continue;
  if(item.kind==='story'&&placed.length===limit-1&&!placed.some(x=>x.kind==='virtue')&&sorted.some(x=>x.kind==='virtue'&&x.depth>=0))continue;
  const w=Math.min(item.width,width-padding*2),h=item.height,gap=7;
  if(!item.active&&(item.x<0||item.x>width||item.y<0||item.y>height-reserve))continue;
  const offsets=[[gap,-h/2],[-w-gap,-h/2],[-w/2,gap],[-w/2,-h-gap],[gap,-h-gap],[-w-gap,gap]];
  for(const [dx,dy] of offsets){
   const x=Math.max(padding,Math.min(width-w-padding,item.x+dx)),y=Math.max(padding,Math.min(height-reserve-h,item.y+dy));
   const box={x,y,w,h};
   if(y<padding||x+w>width-padding||y+h>height-reserve)continue;
   if(!item.active&&items.some(other=>other.id!==item.id&&other.kind==='story'&&other.depth>=0&&other.x>=x-6&&other.x<=x+w+6&&other.y>=y-6&&other.y<=y+h+6))continue;
   if(boxes.some(b=>x<b.x+b.w+4&&x+w+4>b.x&&y<b.y+b.h+4&&y+h+4>b.y))continue;
   boxes.push(box);placed.push({...item,...box});break;
  }
 }
 return placed;
}
export function localizedStoryLabel(story,lang){return (lang==='si'?'අංක '+String(story.sinhalaNumber).padStart(3,'0'):story.id.toUpperCase())+' · '+(story.title[lang]??story.title.en);}
export async function mountCosmos(host,{slots=[],onQueued,onPreview,stories,featured,lang,onOpen,onHover,onFailure,showStories=true,showVirtues=true,zoom=1,thread=null}){
 const destroyers=[];let destroyed=false,renderer,group,animation,resize,visibility,THREE,visible=true;
 const shutdown=()=>{if(destroyed)return;destroyed=true;cancelAnimationFrame(animation);resize?.disconnect();visibility?.disconnect();for(const f of destroyers)f();if(group)group.traverse(o=>{o.geometry?.dispose();if(o.material){for(const m of [].concat(o.material)){m.map?.dispose();m.dispose();}}});renderer?.dispose();renderer?.forceContextLoss();};
 const fail=()=>{shutdown();if(host.isConnected)onFailure?.();};
 try{
  THREE=await import('./vendor/three/three.module.min.js');
  if(!host.isConnected)return shutdown;
  const surface=document.createElement('canvas');
  const context=surface.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!context){fail();return shutdown;}
  renderer=new THREE.WebGLRenderer({canvas:surface,context,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.8));renderer.setClearColor(0x201510,0);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  const canvas=renderer.domElement;canvas.className='cosmos-canvas';canvas.setAttribute('aria-hidden','true');host.prepend(canvas);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(39,1,.1,40);camera.position.set(0,0,9.5/zoom);
  group=new THREE.Group();scene.add(group);group.rotation.set(-.65,-1.55,-.04);
  scene.add(new THREE.AmbientLight(0xffeed2,1.6));
  const sun=new THREE.DirectionalLight(0xffdaa0,2.5);sun.position.set(-4,5,7);scene.add(sun);
  const storyMesh=[],positions=storyPositions(stories),labelEntries=[];let activeThread=null,threadLinks=null,flightTarget=null,lookTarget=new THREE.Vector3(),nextLook=new THREE.Vector3();
  const overlay=document.createElement('div');overlay.className='cosmos-label-layer';overlay.setAttribute('aria-label',lang==='si'?'කතා සහ ගුණාංග නම්':'Story and virtue labels');host.append(overlay);destroyers.push(()=>overlay.remove());
  function addLabel(object,id,text,kind,active=false,story=null){
   const el=document.createElement(story?'button':'span');if(story)el.type='button';el.className='cosmos-map-label '+kind+(active?' active':'');el.dataset.labelId=id;el.dataset.labelKind=kind;el.textContent=story&&zoom<=1?text.split(' · ')[0]:text;
   el.title=text;el.setAttribute('aria-label',text);el.style.visibility='hidden';
   if(story){el.addEventListener('click',()=>onOpen(story.id));el.addEventListener('pointerenter',()=>onHover?.(story));el.addEventListener('pointerleave',()=>onHover?.(null));el.addEventListener('focus',()=>onHover?.(story));el.addEventListener('blur',()=>onHover?.(null));}
   overlay.append(el);labelEntries.push({object,id,kind,active,el});
  }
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
   group.add(mesh);storyMesh.push(mesh);addLabel(mesh,item.story.id,localizedStoryLabel(item.story,lang),'story',active,item.story);
  }
  if(showVirtues){
   const sets=[...themes.values()];for(let i=0;i<sets.length;i++){
    const a=2*Math.PI*i/sets.length, radius=1.55, centre=new THREE.Vector3(Math.cos(a)*radius,Math.sin(a)*radius*.62,Math.cos(a*1.7)*.72);
    const vertex=new THREE.Mesh(new THREE.SphereGeometry(.044,12,12),new THREE.MeshBasicMaterial({color:0xcd9e56}));vertex.position.copy(centre);group.add(vertex);addLabel(vertex,sets[i].theme.id,sets[i].theme[lang]??sets[i].theme.en,'virtue');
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
  // Keep numbered catalogue slots separate from attested story objects.
  const pending=slots.filter(slot=>!slot.story);
  const cloud=storyPositions(pending.map(slot=>({id:String(slot.number)})));
  const points=new THREE.BufferGeometry().setFromPoints(cloud.map(p=>new THREE.Vector3(-p.z,p.y,p.x)));
  const stars=new THREE.Points(points,new THREE.PointsMaterial({color:0xe3ae65,size:.033,transparent:true,opacity:.64}));
  group.add(stars);
  host.dataset.queuedCount=String(pending.length);
  host.dataset.catalogueCount=String(pending.length+positions.length);
  destroyers.push(()=>{geometry.dispose();featuredGeometry.dispose();haloTex.dispose();haloMaterial.dispose();});
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  function setThread(state){
   activeThread=state;
   if(threadLinks){group.remove(threadLinks);threadLinks.geometry.dispose();threadLinks.material.dispose();threadLinks=null;}
   for(const label of labelEntries)if(label.kind==='story'){label.active=label.id===(state?.active??featured.id);label.el.classList.toggle('active',label.active);label.object.material.emissiveIntensity=label.active?2.8:1.1;}
   if(!state){flightTarget=new THREE.Vector3(0,0,(camera.aspect<1?11.5:9.5)/zoom);nextLook.set(0,0,0);delete host.dataset.threadActive;delete host.dataset.threadLinks;return;}
   const points=state.ids.map(id=>positions.find(p=>p.story.id===id)).filter(Boolean).map(p=>new THREE.Vector3(p.x,p.y,p.z));
   if(points.length>1){threadLinks=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color:0xffd274,transparent:true,opacity:.95,depthTest:false}));group.add(threadLinks);}
   const active=positions.find(p=>p.story.id===state.active);
   if(active){group.updateMatrixWorld(true);const world=new THREE.Vector3(active.x,active.y,active.z).applyMatrix4(group.matrixWorld);flightTarget=world.clone().normalize().multiplyScalar((camera.aspect<1?11.5:9.5)/zoom);nextLook.copy(world).multiplyScalar(.28);}
   host.dataset.threadActive=state.active;host.dataset.threadLinks=String(Math.max(0,points.length-1));
  }
  shutdown.setThread=setThread;
  if(thread)setThread(thread);
  let mouseX=0,mouseY=0,down=null,dragged=false;
  const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
  // Invisible enlarged hit spheres remain limited to actual story positions.
  const hitGeometry=new THREE.SphereGeometry(.15,10,10),hitMaterial=new THREE.MeshBasicMaterial({visible:false});
  const hits=storyMesh.map(mesh=>{const hit=new THREE.Mesh(hitGeometry,hitMaterial);hit.position.copy(mesh.position);hit.userData.story=mesh.userData.story;group.add(hit);return hit;});
  const hit=(ev)=>{const rect=canvas.getBoundingClientRect();pointer.set((ev.clientX-rect.left)/rect.width*2-1,-(ev.clientY-rect.top)/rect.height*2+1);ray.setFromCamera(pointer,camera);const indexed=ray.intersectObjects(hits,false)[0];
   if(indexed)return indexed.object.userData.story;
   ray.params.Points.threshold=.068;
   const match=ray.intersectObject(stars,false)[0];
   return match?pending[match.index]:null;};
  function move(e){const rect=canvas.getBoundingClientRect();mouseX=(e.clientX-rect.left)/rect.width-.5;mouseY=(e.clientY-rect.top)/rect.height-.5;
   if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>8){dragged=true;if(!activeThread){group.rotation.y+=(e.clientX-down.lastX)*.007;group.rotation.x+=(e.clientY-down.lastY)*.007;}down.lastX=e.clientX;down.lastY=e.clientY;}
   const story=hit(e);canvas.style.cursor=story?'pointer':down?'grabbing':'grab';if(story?.metadata)onPreview?.(story);else onHover?.(story??null);
  }
  function press(e){down={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY};dragged=false;canvas.setPointerCapture?.(e.pointerId);}
  function up(e){const story=!dragged&&hit(e);down=null;if(story?.metadata)onQueued?.(story);else if(story)onOpen(story.id);}
  function leave(){mouseX=mouseY=0;onHover?.(null);}
  function lost(e){e.preventDefault();fail();}
  canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerdown',press);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',leave);canvas.addEventListener('pointerleave',leave);canvas.addEventListener('webglcontextlost',lost,{once:true});
  destroyers.push(()=>{canvas.removeEventListener('webglcontextlost',lost);canvas.remove();});
  const world=new THREE.Vector3(),projected=new THREE.Vector3();let lastLabels=0;
  function updateLabels(force=false){
   const now=performance.now();if(!force&&now-lastLabels<90)return;lastLabels=now;
   const width=overlay.clientWidth,height=overlay.clientHeight;if(!width||!height)return;
   const reserve=Math.max(44,host.querySelector('.cosmos-hover')?.offsetHeight+22||44);
   group.updateMatrixWorld(true);camera.updateMatrixWorld(true);
   const candidates=labelEntries.map(q=>{q.object.getWorldPosition(world);projected.copy(world).project(camera);const measured=q.el.getBoundingClientRect();return {...q,x:(projected.x+1)*width/2,y:(1-projected.y)*height/2,depth:activeThread?world.dot(camera.position.clone().normalize()):world.z,width:Math.ceil(measured.width),height:Math.ceil(measured.height)};});
   const placed=layoutLabels(candidates,width,height,{limit:zoom>1?9:6,padding:6,reserve}),byId=new Map(placed.map(p=>[p.id,p]));
   for(const q of labelEntries){const p=byId.get(q.id);q.el.style.visibility=p?'visible':'hidden';q.el.tabIndex=p&&q.kind==='story'?0:-1;if(p){q.el.style.left=p.x+'px';q.el.style.top=p.y+'px';q.el.style.opacity='1';}}
   // Browsers may wrap a fallback font differently while webfonts load. Read
   // the actual post-placement DOM boxes in priority order, and fail closed
   // for any unexpected overlap until the next projection pass.
   const occupied=[];const bounds=overlay.getBoundingClientRect();
   for(const p of placed){
    const r=p.el.getBoundingClientRect();
    if(!p.active&&(r.left<bounds.left||r.right>bounds.right||r.top<bounds.top||r.bottom>bounds.bottom-reserve||occupied.some(b=>r.left<b.right+3&&r.right+3>b.left&&r.top<b.bottom+3&&r.bottom+3>b.top))){p.el.style.visibility='hidden';p.el.tabIndex=-1;}
    else occupied.push(r);
   }
   host.dataset.visibleLabels=String(occupied.length);
  }
  document.fonts?.ready.then(()=>{if(!destroyed)updateLabels(true);});
  resize=new ResizeObserver(()=>{const {width,height}=host.getBoundingClientRect();if(width&&height){camera.aspect=width/height;if(activeThread)setThread(activeThread);else camera.position.set(0,0,(camera.aspect<1?11.5:9.5)/zoom);camera.updateProjectionMatrix();renderer.setSize(width,height,false);renderer.render(scene,camera);updateLabels(true);}});resize.observe(host);
  visibility=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;});visibility.observe(host);
  function frame(){if(destroyed)return;if(!host.isConnected){shutdown();return;}if(!visible){animation=requestAnimationFrame(frame);return;}if(flightTarget){const alpha=mq.matches?1:.10;const dir=camera.position.clone().normalize(),targetDir=flightTarget.clone().normalize();const rot=new THREE.Quaternion().setFromUnitVectors(dir,targetDir),partial=new THREE.Quaternion().slerp(rot,alpha);const radius=THREE.MathUtils.lerp(camera.position.length(),flightTarget.length(),alpha);camera.position.copy(dir.applyQuaternion(partial).multiplyScalar(radius));lookTarget.lerp(nextLook,alpha);camera.lookAt(lookTarget);if(camera.position.distanceTo(flightTarget)<.01){camera.position.copy(flightTarget);flightTarget=null;}}if(!activeThread&&!down&&!mq.matches){group.rotation.y+=.0022;group.rotation.x+=(mouseY*.35+.18-group.rotation.x)*.025;group.rotation.z+=(mouseX*.10-.04-group.rotation.z)*.03;}renderer.render(scene,camera);updateLabels();animation=requestAnimationFrame(frame);}
  host.dataset.engine='webgl';host.dataset.starCount=String(storyMesh.length);frame();return shutdown;
 }catch(e){fail();return shutdown;}
}
