import type { Config } from "tailwindcss";
export default { content:["./app/**/*.tsx","./components/**/*.tsx"],theme:{extend:{keyframes:{bar:{from:{width:"0"},to:{width:"100%"}}},colors:{wine:"#6B1526",gold:"#B8924A",ivory:"#FBF6EC",blush:"#E9C6C1",ink:"#2A2124"},fontFamily:{serif:["var(--font-serif)","serif"],sans:["var(--font-sans)","sans-serif"]}}},plugins:[]} satisfies Config;
