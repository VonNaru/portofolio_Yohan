import './Projects.css'

function Projects() {
  const projects = [
    {
      title: 'Vidiografis Pancasila',
      description: 'Dokumentasi visual tentang nilai-nilai Pancasila dan implementasinya di Universitas Pradita. Sebuah proyek produksi video yang menggali makna mendalam dari setiap sila.',
      category: 'Video Production',
      link: 'https://youtu.be/6nCZxUchPIE?si=SuN1I9lztVjI3rVw',
      highlights: ['Dokumentasi', 'Pancasila', 'Video']
    },
    {
      title: 'Podcast Praktik Toleransi Beragama',
      description: 'Podcast bersama Ustadz Muhammad Iqbal, S.KOM membahas praktik toleransi dalam beragama. Sebuah inisiatif untuk membangun pemahaman dan dialog antar umat.',
      category: 'Podcast',
      link: 'https://youtu.be/89YqXSzhLf0?si=mMhnQthhnB9icRNM',
      highlights: ['Toleransi', 'Dialog', 'Keagamaan']
    },
    {
      title: 'Artikel: Praktik Toleransi di Kampus',
      description: 'Artikel blog mendalam tentang praktik toleransi dalam beragama di lingkungan kampus. Hasil riset dan pengalaman nyata tentang keberagaman di institusi pendidikan.',
      category: 'Article',
      link: 'https://hanzznews.wordpress.com/2026/04/08/praktik-toleransi-dalam-beragama-di-lingkungan-kampus/',
      highlights: ['Riset', 'Toleransi', 'Kampus']
    }
  ]

  return (
    <section id="projects" className="projects section slide-up">
      <div className="container">
        <div className="section-title">
          <h2>Projects</h2>
          <div className="divider"></div>
        </div>

        <p className="intro-text">
          Berikut adalah proyek-proyek pancasila yang telah saya kerjakan.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card card">
              <div className="project-content">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-highlights">
                  {project.highlights.map((highlight, idx) => (
                    <span key={idx} className="highlight-tag">{highlight}</span>
                  ))}
                </div>

                <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Lihat Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
