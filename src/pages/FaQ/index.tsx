type FAQItemProps = {
  question: string;
  answer?: string;
  defaultOpen?: boolean;
}

function FAQItem({ question, answer, defaultOpen = false }: FAQItemProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-6">
        <h3 className="text-2xl text-[#444444] font-ubuntu">{question}</h3>
        <button className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
      {defaultOpen && answer && (
        <p className="text-lg text-[#444444]/60 font-inter leading-relaxed">{answer}</p>
      )}
    </div>
  );
}

export default function FAQ() {
  const faqs: FAQItemProps[] = [
    {
      question: "Berapa lama untuk membuat sebuah website?",
      answer: "Waktu pembuatan website tergantung pada kompleksitas dan kebutuhan fitur. Secara umum, pembuatan website sederhana membutuhkan waktu sekitar 2-4 minggu, sedangkan website yang lebih kompleks bisa memakan waktu 6-8 minggu atau lebih.",
      defaultOpen: true
    },
    {
      question: "Apa saja yang termasuk dalam paket pembuatan website?"
    },
    {
      question: "Bagaimana proses kerja desain UI/UX di perusahaan Anda?"
    },
    {
      question: "Apakah OJS yang Anda kembangkan akan SEO-friendly?"
    },
    {
      question: "Apa saja layanan yang termasuk dalam digital marketing?"
    }
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-20 lg:px-[100px]">
        <p className="text-2xl text-[#444444]/60 font-medium font-ubuntu mb-6">
          Pertanyaan Umum
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#444444] font-ubuntu leading-tight">
            Frequently<br />Asked Question
          </h2>

          <div className="space-y-10">
            {faqs.map((faq, index) => (
              <FAQItem key={index} {...faq} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}