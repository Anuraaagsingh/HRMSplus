"use client";
import Link from "next/link";
import { Facebook, Instagram, Youtube, Send } from "lucide-react";

export function SocialLinks() {
  const links = [
    { href: "#", label: "Facebook", Icon: Facebook },
    { href: "#", label: "Instagram", Icon: Instagram },
    { href: "#", label: "Telegram", Icon: Send },
    { href: "#", label: "YouTube", Icon: Youtube },
  ];

  return (
    <div className="mt-4 flex items-center gap-4 text-white/80">
      {links.map(({ href, label, Icon }) => (
        <Link key={label} href={href} aria-label={label} className="hover:text-white">
          <Icon className="h-5 w-5" />
        </Link>
      ))}
    </div>
  );
}