import Section from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactHomeSection() {
  return (
    <Section id="contact-home">

      <div className="grid md:grid-cols-2 items-start gap-8">
        <div className="space-y-4">
          <h2 id="contact-title" className="text-xl font-semibold tracking-wide text-foreground">Contact us</h2>
          <h3 className="text-3xl md:text-4xl font-bold leading-tight text-foreground">
            We combine creativity, technology and rewards to
            <span className="block text-primary">drive engagement</span>
          </h3>
          <p className="text-sm text-muted-foreground max-w-prose">
            A promotech company specializing in tactical and loyalty campaigns, offering Retailer Programs, Influencer Programs, Distributor Programs.
          </p>
        </div>
        <div>
          <form
            aria-labelledby="contact-title"
            className="rounded-2xl border border-[#2B2B2B] bg-card p-6 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <Label htmlFor="contact-name">Your Name</Label>
              <Input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Your Name"
                className="mt-2 bg-muted border-[#2B2B2B]"
              />
            </div>
            <div>
              <Label htmlFor="contact-email">Your Email</Label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
                className="mt-2 bg-muted border-[#2B2B2B]"
              />
            </div>
            <div>
              <Label htmlFor="contact-phone">Phone Number</Label>
              <Input
                id="contact-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                placeholder="e.g. +91 98765 43210"
                className="mt-2 bg-muted border-[#2B2B2B]"
              />
            </div>
            <div>
              <Label htmlFor="contact-subject">Subject</Label>
              <Input
                id="contact-subject"
                name="subject"
                type="text"
                required
                placeholder="How can we help?"
                className="mt-2 bg-muted border-[#2B2B2B]"
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="contact-message">Write Message</Label>
              <Textarea
                id="contact-message"
                name="message"
                required
                placeholder="Tell us a bit about your needs"
                className="mt-2 min-h-[140px] bg-muted border-[#2B2B2B]"
              />
            </div>
            <div className="md:col-span-2">
              <Button
                type="submit"
                size="lg"
                aria-label="Submit contact form"
                className="rounded-2xl bg-white text-black hover:bg-[#9D00FF] hover:text-white transition-all ease-out duration-200 px-8 hover:px-11"
              >
                Submit
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
}