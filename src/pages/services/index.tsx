type ServiceCardProps = {
  icon: string;
  title: string;
  description: string;
}

function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="bg-[#00285D]/[0.04] rounded-3xl p-7 space-y-10">
      <img src={icon} alt={title} className="w-16 h-16" />
      <div className="space-y-3">
        <h3 className="text-2xl font-bold text-[#444444] font-ubuntu">{title}</h3>
        <p className="text-lg text-[#444444] font-inter leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default function Services() {
  const services: ServiceCardProps[] = [
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/b29ac397e9716db7fd2b9ea4578507836eaf1784?width=128",
      title: "Website Development",
      description: "Selamat datang di Nusa Agency, Teman Digital Terbaik Anda! Kami adalah mitra pilihan utama untuk solusi IT terdepan."
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/1fe63dcfff4d7d263ada2c88cdc1866676b896f8?width=128",
      title: "Landing page / Comprof",
      description: "Selamat datang di Nusa Agency, Teman Digital Terbaik Anda! Kami adalah mitra pilihan utama untuk solusi IT terdepan."
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/88867a43839c64a93e1bd18b8bca4122ac96e2ed?width=128",
      title: "OJS Development",
      description: "Selamat datang di Nusa Agency, Teman Digital Terbaik Anda! Kami adalah mitra pilihan utama untuk solusi IT terdepan."
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/9517c06e4b9cdf5f9453f02b1728732618ca98c9?width=128",
      title: "Mobile Development",
      description: "Selamat datang di Nusa Agency, Teman Digital Terbaik Anda! Kami adalah mitra pilihan utama untuk solusi IT terdepan."
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/b97f2053b40082e30e8f41b42fc938c14df6a0ef?width=128",
      title: "Desain UI/UX",
      description: "Selamat datang di Nusa Agency, Teman Digital Terbaik Anda! Kami adalah mitra pilihan utama untuk solusi IT terdepan."
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/88eb52ec9453a279fbdeb5bd2c9f687abc8b0adc?width=128",
      title: "Digital Marketing",
      description: "Selamat datang di Nusa Agency, Teman Digital Terbaik Anda! Kami adalah mitra pilihan utama untuk solusi IT terdepan."
    }
  ];

  return (
    <section id="layanan" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          <div>
            <p className="text-2xl text-[#444444]/60 font-bold font-ubuntu mb-4">Layanan Kami</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#444444] font-ubuntu leading-tight max-w-xl">
              Tingkatkan Potensi Bisnis melalui platform digital.
            </h2>
          </div>
          <p className="text-lg text-[#444444] font-inter max-w-md text-right">
            We validate, design and build powerful native mobile and web applications that drive business growth and help you achieve your goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}