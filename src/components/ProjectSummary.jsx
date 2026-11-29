import { useState } from 'react'

const topics = [
  {
    title: 'Routing',
    description:
      'React Router Mengelola Enam Rute Utama Termasuk Detail Buku Dan Halaman 404.',
  },
  {
    title: 'State Management',
    description: 'LibraryContext Menyimpan Status Koleksi Melalui localStorage.',
  },
  {
    title: 'API',
    description: 'Open Library Menyediakan Data Pencarian, Detail Buku, Dan Sampul.',
  },
  {
    title: 'Custom Hooks',
    description:
      'useBookSearch, useBookDetail, Dan useLocalStorage Memisahkan Logika Fetch Serta Penyimpanan.',
  },
  {
    title: 'Struktur Folder',
    description:
      'pages, components, hooks, services, context, Dan data Memisahkan Tanggung Jawab Kode.',
  },
]

export default function ProjectSummary() {
  const [activeIndex, setActiveIndex] = useState(null)

  function toggle(index) {
    setActiveIndex((current) => (current === index ? null : index))
  }

  return (
    <section className="project-summary">
      <h2>Ringkasan Proyek</h2>

      <div className="summary-list">
        {topics.map((topic, index) => {
          const open = activeIndex === index
          const panelId = `summary-panel-${index}`

          return (
            <article className={`summary-item${open ? ' is-open' : ''}`} key={topic.title}>
              <button
                type="button"
                className="summary-question"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(index)}
              >
                <span>{topic.title}</span>
                <span className="summary-icon" aria-hidden="true">
                  {open ? '−' : '+'}
                </span>
              </button>

              <div id={panelId} className="summary-answer" hidden={!open}>
                <p>{topic.description}</p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
