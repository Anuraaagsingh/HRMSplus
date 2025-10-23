"use client";
import Script from "next/script";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function SignInPage() {
  return (
    <main className="relative min-h-screen flex items-center justify-center">
      {/* Unicorn Studio interactive background */}
      <div className="absolute top-0 left-0 w-full h-screen -z-10">
        <div
          data-us-project="Ms5OzWcCBeozENeS1oo0"
          className="w-full h-full bg-gradient-to-br from-[#0F0F0F] via-[#0B0218] to-[#000000]"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Login Card overlay */}
      <div className="w-full px-6 md:px-10">
        <Card className="mx-auto max-w-md rounded-2xl bg-card/80 backdrop-blur-md border shadow-lg">
          <CardHeader className="text-center">
            <CardTitle id="signin-title" className="text-2xl font-bold">Sign in</CardTitle>
            <CardDescription>Welcome back. Please enter your details.</CardDescription>
          </CardHeader>
          <CardContent>
            <form aria-labelledby="signin-title" onSubmit={(e) => e.preventDefault()} className="grid gap-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                  className="mt-2 bg-muted border-[#2B2B2B] focus-visible:ring-[#2B2B2B]"
                />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link href="#" className="text-sm text-primary hover:underline">Forgot?</Link>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  required
                  className="mt-2 bg-muted border-[#2B2B2B] focus-visible:ring-[#2B2B2B]"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="rounded-2xl bg-white text-black hover:bg-[#9D00FF] hover:text-white transition-all ease-out duration-200 px-8 hover:px-11"
                aria-label="Sign in"
              >
                Sign in
              </Button>
              <Button
                type="button"
                variant="outline"
                className="rounded-2xl bg-white text-black border-[#2B2B2B] hover:bg-muted transition-all ease-out duration-200 px-8"
                aria-label="Sign in with Google"
              >
                {/* Simple Google icon */}
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" className="mr-2">
                  <path fill="#EA4335" d="M12 10.2v3.6h5.1c-.2 1.2-1.6 3.5-5.1 3.5-3.1 0-5.7-2.6-5.7-5.8S8.9 6.7 12 6.7c1.7 0 2.9.7 3.6 1.3l2.4-2.4C16.7 4.2 14.6 3.4 12 3.4 7.4 3.4 3.6 7.2 3.6 11.8S7.4 20.2 12 20.2c6.9 0 8.5-5.9 7.9-9.1H12z"/>
                </svg>
                Sign in with Google
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex items-center justify-center">
            <p className="text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link href="#" className="font-medium text-primary hover:underline">Create one</Link>
            </p>
          </CardFooter>
        </Card>
      </div>

      {/* UnicornStudio script loader and safe init */}
      <Script
        src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.33/dist/unicornStudio.umd.js"
        strategy="lazyOnload"
        onLoad={() => {
          try {
            const mediaQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
            const motionOK = !(mediaQuery && mediaQuery.matches);
            const conn = (navigator as any).connection;
            const goodNet = conn ? (!conn.saveData && (conn.effectiveType === "4g" || conn.effectiveType === "wifi")) : true;

            const shouldInit = motionOK && goodNet;

            if (shouldInit && typeof window !== "undefined" && (window as any).UnicornStudio) {
              const us = (window as any).UnicornStudio;
              if (!us.isInitialized) {
                us.init();
                us.isInitialized = true;
              }
            } else {
              // Keep the gradient fallback background if UnicornStudio is not initialized
              const el = document.querySelector('[data-us-project]');
              if (el) {
                (el as HTMLElement).style.backgroundImage = (el as HTMLElement).style.backgroundImage || "";
              }
            }
          } catch (e) {
            console.error("UnicornStudio init error:", e);
          }
        }}
      />
    </main>
  );
}