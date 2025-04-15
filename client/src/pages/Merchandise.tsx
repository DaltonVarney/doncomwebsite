import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShoppingBag, ChevronLeft } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useEffect, useRef } from "react";

export default function Merchandise() {
  const spreadshirtContainerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Remove any existing script first (to avoid duplicates on re-renders)
    const existingScript = document.getElementById("spreadshirt-script");
    if (existingScript) {
      existingScript.remove();
    }
    
    // Create the script element
    const script = document.createElement("script");
    script.id = "spreadshirt-script";
    script.async = true;
    script.src = "https://www.spreadshirt.com/shopfiles/shopclient/shopclient.nocache.js";
    
    // Configure the Spreadshirt shop
    window.spread_shop_config = {
      shopName: 'impeachmentwatch',
      locale: 'us_US',
      prefix: 'https://shop.spreadshirt.com',
      baseId: 'spreadshirt-container'
    };

    // Append the script to the document
    document.body.appendChild(script);
    
    // Cleanup on component unmount
    return () => {
      if (document.getElementById("spreadshirt-script")) {
        document.getElementById("spreadshirt-script")?.remove();
      }
      // @ts-ignore (removing window property)
      delete window.spread_shop_config;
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
        
        {/* Spreadshirt container */}
        <div 
          id="spreadshirt-container" 
          ref={spreadshirtContainerRef} 
          className="w-full min-h-[600px] mt-8"
        >
          {/* The Spreadshirt shop will be loaded here */}
          <div className="flex justify-center items-center py-12">
            <div className="animate-pulse flex flex-col items-center">
              <ShoppingBag className="h-12 w-12 text-muted mb-4" />
              <p className="text-muted">Loading merchandise store...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
