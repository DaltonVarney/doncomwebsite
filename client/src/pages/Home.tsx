import Hero from "@/components/sections/Hero";
import Newsletter from "@/components/sections/Newsletter";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const keyPoints = [
    {
      title: "Constitutional Violations",
      description: "Multiple violations of oath of office and constitutional duties",
    },
    {
      title: "Abuse of Power",
      description: "Using presidential authority for personal political gain",
    },
    {
      title: "Obstruction of Justice",
      description: "Interfering with investigations and congressional oversight",
    },
  ];

  return (
    <div>
      <Hero />
      
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Key Points</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {keyPoints.map((point) => (
            <Card key={point.title}>
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-3">{point.title}</h3>
                <p className="text-muted-foreground">{point.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />
      <Newsletter />
    </div>
  );
}
