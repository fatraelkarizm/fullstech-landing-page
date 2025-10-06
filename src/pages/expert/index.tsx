import { Button } from "@/components/ui/button";

type StatCardProps = {
  number: string;
  description: string;
}

function StatCard({ number, description }: StatCardProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-3xl font-bold text-[#161C2D] font-ubuntu">{number}</h3>
      <p className="text-lg text-[#161C2D]/70 font-inter leading-relaxed">{description}</p>
    </div>
  );
}

export default function Expert() {
  const stats: StatCardProps[] = [
    {
      number: "1M+",
      description: "Customers visit Albino every month to get their service done."
    },
    {
      number: "92%",
      description: "Satisfaction rate comes from our awesome customers."
    },
    {
      number: "4.9/5.0",
      description: "Average customer ratings we have got all over internet."
    }
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-20 lg:px-[100px]">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-[54px] font-bold text-[#161C2D] font-ubuntu leading-tight mb-4">
                Experienced experts are giving advices.
              </h2>
              <p className="text-xl md:text-2xl text-[#161C2D]/70 font-inter leading-relaxed">
                With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
              </p>
            </div>
            <Button className="bg-brand-yellow hover:bg-brand-yellow/90 text-black font-ubuntu rounded-full px-6 py-6 text-lg h-auto">
              Konsultasi Gratis!
            </Button>
          </div>

          <div className="flex gap-10">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/7e8adbe04e5603f755aa72fb3d6279e4cc12a031?width=640"
              alt="Expert team"
              className="w-80 h-[420px] object-cover rounded-lg"
            />
            <div className="space-y-12 pt-8">
              {stats.map((stat, index) => (
                <StatCard key={index} {...stat} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}