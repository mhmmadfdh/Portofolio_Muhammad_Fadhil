import bootstrapImg from '../assets/skills/bootstrap.png'
import cssImg from '../assets/skills/css.png'
import githubImg from '../assets/skills/github.png'
import htmlImg from '../assets/skills/html.jpg'
import mysqlImg from '../assets/skills/mysql.png'
import phpImg from '../assets/skills/php.png'
import jsImg from '../assets/skills/javascript.png'
import ciImg from '../assets/skills/ci.png'
import vscodeImg from '../assets/skills/vscode.png'
import xamppImg from '../assets/skills/xampp.png'
import msImg from '../assets/skills/microsoft.jpg'

export default function Skills() {
  const categories = [
    {
      title: 'Bahasa',
      skills: [
        { name: 'Bahasa Indonesia (Aktif)' }, 
        { name: 'Bahasa Inggris (Pasif)' }
      ]
    },
    {
      title: 'Hard Skill',
      skills: [
        { name: 'HTML5', icon: htmlImg }, 
        { name: 'CSS3', icon: cssImg }, 
        { name: 'JavaScript', icon: jsImg }, 
        { name: 'PHP', icon: phpImg }, 
        { name: 'MySQL', icon: mysqlImg }, 
        { name: 'CodeIgniter 3', icon: ciImg },
        { name: 'Bootstrap', icon: bootstrapImg },
        { name: 'GitHub', icon: githubImg }
      ]
    },
    {
      title: 'Tools',
      skills: [
        { name: 'VS Code', icon: vscodeImg }, 
        { name: 'XAMPP', icon: xamppImg }, 
        { name: 'Microsoft Office', icon: msImg }
      ]
    }
  ]

  const softSkills = [
    'System Analysis',
    'Database Design',
    'REST API',
    'Debugging',
    'Team Collaboration'
  ]

  return (
    <section id="skills" className="section-base relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="chip mb-4 inline-block">⚡ Kemampuan</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
            Hard Skill & <span className="gradient-text">Soft Skill</span>
          </h2>
          <p className="text-text-secondary mt-3 max-w-lg mx-auto">Keahlian dan alat yang saya gunakan</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Hard Skills */}
          <div className="card-dark p-6 sm:p-8" data-aos="fade-right" data-aos-duration="700">
            <h3 className="text-xs font-bold tracking-widest text-accent-light uppercase mb-6">Kemampuan Teknis</h3>
            
            <div className="space-y-8">
              {categories.map((category, idx) => (
                <div key={idx}>
                  <div className="text-text-primary font-medium mb-3">{category.title}</div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <span key={i} className="flex items-center gap-2 px-3 py-1.5 bg-surface border border-border text-text-secondary text-sm rounded-lg hover:border-accent hover:text-text-primary transition-colors">
                        {skill.icon && <img src={skill.icon} alt={skill.name} className="w-5 h-5 object-contain" />}
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills & Work Approach */}
          <div className="card-dark p-6 sm:p-8 space-y-8" data-aos="fade-left" data-aos-duration="700">
            <div>
              <h3 className="text-xs font-bold tracking-widest text-accent-light uppercase mb-6">Soft Skill</h3>
              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill, i) => (
                  <div key={i} className="flex items-center gap-2 bg-accent-glow px-4 py-2 border border-accent/20 rounded-lg">
                    <svg className="w-4 h-4 text-accent-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm font-medium text-accent-light">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-widest text-accent-light uppercase mb-4">Cara Kerja</h3>
              <p className="text-text-secondary text-sm leading-relaxed p-4 bg-surface rounded-xl border border-border">
                Saya terbiasa memulai dari analisis kebutuhan dan memetakan alur sistem, lalu melanjutkan perancangan database dan implementasi fitur secara bertahap. Pendekatan ini membantu sistem tetap terstruktur, mudah di-maintain, dan sesuai kebutuhan pengguna.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
