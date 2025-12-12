import Navbar from "@/components/nav-bar";
import { DotScreenShader } from "@/components/dot-shader-background";


export default function Home() {
  return (
    <>
      <main className="bg-background text-primary dark:text-primary flex h-screen w-full flex-col">
        <header className="z-9999">
          <Navbar />
        </header>
        <div className="absolute inset-0">
          <DotScreenShader />
        </div>
        <div className="bg-background flex w-full flex-1 items-center justify-center">
          <div className="font-instrument-serif -translate-y-12 p-4 text-6xl md:flex md:flex-col md:items-center md:justify-center md:text-7xl lg:text-8xl">
            <span className="text-primary">Elevate Your Business with </span>
            <span>a Perfect Website</span>
          </div>
        </div>
      </main>
    </>
  );
}
