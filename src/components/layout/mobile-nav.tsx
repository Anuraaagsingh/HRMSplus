"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Menu } from "lucide-react";

export default function MobileNav() {
  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu" className="rounded-2xl">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72">
          <SheetHeader>
            <SheetTitle>
              <span className="font-extrabold tracking-tight text-primary">HRMS+</span>
            </SheetTitle>
          </SheetHeader>
          <nav className="mt-6 space-y-2">
            <SheetClose asChild>
              <Link href="/" className="block rounded-xl px-3 py-2 text-sm hover:bg-muted" aria-label="Home">Home</Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href="/about" className="block rounded-xl px-3 py-2 text-sm hover:bg-muted" aria-label="About">About</Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href="/features" className="block rounded-xl px-3 py-2 text-sm hover:bg-muted" aria-label="Features">Features</Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href="/pricing" className="block rounded-xl px-3 py-2 text-sm hover:bg-muted" aria-label="Pricing">Pricing</Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href="/clients" className="block rounded-xl px-3 py-2 text-sm hover:bg-muted" aria-label="Clients">Clients</Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href="/contact" className="block rounded-xl px-3 py-2 text-sm hover:bg-muted" aria-label="Contact">Contact</Link>
            </SheetClose>
          </nav>
          <Separator className="my-6" />
          <div className="space-y-3">
            <Button className="w-full rounded-2xl" aria-label="Book a Demo">Book a Demo</Button>
            <Button variant="ghost" className="w-full rounded-2xl" aria-label="Get Started">Get Started</Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}