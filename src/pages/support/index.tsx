import { Activity, PieChart, Command } from "lucide-react";
import React from "react";

type FeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="flex gap-4 items-start">
      <div className="w-[60px] h-[60px] bg-white shadow-sm flex items-center justify-center flex-shrink-0 p-3">
        {icon}
      </div>
      <div>
        <h3 className="text-2xl font-bold text-[#191A15] mb-2 font-ubuntu">
          {title}
        </h3>
        <p className="text-lg text-[#A6A6A6] font-inter leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Support() {
  const features: FeatureCardProps[] = [
    {
      icon: <Activity className="w-8 h-8 text-brand-teal" />,
      title: "Publishing",
      description:
        "Plan, collaborate, and publishing your contetn that drivees meaningful engagement and growth for your barnd",
    },
    {
      icon: <PieChart className="w-8 h-8 text-brand-teal" />,
      title: "Analytics",
      description: "Analyze your performance and create goegeous report",
    },
    {
      icon: <Command className="w-8 h-8 text-brand-teal" />,
      title: "Engagement",
      description: "Quiuckly navigate you anda engage with your adience",
    },
  ];

  return (
    <section className="bg-[#253993]/[0.04] py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#191A15] mb-6 font-ubuntu leading-tight">
                How we support our partner all over the world
              </h2>
              <p className="text-lg text-[#A6A6A6] font-inter leading-relaxed">
                SaaS become a common delivery model for many business
                application, including office software, messaging software,
                payroll processing software, DBMS software, management software
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-16">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-6 h-6"
                      viewBox="0 0 26 24"
                      fill="#FFC728"
                    >
                      <path d="M13 0L15.9186 8.98278H25.3635L17.7223 14.5344L20.641 23.5172L13 17.9656L5.35874 23.5172L8.27742 14.5344L0.636266 8.98278H10.0814L13 0Z" />
                    </svg>
                  ))}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#191A15] font-inter">
                    4.9
                  </span>
                  <span className="text-lg text-[#191A15] font-inter">/</span>
                  <span className="text-lg font-medium text-[#191A15] font-inter">
                    5 rating
                  </span>
                </div>
                <p className="text-lg font-bold text-[#A6A6A6] font-inter">
                  Databricks
                </p>
              </div>
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-6 h-6"
                      viewBox="0 0 26 24"
                      fill="#FFC728"
                    >
                      <path d="M13 0L15.9186 8.98278H25.3635L17.7223 14.5344L20.641 23.5172L13 17.9656L5.35874 23.5172L8.27742 14.5344L0.636266 8.98278H10.0814L13 0Z" />
                    </svg>
                  ))}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#191A15] font-inter">
                    4.9
                  </span>
                  <span className="text-lg text-[#191A15] font-inter">/</span>
                  <span className="text-lg font-medium text-[#191A15] font-inter">
                    5 rating
                  </span>
                </div>
                <p className="text-lg font-bold text-[#A6A6A6] font-inter">
                  Chain Analysis
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Features */}
          <div className="space-y-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
