"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { ThemeToggle } from "./ui/theme-toggle";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const MotionLink = motion(Link);

  const navLinks = [
    { name: "home", href: "/" },
    { name: "about", href: "/about" },
    { name: "contact", href: "/contact" },
    { name: "services", href: "/services" },
  ];
  return (
    <nav className="instrument bg-background/90 z-9999 m-2 flex items-center justify-between rounded-md border p-1 backdrop-blur-2xl lg:m-4 lg:mx-auto lg:max-w-4xl">
      <div className="border-primary/10 flex items-center rounded-md border p-1">
        <Image
          alt="logo"
          width={100}
          height={100}
          className="size-10 rounded-md"
          src={"/logo.png"}
        />
      </div>

      <div className="hidden gap-4 pr-3 lg:flex lg:items-center lg:justify-center">
        {navLinks.map((name) => {
          return (
            <MotionLink
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: 0.3 * navLinks.indexOf(name),
                ease: "easeInOut",
              }}
              key={name.href}
              href={name.href}
              className="text-primary/80 hover:text-primary text-lg font-medium"
            >
              {name.name.charAt(0).toUpperCase() + name.name.slice(1)}
            </MotionLink>
          );
        })}
        <div>
          <ThemeToggle />
        </div>
      </div>
      <div className="flex lg:hidden">
        <Button
          onClick={() => {
            setIsOpen(!isOpen);
          }}
          variant={"outline"}
        >
          <Menu />
        </Button>
      </div>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.1, ease: "easeInOut" }}
          className="bg-background absolute top-18 right-0 bottom-0 left-0 z-9999 flex flex-col items-center justify-center gap-4 p-4 lg:hidden"
        >
          {navLinks.map((link) => (
            <MotionLink
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: 0.1 * navLinks.indexOf(link),
                ease: "easeInOut",
              }}
              key={link.href}
              href={link.href}
              className="text-primary/80 hover:text-primary text-5xl font-medium"
              onClick={() => setIsOpen(false)}
            >
              {link.name.charAt(0).toUpperCase() + link.name.slice(1)}
            </MotionLink>
          ))}
        </motion.div>
      )}
    </nav>
  );
}

export default Navbar;
