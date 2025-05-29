import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const evidenceLinks = [
    { href: "/evidence/abuseofpower", label: "Abuse of Power" },
    { href: "/evidence/obstructionofjustice", label: "Obstruction of Justice" },
    { href: "/evidence/financialmisconduct", label: "Financial Misconduct" },
    { href: "/evidence/january6th", label: "January 6th" },
  ];

  return (
    <nav className="bg-primary text-primary-foreground shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo - Don't use nested <a> tags */}
          <div
            className="flex items-center"
            onClick={() => (window.location.href = "/")}
          >
            <div className="text-2xl font-bold bg-gradient-to-r from-red-400 to-blue-500 bg-clip-text text-transparent cursor-pointer">
              Impeachment Watch
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  {/* Use forwardRef pattern to avoid nested <a> tags */}
                  <NavigationMenuLink
                    asChild
                    className={cn(
                      "px-4 py-2 hover:text-accent-foreground",
                      location === "/" && "font-semibold",
                    )}
                  >
                    <Link href="/">Home</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {evidenceLinks.map((link) => (
                  <NavigationMenuItem key={link.href}>
                    <NavigationMenuLink
                      asChild
                      className={cn(
                        "px-4 py-2 hover:text-accent-foreground",
                        location === link.href && "font-semibold",
                      )}
                    >
                      <Link href={link.href}>{link.label}</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}

                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={cn(
                      "px-4 py-2 hover:text-accent-foreground",
                      location === "/timeline" && "font-semibold",
                    )}
                  >
                    <Link href="/timeline">Timeline</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={cn(
                      "px-4 py-2 hover:text-accent-foreground",
                      location === "/faq" && "font-semibold",
                    )}
                  >
                    <Link href="/faq">FAQ</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={cn(
                      "px-4 py-2 hover:text-accent-foreground",
                      location === "/merchandise" && "font-semibold",
                    )}
                  >
                    <Link href="/merchandise">Store</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4">
            <div className="flex flex-col space-y-4">
              {/* Use onClick handler instead of nested <a> tags */}
              <div
                className={cn(
                  "px-4 py-2 hover:bg-primary-foreground/10 rounded cursor-pointer",
                  location === "/" && "font-semibold",
                )}
                onClick={() => (window.location.href = "/")}
              >
                Home
              </div>

              {evidenceLinks.map((link) => (
                <div
                  key={link.href}
                  className={cn(
                    "px-4 py-2 hover:bg-primary-foreground/10 rounded cursor-pointer",
                    location === link.href && "font-semibold",
                  )}
                  onClick={() => (window.location.href = link.href)}
                >
                  {link.label}
                </div>
              ))}

              <div
                className={cn(
                  "px-4 py-2 hover:bg-primary-foreground/10 rounded cursor-pointer",
                  location === "/timeline" && "font-semibold",
                )}
                onClick={() => (window.location.href = "/timeline")}
              >
                Timeline
              </div>

              <div
                className={cn(
                  "px-4 py-2 hover:bg-primary-foreground/10 rounded cursor-pointer",
                  location === "/faq" && "font-semibold",
                )}
                onClick={() => (window.location.href = "/faq")}
              >
                FAQ
              </div>

              <div
                className={cn(
                  "px-4 py-2 hover:bg-primary-foreground/10 rounded cursor-pointer",
                  location === "/merchandise" && "font-semibold",
                )}
                onClick={() => (window.location.href = "/merchandise")}
              >
                Store
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
