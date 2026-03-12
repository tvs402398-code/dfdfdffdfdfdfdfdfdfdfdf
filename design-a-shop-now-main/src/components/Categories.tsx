import { Crown, Zap, Bot, Users, Code, Settings } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const Categories = () => {
  const categories = [
    {
      id: "nitro",
      name: "النيترو",
      icon: Crown,
      color: "from-purple-500 to-purple-600",
      count: 12,
    },
    {
      id: "boosts",
      name: "البوستات",
      icon: Zap,
      color: "from-blue-500 to-blue-600",
      count: 8,
    },
    {
      id: "bots",
      name: "البوتات",
      icon: Bot,
      color: "from-green-500 to-green-600",
      count: 15,
    },
    {
      id: "accounts",
      name: "الحسابات",
      icon: Users,
      color: "from-orange-500 to-orange-600",
      count: 25,
    },
    {
      id: "programming",
      name: "البرمجة",
      icon: Code,
      color: "from-red-500 to-red-600",
      count: 10,
    },
    {
      id: "effects",
      name: "التأثيرات",
      icon: Settings,
      color: "from-pink-500 to-pink-600",
      count: 6,
    },
  ];

  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
            خدمات Discord
          </h2>
          <p className="text-xl text-muted-foreground">
            اكتشف جميع خدماتنا المميزة لـ Discord
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.id}
                className="group cursor-pointer border-0 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-card to-card/80"
              >
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground">
                    {category.count} خدمة
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;