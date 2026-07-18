import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value })
  }

  const handleMailto = () => {
    const subject = encodeURIComponent('Portofolio - Diskusi Proyek')
    const body = encodeURIComponent(
      `Halo Muhammad,\n\nSaya ${formData.name} ingin diskusi proyek saya dengan Anda.\n\nPesan:\n${formData.message}\n\nDari: ${formData.email}`
    )
    window.location.href = `mailto:fadhilalfikry@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section-base relative border-t border-border/50 bg-primary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="chip mb-4 inline-block">✉️ Kontak</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
            Mari <span className="gradient-text">Berdiskusi</span>
          </h2>
          <p className="text-text-secondary mt-3 max-w-lg mx-auto">Hubungi saya untuk mendiskusikan peluang kerja sama atau proyek baru.</p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Info & Links */}
          <div className="md:col-span-2 card-dark p-6 sm:p-8" data-aos="fade-right" data-aos-duration="700">
            <h3 className="text-lg font-semibold text-text-primary mb-6">Info Kontak</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center border border-border group-hover:border-accent group-hover:text-accent-light transition-colors text-text-secondary">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-text-secondary mb-1">Email</div>
                  <a href="mailto:fadhilalfikry@gmail.com" className="text-text-primary font-medium hover:text-accent-light transition-colors">fadhilalfikry@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center border border-border group-hover:border-accent group-hover:text-accent-light transition-colors text-text-secondary">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-text-secondary mb-1">Telepon / WhatsApp</div>
                  <a href="tel:089631963255" className="text-text-primary font-medium hover:text-accent-light transition-colors">089631963255</a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center border border-border group-hover:border-accent group-hover:text-accent-light transition-colors text-text-secondary">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-text-secondary mb-1">LinkedIn</div>
                  <a href="https://linkedin.com/in/mhmmadfadhil" target="_blank" rel="noreferrer" className="text-text-primary font-medium hover:text-accent-light transition-colors">linkedin.com/in/mhmmadfadhil</a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center border border-border group-hover:border-accent group-hover:text-accent-light transition-colors text-text-secondary">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-text-secondary mb-1">Lokasi</div>
                  <div className="text-text-primary font-medium">Daerah Istimewa Yogyakarta</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-3 card-dark p-6 sm:p-8" data-aos="fade-left" data-aos-duration="700">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Pesan Singkat</h3>
            <p className="text-sm text-text-secondary mb-6">
              Isi form di bawah untuk membuat draf pesan email secara instan.
            </p>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleMailto(); }}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm font-medium text-text-secondary">Nama</label>
                  <input 
                    type="text" 
                    id="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    placeholder="Masukkan nama kamu" 
                    required 
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-text-secondary">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    placeholder="contoh@email.com" 
                    required 
                  />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-sm font-medium text-text-secondary">Pesan</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  value={formData.message} 
                  onChange={handleChange} 
                  placeholder="Tuliskan kebutuhan proyek atau tawaran kerja sama..." 
                  required 
                ></textarea>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <p className="text-xs text-text-secondary max-w-[200px]">
                  *Membuka email client default kamu untuk mengirim pesan
                </p>
                <button type="submit" className="btn-accent">
                  Buat Email ↗
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </section>
  )
}
