import presensiImg from '../assets/presensi_karyawan.png'
import menuLinkImg from '../assets/MenuLink.png'
import tokoKitaImg from '../assets/toko_kita.png'
import simSkripsiImg from '../assets/simskirp1.png'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Sistem Presensi Karyawan',
      badge: 'Web App',
      description: 'Mengembangkan sistem presensi karyawan berbasis web yang mendigitalisasi proses absensi, sehingga pencatatan kehadiran lebih terpusat, akurat, dan mempermudah penyusunan laporan administrasi.',
      image: presensiImg,
      link: 'https://github.com/mhmmadfdh/PresensiKaryawanUnismuhPalu',
      tech: 'Backend/DB • UI'
    },
    {
      id: 2,
      title: 'MenuLink',
      badge: 'QR • Transaksi',
      description: 'Sistem manajemen restoran berbasis web untuk meningkatkan efisiensi operasional melalui pemesanan menggunakan QR Code, pengelolaan transaksi, stok, dan laporan penjualan dalam satu platform.',
      image: menuLinkImg,
      link: 'https://github.com/mhmmadfdh/MenuLink-Restaurant_System',
      tech: 'QR Flow • Stok • Laporan'
    },
    {
      id: 3,
      title: 'Toko Kita',
      badge: 'Marketplace',
      description: 'Membangun aplikasi marketplace berbasis web untuk mempermudah proses jual beli online melalui pengelolaan toko, katalog produk, keranjang belanja, dan transaksi dalam satu sistem terintegrasi.',
      image: tokoKitaImg,
      link: 'https://github.com/mhmmadfdh/Toko_Kita-Marketplace_Application',
      tech: 'Catalog • Cart • Checkout'
    },
    {
      id: 4,
      title: 'SIM SKRIPSI',
      badge: 'Sistem Informasi',
      description: 'Mengembangkan sistem informasi manajemen skripsi berbasis web untuk mendigitalisasi proses pengajuan judul, pendaftaran seminar proposal, ujian skripsi, ujian komprehensif, serta monitoring progres skripsi secara terintegrasi.',
      image: simSkripsiImg,
      link: 'https://github.com/mhmmadfdh/SIMSkripsi-IntegratedThesisManagementInformationSystem',
      tech: 'Workflow • Monitoring'
    }
  ]

  const experiences = [
    {
      id: 1,
      role: 'Freelance Web Developer',
      company: 'Universitas Muhammadiyah Palu',
      period: 'Maret 2026 - Mei 2026',
      points: [
        'Mengembangkan sistem presensi karyawan berbasis web untuk mendigitalisasi proses absensi.',
        'Merancang modul pengelolaan data karyawan, pencatatan kehadiran, dan laporan presensi.',
        'Meningkatkan efisiensi administrasi melalui digitalisasi proses presensi.',
        'Mempermudah monitoring kehadiran dan pembuatan laporan presensi secara terpusat.'
      ]
    },
    {
      id: 2,
      role: 'Asisten Praktikum',
      company: 'Forum Asisten Yogyakarta',
      period: 'Maret 2025 - Februari 2026',
      points: [
        'Membimbing praktikum empat mata kuliah yang mencakup algoritma, basis data, dan pengembangan web.',
        'Melakukan sesi praktikum dan troubleshooting untuk memecahkan masalah teknis secara langsung.',
        'Mengampu praktikum Struktur Data, Sistem Manajemen Basis Data, Sistem Manajemen Basis Data Lanjut, dan Pemrograman Web Lanjut.'
      ]
    }
  ]

  return (
    <section id="projects" className="section-base relative border-t border-border/50 bg-primary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="chip mb-4 inline-block">💻 Portofolio</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
            Karya & <span className="gradient-text">Pengalaman</span>
          </h2>
          <p className="text-text-secondary mt-3 max-w-lg mx-auto">Daftar sistem yang pernah dikerjakan</p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {projects.map((project, index) => (
            <article 
              key={project.id} 
              className="card-dark group flex flex-col h-full overflow-hidden"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="relative aspect-video overflow-hidden border-b border-border">
                <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-text-primary group-hover:text-accent-light transition-colors">
                    {project.title}
                  </h3>
                  <span className="px-2.5 py-1 rounded bg-surface text-accent-light text-xs font-medium border border-border shrink-0 ml-4">
                    {project.badge}
                  </span>
                </div>
                
                <p className="text-text-secondary text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-text-primary hover:text-accent-light transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                    Lihat GitHub
                  </a>
                  <span className="text-xs text-text-secondary">{project.tech}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Experience Section */}
        <div className="card-dark p-6 sm:p-8 relative overflow-hidden" data-aos="fade-up">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <h3 className="text-xl font-bold text-text-primary mb-8 flex items-center gap-3">
              <span className="p-2 rounded-lg bg-surface border border-border">💼</span>
              Pengalaman
            </h3>
            
            <div className="space-y-10">
              {experiences.map((exp, index) => (
                <div key={exp.id} className="relative pl-6 sm:pl-8">
                  {/* Timeline connector */}
                  {index !== experiences.length - 1 && (
                    <div className="absolute left-[7px] sm:left-[11px] top-6 bottom-[-2.5rem] w-px bg-border" />
                  )}
                  {/* Timeline dot */}
                  <div className="absolute left-0 sm:left-1 top-1.5 w-4 h-4 rounded-full border-2 border-accent bg-primary" />
                  
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
                    <div>
                      <h4 className="text-base font-semibold text-text-primary">{exp.role}</h4>
                      <div className="text-sm text-accent-light font-medium">{exp.company}</div>
                    </div>
                    <span className="text-xs text-text-secondary px-2.5 py-1 rounded bg-surface border border-border shrink-0 w-max">
                      {exp.period}
                    </span>
                  </div>
                  
                  <ul className="space-y-2">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-text-secondary text-sm leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-border shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        
      </div>
    </section>
  )
}
