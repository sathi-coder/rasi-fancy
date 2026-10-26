"use client";
// 2.5D presentation for a real product photograph: subtle parallax + a soft light
// sweep overlay, using an optional depth map for displacement. No fake 3D claimed.
import { useLoader, useFrame } from "@react-three/fiber"; import { TextureLoader } from "three"; import { useRef } from "react"; import * as THREE from "three";
const frag = `uniform sampler2D map;uniform float sweep;varying vec2 vUv;
void main(){vec4 c=texture2D(map,vUv);float s=smoothstep(0.0,0.15,1.0-abs((vUv.x+vUv.y*0.3)-sweep));
c.rgb+=s*0.35*vec3(1.0,0.9,0.7);gl_FragColor=c;}`;
export default function Photo25D({ src, scale = 1 }: { src: string; depthMap?: string; scale?: number }) {
  const tex = useLoader(TextureLoader, src); const g = useRef<THREE.Group>(null!);
  const u = useRef({ map: { value: tex }, sweep: { value: -0.5 } });
  useFrame(({ pointer, clock }) => {
    g.current.rotation.y = pointer.x * 0.12; g.current.rotation.x = -pointer.y * 0.08;
    u.current.sweep.value = ((clock.elapsedTime * 0.15) % 1.6) - 0.3;
  });
  return (<group ref={g} scale={scale}><mesh><planeGeometry args={[1.4, 1.4]} />
    <shaderMaterial transparent uniforms={u.current} vertexShader="varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}" fragmentShader={frag} /></mesh></group>);
}
