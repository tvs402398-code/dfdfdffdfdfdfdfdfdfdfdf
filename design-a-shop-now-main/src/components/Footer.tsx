import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-muted/50 to-muted border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              Wicks Store
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              وجهتك المثلى لجميع خدمات Discord. نيترو، بوستات، بوتات وكل ما تحتاجه بأفضل الأسعار.
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Instagram className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">خدماتنا</h4>
            <nav className="flex flex-col space-y-2">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">النيترو</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">البوستات</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">البوتات</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">الحسابات</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">البرمجة</a>
            </nav>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">خدمة العملاء</h4>
            <nav className="flex flex-col space-y-2">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">سياسة الإرجاع</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">الشحن والتوصيل</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">طرق الدفع</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">الضمان</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">تتبع الطلب</a>
            </nav>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">تواصل معنا</h4>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+966 50 123 4567</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>info@wicksstore.com</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>الرياض، المملكة العربية السعودية</span>
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="font-medium">اشترك في النشرة الإخبارية</h5>
              <div className="flex gap-2">
                <Input 
                  placeholder="بريدك الإلكتروني"
                  className="text-right"
                  dir="rtl"
                />
                <Button variant="cta" size="sm">
                  اشتراك
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 Wicks Store. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;