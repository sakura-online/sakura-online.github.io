import { Card } from "@/components/ui/card";
import { Award, Globe, Heart, Package } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Award className="h-12 w-12 text-primary" />,
      title: "Quality Guaranteed",
      description: "We source only authentic, high-quality products directly from trusted Japanese manufacturers.",
    },
    {
      icon: <Globe className="h-12 w-12 text-primary" />,
      title: "Direct from Tokyo",
      description: "All products ship directly from our warehouse in Tokyo, ensuring authenticity and freshness.",
    },
    {
      icon: <Heart className="h-12 w-12 text-primary" />,
      title: "Customer First",
      description: "Your satisfaction is our priority. We include free samples and provide excellent customer service.",
    },
    {
      icon: <Package className="h-12 w-12 text-primary" />,
      title: "Free Shipping",
      description: "Enjoy complimentary shipping on all orders, no matter where you are in the world.",
    },
  ];

  const milestones = [
    { year: "2013", event: "Founded in Tokyo, Japan" },
    { year: "2015", event: "Expanded to 10,000+ products" },
    { year: "2018", event: "Reached 100,000 happy customers" },
    { year: "2020", event: "Opened new warehouse facility" },
    { year: "2024", event: "Celebrating 11th anniversary" },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Sakura Shop</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            For over a decade, we've been bringing the finest Japanese products to customers worldwide. 
            Our mission is simple: share the quality, innovation, and beauty of Japan with the world.
          </p>
        </div>

        {/* Our Story */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div>
            <div className="bg-gradient-to-br from-sakura to-mint rounded-2xl p-12 flex items-center justify-center text-8xl">
              🌸
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2013 in the heart of Tokyo, Sakura Shop began with a simple vision: 
                to share Japan's exceptional products with the world. What started as a small 
                operation has grown into a trusted source for authentic Japanese goods.
              </p>
              <p>
                We work directly with Japanese manufacturers and brands, ensuring every product 
                meets our high standards for quality and authenticity. From beauty and health 
                products to traditional crafts and gourmet foods, we carefully curate our selection 
                to bring you the best of Japan.
              </p>
              <p>
                Today, we're proud to serve customers in over 50 countries, shipping thousands 
                of products each month from our Tokyo warehouse. Our commitment to quality, 
                authenticity, and customer satisfaction has never wavered.
              </p>
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                      {milestone.year}
                    </div>
                    {index !== milestones.length - 1 && (
                      <div className="w-0.5 h-16 bg-border mt-2" />
                    )}
                  </div>
                  <Card className="flex-1 p-6 bg-muted/50">
                    <p className="text-lg font-semibold">{milestone.event}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">11+</div>
            <div className="text-muted-foreground">Years of Service</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">10K+</div>
            <div className="text-muted-foreground">Products</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">100K+</div>
            <div className="text-muted-foreground">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">50+</div>
            <div className="text-muted-foreground">Countries</div>
          </div>
        </div>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-sakura via-mint to-sky p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Experience Japanese Quality</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Join thousands of satisfied customers worldwide
          </p>
        </Card>
      </div>
    </div>
  );
};

export default About;
