type PartnerLogo = {
  src: string;
  alt: string;
  height?: string;
}

export default function PartnerLogos() {
  const logos: PartnerLogo[] = [
    {
      src: "https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=287",
      alt: "Treva"
    },
    {
      src: "https://api.builder.io/api/v1/image/assets/TEMP/1db59a8a42ea1d605cf46d7e37530592276d5d2a?width=248",
      alt: "Lighting"
    },
    {
      src: "https://api.builder.io/api/v1/image/assets/TEMP/4f8640596f1895f4eda2472d80a6bb519d7d0391?width=200",
      alt: "Liva"
    },
    {
      src: "https://api.builder.io/api/v1/image/assets/TEMP/2b60bb84f00e2887e91f1c0b5e0ca729d525efa5?width=341",
      alt: "Asgardia"
    },
    {
      src: "https://api.builder.io/api/v1/image/assets/TEMP/eeac192d3d753f4a6175663f88087777075523ea?width=336",
      alt: "Earth 2.0"
    },
    {
      src: "https://api.builder.io/api/v1/image/assets/TEMP/356a9014e2ccccc77d2b80f47436a80a6c6c344b?width=305",
      alt: "Amara"
    },
    {
      src: "https://api.builder.io/api/v1/image/assets/TEMP/56e6ea10b0ed93159bb717a66fd2caef156c6cb8?width=311",
      alt: "Velocity 9"
    },
    {
      src: "https://api.builder.io/api/v1/image/assets/TEMP/2a4ea324dc89577749d3dc90ed90f8c1036559e5?width=320",
      alt: "Muzica"
    }
  ];

  return (
    <section className="bg-[#F4F5F9] py-12 overflow-hidden">
      <div className="flex items-center gap-16 px-6 opacity-30 animate-scroll">
        {logos.map((logo, index) => (
          <img
            key={index}
            src={logo.src}
            alt={logo.alt}
            className="h-10"
          />
        ))}
      </div>
    </section>
  );
}