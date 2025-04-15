import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShoppingBag, ChevronLeft } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useEffect } from "react";

// Sample products we could feature in our store
const products = [
  {
    id: 1,
    name: "Impeachment Watch T-Shirt",
    price: "$24.99",
    description: "Show your support with our classic logo tee"
  },
  {
    id: 2,
    name: "Constitutional Crisis Mug",
    price: "$14.99",
    description: "Start your morning with a reminder of democratic principles"
  },
  {
    id: 3,
    name: "Accountability Matters Hoodie",
    price: "$39.99",
    description: "Stay warm while advocating for political responsibility"
  },
  {
    id: 4,
    name: "Rule of Law Hat",
    price: "$19.99",
    description: "A stylish cap highlighting the importance of legal accountability"
  }
];

export default function Merchandise() {
  useEffect(() => {
    // Get the correct shop URL from the user's actual Spreadshirt account
    const shopUrl = "https://shop.spreadshirt.com/impeachmentwatch/";
    
    // If you want to open this URL for testing
    // window.open(shopUrl, '_blank');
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
        
        {/* Coming soon display instead of broken integration */}
        <div className="bg-muted/30 rounded-lg p-12 mt-8 flex flex-col items-center justify-center">
          <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Shop Coming Soon</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl text-center">
            Our merchandise store is currently being set up. Soon you'll be able to purchase 
            items that show your support for political accountability and the rule of law.
          </p>
          
          {/* Preview of upcoming products */}
          <div className="grid md:grid-cols-2 gap-6 w-full max-w-3xl mt-8">
            {products.map(product => (
              <div key={product.id} className="bg-background rounded-lg p-6 shadow-sm border">
                <h3 className="font-medium text-lg">{product.name}</h3>
                <p className="text-primary font-bold my-2">{product.price}</p>
                <p className="text-muted-foreground text-sm">{product.description}</p>
                <Button disabled className="mt-4 w-full">Coming Soon</Button>
              </div>
            ))}
          </div>
          
          <p className="mt-8 text-sm text-muted-foreground">
            If you'd like to be notified when our shop launches, sign up for our newsletter.
          </p>
          
          <Link href="/">
            <Button variant="outline" className="mt-4">
              Return to Home
            </Button>
          </Link>
        </div>
        
        {/* Note about where the shop will be integrated */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground italic">
            Note: Our Spreadshirt shop integration will appear here once it's properly configured.
            You'll be able to browse and purchase items directly on this page.
          </p>
        </div>
      </div>
    </div>
  );
}
