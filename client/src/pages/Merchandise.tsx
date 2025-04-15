import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShoppingBag, ChevronLeft, ExternalLink } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useEffect, useState } from "react";

export default function Merchandise() {
  const [isLoading, setIsLoading] = useState(true);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  
  useEffect(() => {
    // Set Spreadshirt configuration first
    window.spread_shop_config = {
      shopName: 'impeachdon',
      locale: 'us_US',
      prefix: 'https://impeachdon.myspreadshop.com',
      baseId: 'myShop'
    };
    
    // Create script element - create a new one each time, safer than removing
    const script = document.createElement('script');
    script.id = 'spreadshirt-script';
    script.src = 'https://impeachdon.myspreadshop.com/shopfiles/shopclient/shopclient.nocache.js';
    script.async = true;
    script.onload = () => {
      setScriptLoaded(true);
      
      // Give some time for the shop to load
      setTimeout(() => {
        setIsLoading(false);
      }, 3000);
    };
    
    // Handle script loading errors
    script.onerror = () => {
      console.error('Failed to load Spreadshirt script');
      setIsLoading(false);
    };
    
    // Add script to document
    document.body.appendChild(script);
    
    // Safe cleanup on component unmount
    return () => {
      try {
        // Only try to remove it if it exists and is in the document
        const existingScript = document.getElementById('spreadshirt-script');
        if (existingScript && existingScript.parentNode) {
          existingScript.parentNode.removeChild(existingScript);
        }
      } catch (e) {
        console.error('Error cleaning up script:', e);
      }
      
      // Cleanup global configuration
      if (window.spread_shop_config) {
        // @ts-ignore
        delete window.spread_shop_config;
      }
    };
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-center gap-2 mb-6">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-1">
            <ChevronLeft className="h-4 w-4" /> Back to Home
          </Button>
        </Link>
      </div>
      
      <div className="max-w-5xl mx-auto mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <ShoppingBag className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold">Impeachment Watch Merchandise</h1>
        </div>
        <p className="text-lg text-muted-foreground mb-6 text-center">
          Support our mission with official Impeachment Watch merchandise.
          All proceeds help fund our continued research and public education efforts.
        </p>
        <Separator className="my-6" />
        
        {/* Shop container */}
        <div id="myShop" className="w-full min-h-[800px]">
          {isLoading && (
            <div className="flex justify-center items-center py-12">
              <div className="animate-pulse flex flex-col items-center">
                <ShoppingBag className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Loading merchandise store...</p>
              </div>
            </div>
          )}
        </div>
        
        {/* Fallback link */}
        <div className="mt-8 text-center">
          <p className="text-muted-foreground mb-4">
            If you have trouble viewing the shop above, you can visit our store directly:
          </p>
          <a 
            href="https://impeachdon.myspreadshop.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <ExternalLink className="h-4 w-4" />
            Visit Our Spreadshirt Shop
          </a>
        </div>
      </div>
    </div>
  );
}
