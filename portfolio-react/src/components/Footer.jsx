export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border pt-12 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center text-text-primary font-bold text-sm tracking-wide">
              MF
            </span>
            <div>
              <div className="text-sm font-semibold text-text-primary">
                Muhammad Fadhil Al Fikry
              </div>
              <div className="text-xs text-text-secondary">
                Sistem Informasi • Full Stack Developer
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <a href="#home" className="text-text-secondary hover:text-accent-light transition-colors">Home</a>
            <a href="#about" className="text-text-secondary hover:text-accent-light transition-colors">Tentang</a>
            <a href="#projects" className="text-text-secondary hover:text-accent-light transition-colors">Projek</a>
            <a href="#contact" className="text-text-secondary hover:text-accent-light transition-colors">Kontak</a>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-secondary">
          <p>© {currentYear} Muhammad Fadhil Al Fikry. All rights reserved.</p>
          <p>
            Built with <span className="text-accent-light">React</span> & <span className="text-accent-light">Tailwind CSS</span>
          </p>
        </div>

      </div>
    </footer>
  )
}
