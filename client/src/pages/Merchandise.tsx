import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShoppingBag, ChevronLeft, ExternalLink } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useEffect, useState } from "react";

export default function Merchandise() {
  const shopUrl = "https://impeachdon.myspreadshop.com/";
  const [windowHeight, setWindowHeight] = useState(1000);
  
  // Adjust iframe height based on window size for better viewing
  useEffect(() => {
    const updateHeight = () => {
      // Make the shop take up most of the viewport height
      // Leave some room for header and footer
      const viewportHeight = window.innerHeight;
      setWindowHeight(Math.max(viewportHeight - 250, 800));
    };
    
    // Set initial height
    updateHeight();
    
    // Update height when window is resized
    window.addEventListener('resize', updateHeight);
    
    return () => {
      window.removeEventListener('resize', updateHeight);
    };
  }, []);

  return (
    <div className="container mx-auto px-0 md:px-4 py-6 md:py-8">
      <div className="flex items-center gap-2 mb-3 px-4">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-1">
            <ChevronLeft className="h-4 w-4" /> Back to Home
          </Button>
        </Link>
      </div>
      
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-center gap-3 mb-4 px-4">
          <ShoppingBag className="h-8 w-8 text-primary" />
          <h1 className="text-3xl md:text-4xl font-bold">Impeachment Watch Shop</h1>
        </div>
        <p className="text-lg text-muted-foreground mb-6 px-4 text-center">
          Support our mission with official merchandise. All proceeds help fund our continued research and education efforts.
        </p>
        <Separator className="my-4" />
        
        {/* Direct iframe embed of the shop - now with improved size */}
        <div className="w-full bg-background">
          <iframe 
            src={shopUrl}
            title="Impeachment Watch Merchandise Store"
            className="w-full border-0 mx-auto"
            style={{ 
              height: `${windowHeight}px`,
              maxWidth: '100%',
              display: 'block'
            }}
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
            referrerPolicy="origin"
          />
        </div>
        
        {/* Fallback link */}
        <div className="mt-6 text-center px-4">
          <Button 
            variant="outline"
            className="inline-flex items-center gap-2"
            asChild
          >
            <a 
              href={shopUrl}
              target="_blank" 
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4" />
              Open Shop in New Window
            </a>
          </Button>
          <p className="text-sm text-muted-foreground mt-2">
            For the best shopping experience, you can visit our store directly
          </p>
        </div>
      </div>
    </div>
  );
}
