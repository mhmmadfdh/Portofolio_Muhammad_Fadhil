import fotoSaya from '../assets/foto_saya.JPG'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-grid overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -right-32 w-80 h-80 bg-accent-light/8 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 relative z-10 w-full">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="lg:col-span-3 space-y-6" data-aos="fade-right" data-aos-duration="800">
            <div className="flex items-center gap-3">
              <span className="chip">📍 Daerah Istimewa Yogyakarta</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Halo, saya{' '}
              <span className="gradient-text">Muhammad Fadhil Al Fikry</span>.
            </h1>

            <p className="text-text-secondary text-lg leading-relaxed max-w-xl">
              Calon lulusan Sistem Informasi yang fokus pada pengembangan web dan sistem digital.
              Dari analisis kebutuhan, perancangan database, hingga implementasi fitur.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a className="btn-accent" href="mailto:fadhilalfikry@gmail.com">
                ✉️ Email saya
              </a>
              <a
                className="btn-outline-accent"
                href="https://linkedin.com/in/mhmmadfadhil"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a className="btn-ghost" href="#projects">
                Lihat Projek →
              </a>
            </div>

            <ul className="flex flex-wrap gap-x-8 gap-y-3 pt-4 text-sm text-text-secondary">
              <li>
                <span className="text-accent-light font-medium">Telp</span>{' '}
                <a href="tel:089631963255" className="hover:text-text-primary transition-colors">089631963255</a>
              </li>
              <li>
                <span className="text-accent-light font-medium">Email</span>{' '}
                <a href="mailto:fadhilalfikry@gmail.com" className="hover:text-text-primary transition-colors">fadhilalfikry@gmail.com</a>
              </li>
              <li>
                <span className="text-accent-light font-medium">Domisili</span>{' '}
                Yogyakarta
              </li>
            </ul>
          </div>

          {/* Right: Summary Card */}
          <div className="lg:col-span-2" data-aos="fade-left" data-aos-duration="800" data-aos-delay="200">
            <div className="card-dark p-6 sm:p-8 space-y-5">
              {/* Photo */}
              <div className="flex justify-center">
                <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-accent/30 shadow-xl shadow-accent/10 animate-float">
                  <img src={fotoSaya} alt="Muhammad Fadhil Al Fikry" className="w-full h-full object-cover" />
                </div>
              </div>

              <h2 className="text-lg font-semibold text-center text-text-primary">Ringkasan</h2>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-text-secondary text-sm">Fokus</span>
                  <span className="text-accent-light text-sm font-medium">Web & Sistem Digital</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-text-secondary text-sm">Teknologi</span>
                  <span className="text-accent-light text-sm font-medium">HTML, CSS, JS, PHP, CI3</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-text-secondary text-sm">Peran</span>
                  <span className="text-accent-light text-sm font-medium">Full Stack Dev</span>
                </div>
              </div>

              <p className="text-text-secondary text-sm leading-relaxed text-center">
                Siap membantu pengembangan sistem yang terstruktur, efisien, dan mudah dikelola.
              </p>

              <a className="btn-accent w-full text-center block" href="#contact">
                Bahas kebutuhan proyek
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
