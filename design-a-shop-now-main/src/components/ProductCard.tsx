import { Heart, ShoppingCart, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating?: number;
  reviewCount?: number;
  isNew?: boolean;
  isOnSale?: boolean;
}

const ProductCard = ({ 
  name, 
  price, 
  originalPrice, 
  image, 
  rating = 4.5, 
  reviewCount = 24,
  isNew,
  isOnSale 
}: ProductCardProps) => {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <Card className="product-card group border-0 shadow-sm hover:shadow-lg">
      <CardContent className="p-0">
        {/* Image Container */}
        <div className="relative overflow-hidden rounded-t-lg bg-gradient-to-br from-muted to-muted/50">
          <img 
            src={image} 
            alt={name}
            className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Badges */}
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            {isNew && (
              <Badge className="bg-primary text-primary-foreground">جديد</Badge>
            )}
            {isOnSale && discount > 0 && (
              <Badge className="bg-accent-warm text-accent-warm-foreground">
                -{discount}%
              </Badge>
            )}
          </div>

          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 left-3 bg-white/80 backdrop-blur-sm hover:bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <Heart className="h-4 w-4" />
          </Button>

          {/* Quick Add Button */}
          <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <Button 
              variant="cart" 
              size="sm" 
              className="shadow-lg"
              onClick={() => window.open('https://discord.gg/qDGAt3GSqr', '_blank')}
            >
              <ShoppingCart className="h-4 w-4 ml-2" />
              شراء سريع
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Rating */}
          <div className="flex items-center gap-2 text-sm">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{rating}</span>
            </div>
            <span className="text-muted-foreground">({reviewCount})</span>
          </div>

          {/* Product Name */}
          <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
            {name}
          </h3>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary">
              ${price}
            </span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${originalPrice}
              </span>
            )}
          </div>

          {/* Action Button */}
          <Button 
            variant="product" 
            className="w-full mt-4"
            onClick={() => window.open('https://discord.gg/qDGAt3GSqr', '_blank')}
          >
            شراء الآن
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;