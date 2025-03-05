import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1598134115217-a2fd543030f0')",
          backgroundPosition: "center",
          backgroundSize: "cover",
          opacity: 0.1
        }}
      />
      
      <div className="relative z-10 container mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-red-600 to-blue-700 bg-clip-text text-transparent">
          The Case for Impeachment
        </h1>
        
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-muted-foreground">
          A comprehensive examination of the facts, evidence, and constitutional basis for the impeachment of Donald Trump.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/evidence">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              View Evidence
            </Button>
          </Link>
          <Link href="/timeline">
            <Button size="lg" variant="outline">
              See Timeline
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
