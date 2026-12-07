import { useRef } from 'react'
import './Projects.css'

function Projects() {
  const carouselRef = useRef(null)

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 364
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }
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
    },
    {
      title: 'Artikel: Penyalahgunaan Generative AI & Integritas Akademik',
      description: 'Artikel analisis mengenai penyalahgunaan Generative AI dan fabrikasi data riset dalam perspektif hukum serta integritas akademik (studi kasus pemalsuan riset dan konferensi).',
      category: 'Article',
      link: 'https://kelompok1kewarganegaraancom.wordpress.com/2026/10/21/penyalahgunaan-generative-ai-dan-fabrikasi-data-riset-dalam-perspektif-hukum-dan-integritas-akademik-studi-kasus-pemalsuan-riset-dan-konferensi/',
      highlights: ['Kewarganegaraan', 'AI Ethics', 'Artikel']
    },
    {
      title: 'Video Proyek Kewarganegaraan (Bagian 1)',
      description: 'Dokumentasi video proyek mata kuliah Kewarganegaraan di lingkungan kampus mengenai hukum, etika digital, dan integritas akademik.',
      category: 'Video Production',
      link: 'https://youtu.be/Ry9PMLMk6u8?si=7Y0XzKALknjejpvJ',
      highlights: ['Kewarganegaraan', 'Kampus', 'Video']
    },
    {
      title: 'Video Proyek Kewarganegaraan (Bagian 2)',
      description: 'Video presentasi dan pembahasan lanjutan terkait studi kasus integritas akademik serta penyalahgunaan teknologi dalam riset.',
      category: 'Video Production',
      link: 'https://www.youtube.com/watch?v=TWWRyEmRd4E&source_ve_path=OTY3MTQ&embeds_referring_euri=https%3A%2F%2Fkelompok1kewarganegaraancom.wordpress.com%2F',
      highlights: ['Kewarganegaraan', 'Kampus', 'Video']
    },
    {
      title: 'Laporan Analisis Komprehensif: Mitigasi Penyalahgunaan Generative AI',
      description: 'Laporan analisis komprehensif mengenai mitigasi penyalahgunaan Generative AI dan fabrikasi data riset dalam perspektif hukum serta integritas akademik.',
      category: 'Article',
      link: 'https://kelompok1kewarganegaraancom.wordpress.com/2026/12/02/laporan-analisis-komprehensif-mitigasi-penyalahgunaan-generative-ai-dan-fabrikasi-data-riset-dalam-perspektif-hukum-dan-integritas-akademik/',
      highlights: ['Laporan', 'AI Ethics', 'Hukum']
    }
  ]

  return (
    <section id="projects" className="projects section slide-up">
      <div className="container">
        <div className="section-title">
          <h2>Projects Kampus</h2>
          <div className="divider"></div>
        </div>

        <p className="intro-text">
          Berikut adalah proyek-proyek kampus (Pancasila & Kewarganegaraan) yang telah saya kerjakan.
        </p>

        <div className="projects-carousel-wrapper">
          <button
            type="button"
            className="carousel-btn carousel-btn-left"
            onClick={() => scrollCarousel('left')}
            aria-label="Geser ke kiri"
          >
            ‹
          </button>

          <div className="projects-grid" ref={carouselRef}>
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

          <button
            type="button"
            className="carousel-btn carousel-btn-right"
            onClick={() => scrollCarousel('right')}
            aria-label="Geser ke kanan"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  )
}

export default Projects
