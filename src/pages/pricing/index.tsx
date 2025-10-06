import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

type PricingCardProps = {
  name: string;
  price: string;
  originalPrice: string;
  discount: string;
  features: string[];
  featured?: boolean;
}

function PricingCard({ name, price, originalPrice, discount, features, featured = false }: PricingCardProps) {
  return (
    <div className="flex flex-col">
      {featured && (
        <div className="bg-[#00E149] rounded-t-xl py-4 text-center">
          <p className="text-lg font-bold text-black font-ubuntu ">PALING BANYAK DIBELI</p>
        </div>
      )}
      <div className={`bg-[#00285D]/[0.04] ${featured ? "rounded-b-xl" : "rounded-xl"} p-9 flex flex-col gap-10`}>
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-bold text-black font-ubuntu">{name}</h3>
          <p className="text-lg text-black font-inter">Website tetap cepat walau dihajar traffic padat</p>
        </div>

        <div className="text-center space-y-2">
          <p className="text-lg text-black font-inter">Mulai Dari</p>
          <p className="text-4xl font-bold text-black font-ubuntu">{price}</p>
          <div className="flex items-center justify-center gap-3">
            <p className="text-lg text-black line-through font-inter">{originalPrice}</p>
            <span className="bg-[#EAEAEA] rounded-full px-3 py-1 text-sm text-black font-inter">
              Diskon {discount}
            </span>
          </div>
        </div>

        <div className="space-y-6">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#EAEAEA] flex items-center justify-center flex-shrink-0">
                <Check className="w-4 h-4 text-[#444444]" />
              </div>
              <p className="text-sm text-[#1C1C1C]/60 font-inter">{feature}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <Button className="w-full bg-[#00E149] text-black font-bold rounded-xl py-6 text-sm h-auto">
            Pesan Sekarang
          </Button>
          <Button variant="outline" className="w-full border-2 border-[#00E149] text-brand-green hover:bg-brand-green/10 font-ubuntu rounded-xl py-6 text-base h-auto">
            Konsultasi
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Pricing() {
  const pricingPlans: PricingCardProps[] = [
    {
      name: "STARTER",
      price: "Rp 500.000",
      originalPrice: "Rp 600.000",
      discount: "15%",
      features: ["± 50.000 Visitor/bln", "3GB Diskspace SSD", "1 Core CPU", "512MB RAM", "Free Domain*"]
    },
    {
      name: "BOOSTER",
      price: "Rp 750.000",
      originalPrice: "Rp 900.000",
      discount: "15%",
      featured: true,
      features: ["± 90.000 Visitor/bln", "5GB Diskspace SSD", "2 Core CPU", "1GB RAM", "Free Domain*"]
    },
    {
      name: "PREMIUM",
      price: "Rp 1.200.000",
      originalPrice: "Rp 1.500.000",
      discount: "20%",
      features: ["± 150.000 Visitor/bln", "10GB Diskspace SSD", "4 Core CPU", "2GB RAM", "Free Domain*"]
    },
    {
      name: "ENTERPRISE",
      price: "Rp 2.500.000",
      originalPrice: "Rp 3.000.000",
      discount: "15%",
      features: ["Unlimited Visitor", "50GB Diskspace SSD", "8 Core CPU", "8GB RAM", "Free Domain*"]
    }
  ];

  return (
    <section id="paket" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-20 lg:px-[100px]">
        <div className="text-center mb-16">
          <p className="text-2xl text-[#444444]/60 font-medium font-ubuntu mb-4">Price of Services</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#444444] font-ubuntu leading-tight">
            Paket Terjangkau,<br />Nikmati Optimalisasi Bisnis Anda
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>

        <p className="text-center text-[#444444] font-inter text-lg max-w-5xl mx-auto">
          *Free domain .COM atau .ID untuk ID Superstar ketika beli layanan 2 tahun dan untuk ID Legend ketika beli layanan 1 tahun (free 1 tahun pertama)
        </p>
      </div>
    </section>
  );
}