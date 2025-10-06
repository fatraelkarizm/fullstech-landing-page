type FooterLink = {
  label: string;
  href: string;
}

type FooterSection = {
  title: string;
  links: FooterLink[];
}

export default function Footer() {
  const navigationLinks: FooterLink[] = [
    { label: "Beranda", href: "#" },
    { label: "Portofolio", href: "#portofolio" },
    { label: "Karir", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Kontak Kami", href: "#kontak" }
  ];

  const serviceLinks: FooterLink[] = [
    { label: "OJS Development", href: "#" },
    { label: "Web Development", href: "#" },
    { label: "Desain UI/UX", href: "#" },
    { label: "Mobile Development", href: "#" },
    { label: "Digital Marketing", href: "#" },
    { label: "SEO Spesialis", href: "#" }
  ];

  return (
    <footer id="kontak" className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto ">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/640561b6a03272f7f95cff172c129ddf073ccc36?width=464"
              alt="Nusa Agency"
              className="h-10 mb-8"
            />
            <div>
              <h3 className="text-lg font-semibold text-[#111] font-jakarta mb-2">Sumedang</h3>
              <p className="text-lg text-[#111]/60 font-jakarta">
                Janati Park, Jl. Raya Jatinangor No.km 20 Ruko No.1B, Cibeusi, Kec. Jatinangor
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#111] font-ubuntu mb-10">Navigasi Cepat</h3>
            <ul className="space-y-6">
              {navigationLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-lg text-[#111]/60 hover:text-[#111] font-jakarta transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#111] font-ubuntu mb-10">Layanan Kami</h3>
            <ul className="space-y-6">
              {serviceLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-lg text-[#111]/60 hover:text-[#111] font-jakarta transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#111] font-ubuntu mb-10">Kontak</h3>
            <ul className="space-y-6">
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4C2.897 4 2 4.897 2 6V18C2 19.103 2.897 20 4 20H20C21.103 20 22 19.103 22 18V6C22 4.897 21.103 4 20 4ZM20 6V6.511L12 12.734L4 6.512V6H20ZM4 18V9.044L11.386 14.789C11.5611 14.9265 11.7773 15.0013 12 15.0013C12.2227 15.0013 12.4389 14.9265 12.614 14.789L20 9.044L20.002 18H4Z" />
                </svg>
                <span className="text-lg text-[#111]/60 font-jakarta">info@nusaagency.com</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-brand-blue mt-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 14C14.206 14 16 12.206 16 10C16 7.794 14.206 6 12 6C9.794 6 8 7.794 8 10C8 12.206 9.794 14 12 14ZM12 8C13.103 8 14 8.897 14 10C14 11.103 13.103 12 12 12C10.897 12 10 11.103 10 10C10 8.897 10.897 8 12 8Z" />
                  <path d="M11.42 21.814C11.5892 21.9349 11.792 21.9998 12 21.9998C12.2079 21.9998 12.4107 21.9349 12.58 21.814C12.884 21.599 20.029 16.44 20 10C20 5.589 16.411 2 12 2C7.58897 2 3.99997 5.589 3.99997 9.995C3.97097 16.44 11.116 21.599 11.42 21.814ZM12 4C15.309 4 18 6.691 18 10.005C18.021 14.443 13.612 18.428 12 19.735C10.389 18.427 5.97897 14.441 5.99997 10C5.99997 6.691 8.69097 4 12 4Z" />
                </svg>
                <span className="text-lg text-[#111]/60 font-jakarta">
                  Perumahan Janati Park, Jl. Raya Cirebon - Bandung Ruko 1-C, Cibeusi, Kec. Jatinangor, Kabupaten Sumedang, Jawa Barat 45363
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16.57 22.0001C16.8356 22.0017 17.0989 21.9503 17.3444 21.849C17.5899 21.7477 17.8128 21.5985 18 21.4101L20.71 18.7001C20.8963 18.5128 21.0008 18.2593 21.0008 17.9951C21.0008 17.731 20.8963 17.4775 20.71 17.2901L16.71 13.2901C16.5227 13.1039 16.2692 12.9993 16.005 12.9993C15.7408 12.9993 15.4874 13.1039 15.3 13.2901L13.7 14.8801C12.5923 14.5848 11.5663 14.041 10.7 13.2901C9.95115 12.4224 9.40766 11.397 9.11003 10.2901L10.7 8.69014C10.8863 8.50278 10.9908 8.24933 10.9908 7.98514C10.9908 7.72096 10.8863 7.4675 10.7 7.28014L6.70003 3.28014C6.51267 3.09389 6.25922 2.98935 5.99503 2.98935C5.73085 2.98935 5.4774 3.09389 5.29003 3.28014L2.59003 6.00014C2.40167 6.18738 2.25248 6.41027 2.15118 6.65579C2.04988 6.90131 1.9985 7.16455 2.00003 7.43014C2.09076 11.2724 3.62611 14.9394 6.30003 17.7001C9.06075 20.3741 12.7277 21.9094 16.57 22.0001ZM6.00003 5.41014L8.59003 8.00014L7.30003 9.29014C7.17785 9.40459 7.08636 9.54788 7.03395 9.70687C6.98153 9.86586 6.96987 10.0355 7.00003 10.2001C7.3738 11.8705 8.16514 13.4188 9.30003 14.7001C10.5804 15.8365 12.1291 16.628 13.8 17.0001C13.9622 17.034 14.1303 17.0271 14.2891 16.98C14.4479 16.9329 14.5926 16.847 14.71 16.7301L16 15.4101L18.59 18.0001L16.59 20.0001C13.2738 19.9148 10.1095 18.5913 7.72003 16.2901C5.41295 13.8997 4.08564 10.7312 4.00003 7.41014L6.00003 5.41014ZM20 11.0001H22C22.026 9.81114 21.8109 8.6292 21.3678 7.52555C20.9247 6.4219 20.2627 5.41939 19.4217 4.57844C18.5808 3.73749 17.5783 3.07551 16.4746 2.63239C15.371 2.18928 14.189 1.97421 13 2.00014V4.00014C13.9279 3.96804 14.8525 4.12715 15.7163 4.46758C16.5801 4.808 17.3647 5.32246 18.0212 5.97898C18.6777 6.6355 19.1922 7.42005 19.5326 8.28385C19.873 9.14765 20.0321 10.0722 20 11.0001Z" />
                  <path d="M13 8C15.1 8 16 8.9 16 11H18C18 7.78 16.22 6 13 6V8Z" />
                </svg>
                <span className="text-lg text-[#111]/60 font-jakarta">+62 8810-2237-6684</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t">
          <p className="text-lg text-[#111]/60 font-jakarta">
            Nusaagency 2024. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}