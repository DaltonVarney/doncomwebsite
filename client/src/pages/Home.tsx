import { Link } from "wouter";
import Hero from "@/components/sections/Hero";
import Newsletter from "@/components/sections/Newsletter";
import HomeTimeline from "@/components/sections/HomeTimeline";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const keyPoints = [
    {
      title: "Abuse of Power",
      description: "Using presidential authority for personal political gain",
      href: "/evidence/abuse-of-power"
    },
    {
      title: "Obstruction of Justice",
      description: "Interfering with investigations and congressional oversight",
      href: "/evidence/obstruction"
    },
    {
      title: "Financial Misconduct",
      description: "Evidence of financial fraud and misconduct",
      href: "/evidence/financial"
    },
    {
      title: "January 6th",
      description: "Actions related to the Capitol attack",
      href: "/evidence/jan6"
    }
  ];

  return (
    <div>
      <Hero />
      
      {/* Timeline component first */}
      <HomeTimeline />
      
      <Separator className="my-8" />
      
      {/* Evidence Categories moved to bottom */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Evidence Categories</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {keyPoints.map((point) => (
            <Link href={point.href} key={point.title}>
              <Card className="cursor-pointer hover:bg-accent/10 transition-colors">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-semibold mb-3">{point.title}</h3>
                  <p className="text-muted-foreground">{point.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
      
      <Separator className="my-8" />
      <Newsletter />
    </div>
  );
}
