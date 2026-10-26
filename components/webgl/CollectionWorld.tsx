"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber"; import { useMemo, useRef, useState } from "react"; import * as THREE from "three";
import { categories } from "@/lib/data"; import { useTier } from "@/lib/perf";
const pal = [["#5A1020", "#D6B06A"], ["#2A1218", "#B8924A"], ["#8A3B4A", "#F3D9D6"], ["#3B0F1B", "#E9C6C1"], ["#6B1526", "#FBF6EC"], ["#14070C", "#B8924A"], ["#7A1A2E", "#E9C6C1"], ["#2A2124", "#D6B06A"]];
// Placeholder texture; if `image` is set in lib/data.ts (4:5 photo), it replaces the placeholder automatically.
function makeTex(i: number, image?: string) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 640; const g = c.getContext("2d")!;
  const gr = g.createLinearGradient(0, 0, 512, 640); gr.addColorStop(0, pal[i % 8][0]); gr.addColorStop(1, pal[i % 8][1]); g.fillStyle = gr; g.fillRect(0, 0, 512, 640);
  g.fillStyle = "rgba(255,255,255,.6)"; g.font = "italic 40px serif"; g.textAlign = "center"; g.fillText("[ADD PHOTO]", 256, 330);
  const t = new THREE.CanvasTexture(c);
  if (image) new THREE.TextureLoader().load(image, (x) => { t.image = x.image; t.needsUpdate = true; }, undefined, () => {});
  return t;
}
const frag = `uniform sampler2D a,b;uniform float m,t;varying vec2 v;
void main(){float n=sin(v.x*9.+t)*.5+sin(v.y*7.-t*.8)*.5;vec2 d=vec2(n,n*.6)*.07*sin(m*3.14159);
gl_FragColor=mix(texture2D(a,v+d*m),texture2D(b,v-d*(1.-m)),smoothstep(0.,1.,m));}`;
function Plane({ index }: { index: number }) {
  const { viewport } = useThree(); const mat = useRef<THREE.ShaderMaterial>(null!);
  const tex = useMemo(() => categories.map((c: any, i) => makeTex(i, c.image)), []);
  const st = useRef({ from: 0, to: 0, m: 1 });
  const uniforms = useMemo(() => ({ a: { value: tex[0] }, b: { value: tex[0] }, m: { value: 1 }, t: { value: 0 } }), [tex]);
  useFrame((s, dt) => { const k = st.current;
    if (k.to !== index) { k.from = k.to; k.to = index; k.m = 0; uniforms.a.value = tex[k.from]; uniforms.b.value = tex[k.to]; }
    k.m = Math.min(1, k.m + dt * 1.6); uniforms.m.value = k.m; uniforms.t.value = s.clock.elapsedTime; });
  return <mesh scale={[viewport.width, viewport.height, 1]}><planeGeometry /><shaderMaterial ref={mat} uniforms={uniforms} vertexShader="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}" fragmentShader={frag} /></mesh>;
}
export default function CollectionWorld() {
  const [i, setI] = useState(0), tier = useTier();
  return (<section id="collections" className="bg-[#14070C] text-ivory scroll-mt-0 px-6 md:px-16 py-24 grid md:grid-cols-[1fr_0.9fr] gap-10 items-center min-h-screen">
    <div><h2 className="sr-only">Explore our collections</h2>
      <ul>{categories.map((c, n) => (<li key={c.name}>
        <button onMouseEnter={() => setI(n)} onFocus={() => setI(n)} onClick={() => setI(n)} data-cursor="VIEW" aria-pressed={i === n}
          className={`font-serif text-4xl md:text-6xl leading-tight text-left transition-all duration-500 ${i === n ? "translate-x-4 text-ivory" : "text-ivory/35 hover:text-ivory/70"}`}>{c.name}</button>
        {i === n && <p className="text-sm text-ivory/70 ml-4 md:hidden">{c.desc}</p>}</li>))}</ul>
      <p className="mt-6 text-ivory/70 hidden md:block max-w-xs ml-4">{(categories[i] as any).desc}</p></div>
    <div className="aspect-[4/5] rounded-sm overflow-hidden max-h-[75vh] mx-auto w-full max-w-md bg-wine">
      {tier && tier !== "static" && <Canvas dpr={1.5} orthographic camera={{ zoom: 1, position: [0, 0, 5] }} role="img" aria-label={`${categories[i].name} preview`}><Plane index={i} /></Canvas>}</div>
  </section>);
}
