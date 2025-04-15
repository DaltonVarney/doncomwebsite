import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShoppingBag, ChevronLeft, ExternalLink } from "lucide-react";
import { Separator } from "@/components/ui/separator";

// A simpler approach - using an iframe to directly embed the Spreadshirt shop
export default function Merchandise() {
  const shopUrl = "https://impeachdon.myspreadshop.com/";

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
        
        {/* Direct iframe embed of the shop */}
        <div className="w-full">
          <iframe 
            src={shopUrl}
            title="Impeachment Watch Merchandise Store"
            className="w-full border-0 min-h-[800px]"
          />
        </div>
        
        {/* Fallback link */}
        <div className="mt-8 text-center">
          <p className="text-muted-foreground mb-4">
            If you have trouble viewing the shop above, you can visit our store directly:
          </p>
          <a 
            href={shopUrl}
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
