import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";
import { NavigationSheet } from "./navigation-sheet";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import Link from "next/link";

const Navbar04Page = () => {
  return (
    <div className="">
      <nav className="fixed top-6 left-0 right-0 h-16 bg-background/70 backdrop-blur-md border dark:border-slate-700/70 max-w-(--breakpoint-xl) mx-auto rounded-full text-black dark:text-white z-50">
        <div className="h-full flex items-center justify-between mx-auto px-4">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <Logo />
            <span className="font-extrabold tracking-tight text-lg">HRMS+</span>
          </Link>

          {/* Desktop Menu */}
          <NavMenu className="hidden md:block" />

          <div className="flex items-center gap-3">
            {/* Desktop actions */}
            <div className="hidden md:flex items-center gap-3">
              <Button asChild variant="outline" className="rounded-full text-black dark:text-white">
                <Link href="/signin">Sign In</Link>
              </Button>
              <Button className="rounded-full text-black dark:text-white">Get Started</Button>
              <ThemeToggle />
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden">
              <NavigationSheet />
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar04Page;
