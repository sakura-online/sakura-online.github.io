import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Gift, Sparkles, Heart, ShoppingBag } from "lucide-react";

const Home = () => {
  const categories = [
    { name: "Women's Beauty", icon: "💄", color: "bg-sakura", link: "/categories" },
    { name: "Men's Grooming", icon: "🧔", color: "bg-sky", link: "/categories" },
    { name: "Children's", icon: "👶", color: "bg-mint", link: "/categories" },
    { name: "Food & Drink", icon: "🍵", color: "bg-sakura", link: "/categories" },
    { name: "Health", icon: "💊", color: "bg-sky", link: "/categories" },
    { name: "Home & Craft", icon: "🏠", color: "bg-mint", link: "/categories" },
  ];

  const featured = [
    {
      title: "Women Beauty",
      description: "Premium skincare and cosmetics",
      color: "bg-mint",
      image: "💆‍♀️",
    },
    {
      title: "Men's Grooming",
      description: "Complete grooming essentials",
      color: "bg-sky",
      image: "🧴",
    },
    {
      title: "Baby Care",
      description: "Gentle products for your little ones",
      color: "bg-sakura",
      image: "🍼",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-sakura via-background to-mint py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-6xl">🌸</div>
          <div className="absolute top-32 right-20 text-4xl">🌸</div>
          <div className="absolute bottom-20 left-1/4 text-5xl">🌸</div>
          <div className="absolute bottom-32 right-1/3 text-3xl">🌸</div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full">
              <span className="text-primary font-semibold text-sm">11th Year Anniversary!</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Made in Japan <span className="text-primary">Only</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Free shipping directly from our Tokyo warehouse
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg" asChild>
                <Link to="/shop">
                  Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg" asChild>
                <Link to="/categories">Browse Categories</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Search Tags */}
      <section className="py-8 border-b border-border bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {["Shampoo", "Green Tea", "Collagen", "Sakura", "Face Mask", "For Men", "Pain Patches"].map((tag) => (
              <Button key={tag} variant="outline" size="sm" className="rounded-full">
                {tag}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Free Gifts Banner */}
      <section className="py-16 bg-gradient-to-r from-sakura to-mint">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Gift className="h-16 w-16 mx-auto mb-4 text-primary" />
            <h2 className="text-4xl font-bold mb-4">Free Gifts!</h2>
            <p className="text-xl mb-2">3-5 Free product samples</p>
            <p className="text-muted-foreground">included in every order at checkout!</p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link key={category.name} to={category.link}>
                <Card className={`${category.color} p-6 text-center hover:shadow-lg transition-all hover:scale-105 cursor-pointer border-0`}>
                  <div className="text-5xl mb-3">{category.icon}</div>
                  <h3 className="font-semibold text-sm">{category.name}</h3>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((item) => (
              <Card key={item.title} className={`${item.color} p-8 text-center hover:shadow-xl transition-all hover:scale-105 cursor-pointer border-0`}>
                <div className="text-6xl mb-4">{item.image}</div>
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground mb-6">{item.description}</p>
                <Button variant="outline" className="w-full">
                  Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Authentic Products</h3>
              <p className="text-muted-foreground">100% genuine Japanese products shipped directly from Tokyo</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Free Samples</h3>
              <p className="text-muted-foreground">Receive 3-5 free product samples with every order</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <ShoppingBag className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Free Shipping</h3>
              <p className="text-muted-foreground">Complimentary shipping on all orders from our warehouse</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-sakura to-mint/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Discover Japan's Finest Products</h2>
          <p className="text-xl text-muted-foreground mb-8">Start your journey with authentic Japanese quality</p>
          <Button size="lg" asChild>
            <Link to="/shop">
              Explore Collection <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
