import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import Link from "next/link";

export const NavigationSheet = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="rounded-full" aria-label="Open menu">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent className="px-6 py-3">
        <div className="flex items-center gap-2">
          <Logo />
          <span className="font-extrabold tracking-tight text-lg">HRMS+</span>
        </div>

        <NavMenu orientation="vertical" className="mt-6 [&>div]:h-full" />

        <div className="mt-6 space-y-3">
          <Button asChild className="w-full rounded-full text-black dark:text-white" aria-label="Get Started">
            <Link href="/pricing">Get Started</Link>
          </Button>
          <Button asChild variant="outline" className="w-full rounded-full" aria-label="Sign In">
            <Link href="/signin">Sign In</Link>
          </Button>
          <div className="flex items-center justify-between rounded-xl border p-2">
            <span className="text-sm text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
