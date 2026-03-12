import ProductCard from "./ProductCard";
import nitroImage from "@/assets/nitro-product.jpg";
import boostImage from "@/assets/boost-product.jpg";
import botImage from "@/assets/bot-product.jpg";

const ProductGrid = () => {
  const products = [
    {
      id: "1",
      name: "Discord Nitro شهر كامل",
      price: 15,
      originalPrice: 20,
      image: nitroImage,
      rating: 4.9,
      reviewCount: 256,
      isNew: true,
      isOnSale: true,
    },
    {
      id: "2", 
      name: "14x Server Boosts",
      price: 25,
      image: boostImage,
      rating: 4.8,
      reviewCount: 189,
      isNew: true,
    },
    {
      id: "3",
      name: "بوت Discord مخصص",
      price: 50,
      originalPrice: 75,
      image: botImage,
      rating: 4.7,
      reviewCount: 167,
      isOnSale: true,
    },
    {
      id: "4",
      name: "Discord Nitro 3 أشهر",
      price: 40,
      image: nitroImage,
      rating: 4.9,
      reviewCount: 342,
    },
    {
      id: "5",
      name: "حساب Discord محقق",
      price: 35,
      originalPrice: 50,
      image: boostImage,
      rating: 4.6,
      reviewCount: 103,
      isOnSale: true,
    },
    {
      id: "6",
      name: "برمجة بوت احترافي",
      price: 80,
      image: botImage,
      rating: 5.0,
      reviewCount: 91,
      isNew: true,
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
            خدماتنا المميزة
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            أفضل خدمات Discord بأعلى جودة وأفضل الأسعار
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            className="btn-primary bg-primary text-primary-foreground hover:bg-primary-light px-8 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
            onClick={() => window.open('https://discord.gg/qDGAt3GSqr', '_blank')}
          >
            عرض جميع الخدمات
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;