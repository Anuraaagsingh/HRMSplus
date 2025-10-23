import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SocialLinks } from "@/components/ui/social-links";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 text-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-lg font-semibold text-white">HRMS+</h3>
            <p className="mt-2 text-sm text-white/80 max-w-sm">
              Modern HR platform to manage people, payroll, and compliance.
            </p>
            <SocialLinks />
          </div>

          <div>
            <h4 className="text-sm font-medium text-white">Company</h4>
            <Separator className="my-3 bg-white/10" />
            <ul className="space-y-2 text-sm text-white/80">
              <li>About</li>
              <li>Features</li>
              <li>Pricing</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-white">Stay in the loop</h4>
            <Separator className="my-3 bg-white/10" />
            <div className="flex gap-2">
              <Input placeholder="Enter your email" className="flex-1 bg-white/10 text-white placeholder:text-white/60 border-white/20 focus-visible:ring-white/40" />
              <Button className="rounded-2xl">Subscribe</Button>
            </div>
            <p className="mt-2 text-xs text-white/70">
              We send occasional updates. Unsubscribe anytime.
            </p>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/70">
          <p>© {new Date().getFullYear()} HRMS+. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
}