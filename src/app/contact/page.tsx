import Navbar from "@/components/nav-bar";
import Prism from "@/components/Prism";

function Contact() {
  return (
    <main className="bg-background flex h-screen w-full flex-col">
      <div className="absolute h-screen w-full">
        <Prism />
      </div>
      <header className="z-9999">
        <Navbar />
      </header>
      <div className="flex-1"></div>
    </main>
  );
}

export default Contact;
