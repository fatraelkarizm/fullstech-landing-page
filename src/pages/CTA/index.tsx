import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="relative bg-brand-blue py-24 overflow-hidden">
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/972d22b901cf457d6a7c7d7b728bc8c7d8b232bc?width=2880"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-ubuntu leading-tight">
              Penasaran dengan proses<br />pengerjaan project Anda?
            </h2>
            <p className="text-lg text-white/80 font-inter">
              Selamat datang di Nusa Agency, Teman Digital Terbaik Anda! Kami adalah mitra pilihan utama untuk solusi IT Terbaik.
            </p>
            <Button className="bg-brand-yellow hover:bg-brand-yellow/90 text-black font-ubuntu rounded-full px-8 py-7 text-lg h-auto">
              Diskusikan Proyek Anda
            </Button>
          </div>
          <div className="hidden lg:block">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/4a76af3a79870f3ccf09e2ded9f9905a43fe8953?width=1216"
              alt="Team collaboration"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}