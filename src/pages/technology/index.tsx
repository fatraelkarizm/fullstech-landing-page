type Technology = {
  name: string;
}

export default function Technology() {
  const technologies: Technology[] = [
    { name: "Typescript" },
    { name: "Codeigniter" },
    { name: "Laravel" },
    { name: "React JS" },
    { name: "Node JS" },
    { name: "Flutter" },
    { name: "React Native" },
    { name: "PHP" }
  ];

  return (
    <section className="bg-[#00285D]/[0.02] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-20 lg:px-[100px]">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-4 gap-8">
            {technologies.map((tech, index) => (
              <div key={index} className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-gray-300" />
                <p className="text-lg font-bold text-[#444444] font-ubuntu text-center">
                  {tech.name}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <h3 className="text-5xl md:text-6xl font-bold text-brand-green font-ubuntu">
              100+
            </h3>
            <h2 className="text-3xl md:text-4xl font-bold text-[#444444] font-ubuntu">
              Teknologi yang digunakan<br />Dalam Pengembangan
            </h2>
            <p className="text-2xl text-[#444444] font-inter leading-relaxed">
              Selamat datang di Nusa Agency, Teman Digital Terbaik Anda! Kami adalah mitra pilihan utama untuk solusi IT terdepan, menawarkan beragam layanan yang mencakup pembuatan website, digital
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}