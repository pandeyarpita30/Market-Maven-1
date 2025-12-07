import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent cursor-pointer">
          SIGRO
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/#features" className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Features</Link>
          <Link href="/#solution" className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Solution</Link>
          <Link href="/#market" className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Market</Link>
          <Link href="/dashboard">
            <Button variant="default" className="bg-primary hover:bg-primary/90 text-white">
              Launch Dashboard
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-background border-b border-border p-4 flex flex-col gap-4">
          <Link href="/#features" className="text-sm font-medium hover:text-primary cursor-pointer" onClick={() => setIsOpen(false)}>Features</Link>
          <Link href="/#solution" className="text-sm font-medium hover:text-primary cursor-pointer" onClick={() => setIsOpen(false)}>Solution</Link>
          <Link href="/#market" className="text-sm font-medium hover:text-primary cursor-pointer" onClick={() => setIsOpen(false)}>Market</Link>
          <Link href="/dashboard">
            <Button className="w-full" onClick={() => setIsOpen(false)}>Launch Dashboard</Button>
          </Link>
        </div>
      )}
    </nav>
  );
}
