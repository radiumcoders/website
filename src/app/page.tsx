import Navbar from "@/components/nav-bar";
import { DotScreenShader } from "@/components/dot-shader-background";
import { Button } from "@/components/ui/button";
import { LetterSwapForward } from "@/components/ui/letter-swap";

export default function Home() {
  return (
    <>
      <main className="bg-background text-primary dark:text-primary flex h-screen w-full flex-col">
        <header className="z-9999">
          <Navbar />
        </header>
        {/* //shader background */}
        <div className="absolute inset-0">
          <DotScreenShader />
        </div>
        {/* main component */}
        <div className="flex w-full flex-1 flex-col items-center justify-center bg-transparent">
          <LetterSwapForward
            label="By Radium Coders"
            reverse={true}
            className="font-satoshi -translate-y-12"
          />
          <div className="font-instrument-serif -translate-y-12 p-4 text-6xl md:flex md:flex-col md:items-center md:justify-center md:text-7xl lg:text-8xl">
            <span className="text-primary">Elevate Your Business with </span>
            <span>a Perfect Website</span>
          </div>
          <div className="z-999 flex flex-col md:flex-row h-fit w-fit items-center justify-center gap-8">
            <Button
              size={"lg"}
              className="shadow-primary/80 shadow-[-5px_5px_41px_0px]"
            >
              Contact Now
            </Button>
            <Button variant={"outline"}>Browse Reviews</Button>
          </div>
        </div>
      </main>
    </>
  );
}
