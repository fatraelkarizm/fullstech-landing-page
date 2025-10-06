type TestimonialCardProps = {
  name: string;
  position: string;
  testimonial: string;
}

function TestimonialCard({ name, position, testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 space-y-10">
      <div className="space-y-6">
        <div className="w-[100px] h-[100px] rounded-full bg-[#B2AD96]" />
        <div>
          <h3 className="text-3xl font-bold text-black font-ubuntu mb-3">{name}</h3>
          <p className="text-xl text-[#444444] font-inter">{position}</p>
        </div>
      </div>
      <p className="text-xl text-[#444444] font-inter leading-relaxed">{testimonial}</p>
    </div>
  );
}

export default function Testimonials() {
  const testimonial: TestimonialCardProps = {
    name: "Andi Pratama",
    position: "CEO PT. Kreatif Digital",
    testimonial: '" Layanan pembuatan website dari tim ini sangat profesional. Mereka memahami kebutuhan kami dan menghasilkan website yang modern dan responsif. Kami sangat puas dengan hasil akhirnya! "'
  };

  return (
    <section className="bg-[#253993]/[0.04] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-20 lg:px-[100px]">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-blue font-ubuntu text-center mb-16">
          Testimoni Klien
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[...Array(6)].map((_, i) => (
            <TestimonialCard key={i} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}