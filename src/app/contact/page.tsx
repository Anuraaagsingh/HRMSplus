import Section from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  return (
    <main>
      <Section className="pt-24">
        <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="text-sm font-medium">Name</Label>
                <Input id="name" className="mt-2" placeholder="Your name" />
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                <Input id="email" type="email" className="mt-2" placeholder="you@company.com" />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="message" className="text-sm font-medium">Message</Label>
                <Textarea id="message" className="mt-2 min-h-[120px]" placeholder="Tell us about your needs" />
              </div>
              <div className="md:col-span-2">
                <Button className="rounded-2xl">Send Message</Button>
              </div>
            </form>
          </div>
          <div>
            <div className="rounded-2xl overflow-hidden border">
              <iframe
                title="Google Maps"
                src="https://maps.google.com/maps?q=New%20York&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-64"
              />
            </div>
            <div className="mt-4 text-sm text-muted-foreground space-y-1">
              <p>Email: hello@hrmsplus.com</p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Address: 123 Market St, New York, NY</p>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}