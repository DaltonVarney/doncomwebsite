
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";

export default function Evidence() {
  const categories = [
    {
      title: "January 6th Insurrection",
      description: "Evidence related to the Capitol attack and attempts to overturn the 2020 election",
      href: "/evidence/jan6"
    },
    {
      title: "Obstruction of Justice",
      description: "Documentation of interference with investigations and legal proceedings",
      href: "/evidence/obstruction"
    },
    {
      title: "Abuse of Power",
      description: "Evidence of misuse of presidential authority",
      href: "/evidence/abuse-of-power"
    },
    {
      title: "Financial Misconduct",
      description: "Documentation of financial fraud and mishandling",
      href: "/evidence/financial"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Evidence Categories</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {categories.map((category) => (
          <Link href={category.href} key={category.title}>
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-2">{category.title}</h2>
                <p className="text-muted-foreground">{category.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
