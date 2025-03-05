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
    { href: "/evidence/abuse-of-power", label: "Abuse of Power" },
    { href: "/evidence/obstruction", label: "Obstruction of Justice" },
    { href: "/evidence/financial", label: "Financial Misconduct" },
    { href: "/evidence/jan6", label: "January 6th" },
  ];

  return (
    <nav className="bg-primary text-primary-foreground shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/">
            <a className="flex items-center space-x-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-red-400 to-blue-500 bg-clip-text text-transparent">
                Impeachment Watch
              </div>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link href="/">
                    <NavigationMenuLink className={cn(
                      "px-4 py-2 hover:text-accent-foreground",
                      location === "/" && "font-semibold"
                    )}>
                      Home
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>Evidence</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                      {evidenceLinks.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href}>
                            <NavigationMenuLink className={cn(
                              "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                              location === link.href && "bg-accent"
                            )}>
                              {link.label}
                            </NavigationMenuLink>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/timeline">
                    <NavigationMenuLink className={cn(
                      "px-4 py-2 hover:text-accent-foreground",
                      location === "/timeline" && "font-semibold"
                    )}>
                      Timeline
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/faq">
                    <NavigationMenuLink className={cn(
                      "px-4 py-2 hover:text-accent-foreground",
                      location === "/faq" && "font-semibold"
                    )}>
                      FAQ
                    </NavigationMenuLink>
                  </Link>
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
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4">
            <div className="flex flex-col space-y-4">
              <Link href="/">
                <a className={cn(
                  "px-4 py-2 hover:bg-primary-foreground/10 rounded",
                  location === "/" && "font-semibold"
                )}>
                  Home
                </a>
              </Link>
              {evidenceLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <a className={cn(
                    "px-4 py-2 hover:bg-primary-foreground/10 rounded",
                    location === link.href && "font-semibold"
                  )}>
                    {link.label}
                  </a>
                </Link>
              ))}
              <Link href="/timeline">
                <a className={cn(
                  "px-4 py-2 hover:bg-primary-foreground/10 rounded",
                  location === "/timeline" && "font-semibold"
                )}>
                  Timeline
                </a>
              </Link>
              <Link href="/faq">
                <a className={cn(
                  "px-4 py-2 hover:bg-primary-foreground/10 rounded",
                  location === "/faq" && "font-semibold"
                )}>
                  FAQ
                </a>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}