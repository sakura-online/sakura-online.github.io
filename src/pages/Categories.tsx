import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Categories = () => {
  const mainCategories = [
    {
      title: "Women's Beauty",
      description: "Premium skincare, cosmetics, and beauty essentials",
      icon: "💄",
      color: "bg-sakura",
      items: ["Face Masks", "Serums", "Moisturizers", "Makeup"],
    },
    {
      title: "Men's Grooming",
      description: "Complete grooming and care products for men",
      icon: "🧔",
      color: "bg-sky",
      items: ["Shaving", "Hair Care", "Skincare", "Fragrances"],
    },
    {
      title: "Children's Products",
      description: "Safe and gentle products for your little ones",
      icon: "👶",
      color: "bg-mint",
      items: ["Baby Care", "Toys", "Books", "Clothing"],
    },
    {
      title: "Food & Drink",
      description: "Authentic Japanese snacks, tea, and beverages",
      icon: "🍵",
      color: "bg-sakura",
      items: ["Green Tea", "Matcha", "Snacks", "Sake"],
    },
    {
      title: "Health & Wellness",
      description: "Supplements and health products",
      icon: "💊",
      color: "bg-sky",
      items: ["Collagen", "Vitamins", "Pain Relief", "Dental Care"],
    },
    {
      title: "Home & Craft",
      description: "Traditional crafts and home essentials",
      icon: "🏠",
      color: "bg-mint",
      items: ["Ceramics", "Textiles", "Decorations", "Kitchen"],
    },
  ];

  const specialCategories = [
    { name: "Weight & Fitness", icon: "💪", color: "bg-sakura" },
    { name: "Hair Growth", icon: "💇", color: "bg-mint" },
    { name: "Dental Care", icon: "🦷", color: "bg-sky" },
    { name: "Toys & Characters", icon: "🎎", color: "bg-sakura" },
    { name: "Sake Collection", icon: "🍶", color: "bg-mint" },
    { name: "Traditional Crafts", icon: "🎨", color: "bg-sky" },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Product Categories</h1>
          <p className="text-xl text-muted-foreground">Explore our collection of authentic Japanese products</p>
        </div>

        {/* Main Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {mainCategories.map((category) => (
            <Card key={category.title} className={`${category.color} p-8 hover:shadow-xl transition-all hover:scale-105 cursor-pointer border-0`}>
              <div className="text-6xl mb-4">{category.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{category.title}</h3>
              <p className="text-muted-foreground mb-4">{category.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {category.items.map((item) => (
                  <span key={item} className="text-xs bg-background/60 px-3 py-1 rounded-full">
                    {item}
                  </span>
                ))}
              </div>
              <Button variant="outline" className="w-full group" asChild>
                <Link to="/shop">
                  Browse Collection 
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </Card>
          ))}
        </div>

        {/* Special Categories */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Special Collections</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {specialCategories.map((category) => (
              <Link key={category.name} to="/shop">
                <Card className={`${category.color} p-6 text-center hover:shadow-lg transition-all hover:scale-105 cursor-pointer border-0`}>
                  <div className="text-5xl mb-3">{category.icon}</div>
                  <h3 className="font-semibold text-sm">{category.name}</h3>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured Banner */}
        <Card className="bg-gradient-to-r from-primary/10 via-sakura to-mint p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Contact us and we'll help you find the perfect Japanese product
          </p>
          <Button size="lg" asChild>
            <Link to="/contact">Contact Us</Link>
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default Categories;
