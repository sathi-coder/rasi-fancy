import Image from "next/image";
export default function Fallback() { return <div className="aspect-square max-h-[520px] mx-auto grid place-items-center rounded-[2rem] bg-gradient-to-br from-blush/60 to-ivory"><Image src="/images/logo.png" alt="Rasi Fancy logo" width={420} height={420} className="mix-blend-multiply w-3/4 h-auto" /></div>; }
