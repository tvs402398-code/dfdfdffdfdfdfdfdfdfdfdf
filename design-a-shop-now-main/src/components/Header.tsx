import { ShoppingCart, Search, Menu, Heart, User } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";

const Header = () => {
  const [cartCount] = useState(3);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
            Wicks Store
          </h1>
        </div>

        {/* Navigation - Hidden on mobile */}
        <nav className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
          <a href="#" className="text-foreground hover:text-primary transition-colors font-medium">الرئيسية</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">النيترو</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">البوستات</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">البوتات</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">البرمجة</a>
        </nav>

        {/* Search Bar - Hidden on mobile */}
        <div className="hidden md:flex items-center max-w-sm flex-1 mx-8">
          <div className="relative w-full">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="ابحث عن خدمات Discord..."
              className="pr-10 focus:ring-primary"
              dir="rtl"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4 rtl:space-x-reverse">
          <Button variant="ghost" size="icon" className="relative">
            <Heart className="h-5 w-5" />
          </Button>
          
          <Button variant="ghost" size="icon" className="relative">
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent-warm text-accent-warm-foreground text-xs font-semibold rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Button>
          
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;