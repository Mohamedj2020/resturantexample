import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ChefHat, Menu, Star, Clock, MapPin, Phone, Users, Award, Heart } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  image: string;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Grilled Salmon",
    description: "Fresh Atlantic salmon with herbs and lemon butter",
    price: 24.99,
    category: "Main Course",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80"
  },
  {
    id: 2,
    name: "Caesar Salad",
    description: "Crispy romaine lettuce with parmesan and croutons",
    price: 12.99,
    category: "Appetizer",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&q=80"
  },
  {
    id: 3,
    name: "Beef Burger",
    description: "Angus beef patty with cheese, lettuce, and special sauce",
    price: 16.99,
    category: "Main Course",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80"
  },
  {
    id: 4,
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    price: 14.99,
    category: "Main Course",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80"
  },
  {
    id: 5,
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with molten center and vanilla ice cream",
    price: 8.99,
    category: "Dessert",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&q=80"
  },
  {
    id: 6,
    name: "Pasta Carbonara",
    description: "Creamy pasta with bacon, egg, and parmesan",
    price: 18.99,
    category: "Main Course",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80"
  }
];

const restaurantImages = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80",
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200&q=80",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&q=80"
];

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    rating: 5,
    date: "2 days ago",
    comment: "Absolutely amazing experience! The grilled salmon was cooked to perfection and the service was impeccable."
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    rating: 5,
    date: "1 week ago",
    comment: "Best restaurant in town! The atmosphere is cozy and the food is outstanding. Highly recommend the pasta carbonara."
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    rating: 4,
    date: "2 weeks ago",
    comment: "Great food and wonderful ambiance. The chocolate lava cake is a must-try dessert!"
  },
  {
    id: 4,
    name: "David Thompson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    rating: 5,
    date: "3 weeks ago",
    comment: "Exceptional dining experience from start to finish. The staff was friendly and attentive."
  }
];

export default function RestaurantDashboard() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Appetizer", "Main Course", "Dessert"];
  
  const filteredMenu = selectedCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Menu Navigation */}
      <header className="bg-primary text-primary-foreground py-4 px-8 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <ChefHat className="w-10 h-10" />
              <div>
                <h1 className="text-3xl font-bold">Gourmet Bistro</h1>
                <p className="text-sm opacity-90">Fine Dining Experience</p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>10AM - 11PM</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>123 Main St</span>
              </div>
            </div>
          </div>
          
          {/* Menu Navigation */}
          <nav className="flex items-center gap-6 border-t border-primary-foreground/20 pt-4">
            <a href="#home" className="hover:opacity-80 transition-opacity font-medium">Home</a>
            <a href="#menu" className="hover:opacity-80 transition-opacity font-medium">Menu</a>
            <a href="#about" className="hover:opacity-80 transition-opacity font-medium">About Us</a>
            <a href="#reviews" className="hover:opacity-80 transition-opacity font-medium">Reviews</a>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Image Carousel */}
        <section id="home" className="mb-12">
          <Card className="overflow-hidden">
            <Carousel className="w-full">
              <CarouselContent>
                {restaurantImages.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="relative h-[400px] w-full">
                      <img 
                        src={image} 
                        alt={`Restaurant view ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                        <div className="p-8 text-white">
                          <h2 className="text-4xl font-bold mb-2">Welcome to Gourmet Bistro</h2>
                          <p className="text-lg">Experience culinary excellence in every dish</p>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </Card>
        </section>

        {/* Menu Section */}
        <section id="menu" className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Menu className="w-8 h-8" />
              <h2 className="text-3xl font-bold">Our Menu</h2>
            </div>
            <div className="flex gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMenu.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 right-3 bg-primary">
                    {item.category}
                  </Badge>
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-xl">{item.name}</CardTitle>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-semibold">{item.rating}</span>
                    </div>
                  </div>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">
                      ${item.price.toFixed(2)}
                    </span>
                    <Button>Order Now</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-8 h-8" />
            <h2 className="text-3xl font-bold">About Us</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-6 h-6 text-primary" />
                  Our Story
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Founded in 2010, Gourmet Bistro has been serving exceptional cuisine to our community for over a decade. 
                  Our passion for culinary excellence and commitment to using only the finest ingredients has made us a beloved 
                  destination for food lovers.
                </p>
                <p className="text-muted-foreground">
                  Our talented chefs bring years of experience from renowned restaurants around the world, creating dishes 
                  that blend traditional techniques with modern innovation.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-6 h-6 text-primary" />
                  Our Values
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-1">Quality First</h4>
                  <p className="text-sm text-muted-foreground">
                    We source locally and sustainably, ensuring every ingredient meets our high standards.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Exceptional Service</h4>
                  <p className="text-sm text-muted-foreground">
                    Our team is dedicated to making every dining experience memorable and enjoyable.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Community Focus</h4>
                  <p className="text-sm text-muted-foreground">
                    We're proud to be part of this community and support local farmers and suppliers.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Star className="w-8 h-8 text-yellow-500 fill-current" />
            <h2 className="text-3xl font-bold">Customer Reviews</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <Card key={review.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={review.avatar} alt={review.name} />
                        <AvatarFallback>{review.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{review.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Orders Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">142</div>
              <p className="text-xs text-muted-foreground mt-1">+12% from yesterday</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Average Rating
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">4.7</div>
              <p className="text-xs text-muted-foreground mt-1">Based on 1,234 reviews</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Popular Dish
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">Grilled Salmon</div>
              <p className="text-xs text-muted-foreground mt-1">Ordered 45 times today</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Revenue Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">$2,847</div>
              <p className="text-xs text-muted-foreground mt-1">+8% from yesterday</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}