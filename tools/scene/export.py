"""Takes the animals, shells, jar and feeder out of the living page, as they stand."""

import functools, http.server, json, os, shutil, threading
from playwright.sync_api import sync_playwright

F = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
JS = """(name)=>{
 const b64=(a)=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
 const {tank,room}=reef.scene.debug.scenes; const g=tank.getObjectByName(name)??room.getObjectByName(name); if(!g)return '[]'; g.updateMatrixWorld(true); const out=[];
 const V=g.position.constructor;
 const tex=(t)=>{ if(!t||!t.image||!(t.image.width>2))return null; const c=document.createElement('canvas');c.width=t.image.width;c.height=t.image.height;const x=c.getContext('2d');
   if(t.image.data){const im=new ImageData(new Uint8ClampedArray(t.image.data),c.width,c.height);x.putImageData(im,0,0);} else x.drawImage(t.image,0,0); return {url:c.toDataURL('image/png'),flipY:t.flipY};};
 g.traverse(o=>{ if(!o.isMesh||!o.visible)return; const ge=o.geometry,pa=ge.attributes.position; const p=new Float32Array(pa.count*3); const v=new V();
   for(let i=0;i<pa.count;i++){ if(o.isSkinnedMesh) o.getVertexPosition(i,v); else v.fromBufferAttribute(pa,i); p.set([v.x,v.y,v.z],i*3);}
   const attrs={}; for(const k in ge.attributes){ if(k==='position')continue; const a=ge.attributes[k]; const f=new Float32Array(a.count*a.itemSize); for(let i=0;i<a.count;i++)for(let j=0;j<a.itemSize;j++)f[i*a.itemSize+j]=a.getComponent(i,j); attrs[k]={size:a.itemSize,data:b64(f)}; }
   const ix=ge.index?Uint32Array.from(ge.index.array):Uint32Array.from({length:pa.count},(_,i)=>i);
   const ms=[].concat(o.material);
   out.push({type:o.type,matrix:o.matrixWorld.toArray(),local:o.matrix.toArray(),position:b64(p),index:b64(ix),attrs,groups:ge.groups,
     mats:ms.map(m=>({color:m.color?.toArray(),rough:m.roughness,metal:m.metalness,transparent:m.transparent,opacity:m.opacity,map:tex(m.map),normal:tex(m.normalMap),bump:tex(m.bumpMap)}))});
 }); return JSON.stringify(out);}"""
HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.join(HERE, "work")
os.makedirs(os.path.join(WORK, "anim"), exist_ok=True)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


server = http.server.ThreadingHTTPServer(
    ("127.0.0.1", 0), functools.partial(Quiet, directory=os.path.join(HERE, "..", ".."))
)
threading.Thread(target=server.serve_forever, daemon=True).start()
# what they are called on the page (src/render/cast.js, room.js, bottle.js)
NAMES = dict(
    gramma="gramma",
    firefish="firefish",
    shrimp="shrimp",
    hermit="hermit",
    shell1="shell-0",
    shell2="shell-1",
    shell3="shell-2",
    feeder="feeder",
    jar="jar",
)
with sync_playwright() as p:
    b = p.chromium.launch(args=F)
    page = b.new_page(viewport={"width": 300, "height": 200})
    page.goto(f"http://127.0.0.1:{server.server_port}/index.html?debug")
    page.wait_for_function("window.ready", timeout=240000)
    page.wait_for_timeout(4000)
    for name, there in NAMES.items():
        s = page.evaluate(JS, there)
        assert json.loads(s), f"nothing on the page is called {there}"
        open(os.path.join(WORK, "anim", name + ".json"), "w").write(s)
    b.close()
# the pump: the page has it from here, as part of the reef
shutil.copy(os.path.join(HERE, "pump.json"), os.path.join(WORK, "anim", "pump.json"))
