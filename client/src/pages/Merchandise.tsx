import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShoppingBag, ChevronLeft } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Merchandise() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-center gap-2 mb-6">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-1">
            <ChevronLeft className="h-4 w-4" /> Back to Home
          </Button>
        </Link>
      </div>
      
      <div className="max-w-3xl mx-auto text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <ShoppingBag className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold">Merchandise</h1>
        </div>
        <p className="text-lg text-muted-foreground mb-6">
          Support our mission with official Impeachment Watch merchandise.
          All proceeds help fund our continued research and public education efforts.
        </p>
        <Separator className="my-6" />
        
        <div className="bg-muted/30 rounded-lg p-12 mt-8 flex flex-col items-center justify-center">
          <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Coming Soon</h2>
          <p className="text-muted-foreground mb-6">
            Our merchandise store is currently under development.
            Check back soon for t-shirts, mugs, and other items to support our cause.
          </p>
          <Link href="/">
            <Button>
              Return to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}