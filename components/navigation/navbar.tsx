// components/navigation/navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { User, Menu, X } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const { data: session } = authClient.useSession();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hide Navbar on Admin pages
  if (pathname.startsWith('/admin')) return null;

  // Check if user is admin
  const userRole = (session?.user as any)?.role;
  const isAdmin = userRole === 'ADMIN';

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Showcase", href: "/showcase" },
  ];

  // Add Admin link for admin users
  if (isAdmin) {
    navLinks.push({ name: "Admin", href: "/admin/dashboard" });
  }

  return (
    <nav
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled ? "glass shadow-md" : "bg-gradient-to-b from-black/80 to-transparent"
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-primary tracking-tighter">NINLANEE</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-white/80",
                pathname === link.href ? "text-white" : "text-white/60"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Action */}
        <div className="flex items-center gap-4">
          {session ? (
            <Link href="/profile">
               <div className="h-8 w-8 rounded overflow-hidden border border-white/20">
                  {session.user.image ? (
                    <img src={session.user.image} alt="User" className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full bg-muted flex items-center justify-center">
                        <User className="h-4 w-4" />
                    </div>
                  )}
               </div>
            </Link>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={async () => {
                  await authClient.signIn.social({
                      provider: "line",
                      callbackURL: "/profile" 
                  })
              }}
            >
              Sign In
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
