export default function About() {
  return (
    <section id="about" className="section-base relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="chip mb-4 inline-block">👤 Tentang Saya</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
            Profil & <span className="gradient-text">Pendidikan</span>
          </h2>
          <p className="text-text-secondary mt-3 max-w-lg mx-auto">Profil dan pendidikan ringkas</p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Profil */}
          <div className="card-dark p-6 sm:p-8" data-aos="fade-right" data-aos-duration="700">
            <h3 className="text-xs font-bold tracking-widest text-accent-light uppercase mb-4">Profil</h3>
            <p className="text-text-secondary leading-relaxed">
              Saya adalah calon lulusan Sistem Informasi yang berfokus pada pengembangan web dan sistem digital.
              Berpengalaman mengembangkan sistem berbasis web mulai dari analisis kebutuhan, perancangan database,
              hingga implementasi fitur menggunakan{' '}
              <span className="text-text-primary font-medium">HTML, CSS, JavaScript, PHP, dan CodeIgniter 3</span>.
              Aktif sebagai Asisten Praktikum yang memperkuat kemampuan problem solving, komunikasi, dan pemahaman teknis
              dalam pengembangan sistem.
            </p>
          </div>

          {/* Pendidikan + Keunggulan */}
          <div className="card-dark p-6 sm:p-8 space-y-6" data-aos="fade-left" data-aos-duration="700">
            <div>
              <h3 className="text-xs font-bold tracking-widest text-accent-light uppercase mb-4">Pendidikan</h3>
              <div className="timeline-line relative pl-6">
                <div className="timeline-dot" />
                <div>
                  <div className="text-text-primary font-medium">Universitas Amikom Yogyakarta – Sistem Informasi</div>
                  <div className="text-text-secondary text-sm mt-1">September 2023 - Sekarang</div>
                  <span className="inline-block mt-2 px-3 py-1 bg-accent-glow text-accent-light text-xs font-semibold rounded-full border border-accent/20">
                    IPK: 3.88
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-widest text-accent-light uppercase mb-4">Rangkuman Keunggulan</h3>
              <ul className="space-y-3">
                {[
                  'Analisis kebutuhan & alur sistem',
                  'Perancangan database yang terstruktur',
                  'Implementasi fitur UI & backend (PHP/CI3)',
                  'Berkolaborasi dan mampu membimbing teknis',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-text-secondary text-sm">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-accent-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
