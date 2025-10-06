import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

type WorkModelCardProps = {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

function WorkModelCard({ icon, title, description, features }: WorkModelCardProps) {
  return (
    <div className="border border-[#EAEAEA] rounded-xl p-10 space-y-10">
      <div className="space-y-6">
        <img src={icon} alt={title} className="w-24 h-24" />
        <div className="space-y-3">
          <h3 className="text-3xl font-bold text-[#444444] font-ubuntu">{title}</h3>
          <p className="text-xl text-[#444444] font-inter leading-relaxed">{description}</p>
        </div>
      </div>

      <div className="space-y-6">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#EAEAEA] flex items-center justify-center flex-shrink-0">
              <Check className="w-4 h-4 text-[#444444]" />
            </div>
            <p className="text-lg text-[#1C1C1C]/60 font-inter">{feature}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function WorkModels() {
  const workModels: WorkModelCardProps[] = [
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/c4d0450abd9c5e3cfa155dbd756bb7ef12304583?width=192",
      title: "Extended Team",
      description: "Selamat datang di Nusa Agency, Teman Digital Terbaik Anda! Kami adalah mitra",
      features: [
        "Staf Ekslusif hanya Untuk Anda",
        "Memaksimalkan Waktu",
        "Dukungan berkelanjutan",
        "Memaksimalkan Kualitas terbaik",
        "Efektifitas Biaya Produksi"
      ]
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/472f1514b76ceaba6196387a333010c19cae81f4?width=192",
      title: "Project Based",
      description: "Selamat datang di Nusa Agency, Teman Digital Terbaik Anda! Kami adalah mitra",
      features: [
        "Staf Ekslusif hanya Untuk Anda",
        "Memaksimalkan Waktu",
        "Dukungan berkelanjutan",
        "Memaksimalkan Kualitas terbaik",
        "Efektifitas Biaya Produksi"
      ]
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/671b13df717a55196dfb5067e7d4e8428c40e8f0?width=192",
      title: "Remote Working",
      description: "Selamat datang di Nusa Agency, Teman Digital Terbaik Anda! Kami adalah mitra",
      features: [
        "Staf Ekslusif hanya Untuk Anda",
        "Memaksimalkan Waktu",
        "Dukungan berkelanjutan",
        "Memaksimalkan Kualitas terbaik",
        "Efektifitas Biaya Produksi"
      ]
    }
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-20 lg:px-[100px]">
        <div className="mb-16">
          <p className="text-2xl text-[#444444]/60 font-medium font-ubuntu mb-6">
            HOW IT'S WORK
          </p>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#444444] font-ubuntu leading-tight">
              Menyediakan model Kerja sama<br />Terbaik untuk brand anda
            </h2>
            <Button className="bg-brand-green hover:bg-brand-green/90 text-black font-ubuntu rounded-full px-8 py-6 text-lg h-auto">
              Diskusikan Proyek
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workModels.map((model, index) => (
            <WorkModelCard key={index} {...model} />
          ))}
        </div>
      </div>
    </section>
  );
}