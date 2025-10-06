type ProjectCardProps = {
  title: string;
}

function ProjectCard({ title }: ProjectCardProps) {
  return (
    <div className="space-y-6">
      <div className="w-full h-[280px] bg-gray-300 rounded" />
      <p className="text-xl font-medium text-black font-ubuntu">{title}</p>
    </div>
  );
}

export default function Portfolio() {
  const projects: ProjectCardProps[] = [
    { title: "My Republic Bandung Center Website" },
    { title: "Open Journal System Universitas Pasundan, Bandung." },
    { title: "Pusat informasi stanting dan penurunan angka stanting, SIKAMBING" }
  ];

  return (
    <section id="portofolio" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-20 lg:px-[100px]">
        <div className="text-center mb-16">
          <p className="text-2xl text-[#444444]/60 font-medium font-ubuntu mb-4">
            OUR PORTFOLIO
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#444444] font-ubuntu">
            Featured Projects
          </h2>
        </div>

        <div className="space-y-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project, index) => (
              <ProjectCard key={index + projects.length} {...project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}