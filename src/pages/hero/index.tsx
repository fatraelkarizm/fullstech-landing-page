import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-brand-blue min-h-[726px] overflow-hidden">
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/795d6df1197bf1ad6c4b4f4b0fd7b46e2a536b2b?width=2880"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-1000"
      />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between  py-8 bg-[#253993] max-w-7xl mx-auto">
        <h1 className="text-xl md:text-xl lg:text-[24px] font-bold text-white font-ubuntu">
          Fullstech
        </h1>

        <nav className="hidden lg:flex items-center gap-10">
          <a href="#layanan" className="text-white/80 hover:text-white font-ubuntu text-lg transition-colors">
            Layanan
          </a>
          <a href="#paket" className="text-white/80 hover:text-white font-ubuntu text-lg transition-colors">
            Paket
          </a>
          <a href="#tentang" className="text-white/80 hover:text-white font-ubuntu text-lg transition-colors">
            Tentang Kami
          </a>
          <a href="#portofolio" className="text-white/80 hover:text-white font-ubuntu text-lg transition-colors">
            Portofolio
          </a>
          <a href="#kontak" className="text-white/80 hover:text-white font-ubuntu text-lg transition-colors">
            Kontak Kami
          </a>
          <Button className="bg-brand-yellow hover:bg-brand-yellow/90 text-black font-medium rounded-full px-6 text-lg h-auto">
            Konsultasi Gratis!
          </Button>
        </nav>

        <button className="lg:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 md:px-20 pt-12 pb-20 lg:pt-20  bg-[#253993] ">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <div className="space-y-10">
            <h2 className="text-3xl md:text-4xl lg:text-[56px] font-bold text-white leading-tight font-ubuntu">
              Transformasikan Ide Anda Menjadi Website Menakjubkan
            </h2>
            <p className="text-base md:text-lg text-white/90 font-inter max-w-xl">
              We validate, design and build powerful native mobile and web applications that drive business growth and help you achieve your goals.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-brand-yellow hover:bg-brand-yellow/90 text-black font-ubuntu rounded-full px-6 py-6 text-lg h-auto">
                Dapatkan Diskon s/d 40% Sekarang
              </Button>
              <div className="flex items-center gap-3 bg-white/20 rounded-full px-6 py-4">
                <span className="text-white font-ubuntu text-lg">00 : 04 : 32 : 20</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/2036997a3f14d50a3dd40a0a61197918542a8e94?width=1082"
                alt="Video preview"
                className="w-full h-auto rounded-lg"
              />
              <div className="absolute inset-0 bg-[#161C2D]/20 rounded-lg flex items-center justify-center">
                <button className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                  <Play className="w-4 h-4 md:w-8 md:h-8 text-[#473BF0] fill-[#473BF0] ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}