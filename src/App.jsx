import './App.css'

const shareUrl =
  'https://ai71.ask.dev.ai71.ai/share/c52bd723-bf35-446b-891a-3c245bec7970'

const links = [
  {
    title: 'Shared conversation',
    description: 'Accessible by all',
  },
  {
    title: 'Open shared chat',
    description: 'View the public Ask71 conversation',
  },
  {
    title: 'Launch Ask71 share',
    description: 'Opens in a new browser tab',
  },
]

function App() {
  return (
    <main className="page-shell">
      <section className="intro">
        <p className="eyebrow">Ask71 shared link test</p>
        <h1>Redirect buttons</h1>
        <p>
          Every button below opens the same shared conversation in a new tab.
        </p>
      </section>

      <nav className="link-menu" aria-label="Shared conversation links">
        {links.map((link, index) => (
          <a
            className={`share-link share-link-${index + 1}`}
            href={shareUrl}
            target="_blank"
            rel="noreferrer"
            role="menuitem"
            key={link.title}
          >
            <div className="share-link-header">
              <span>{link.title}</span>
              <span aria-hidden="true">↗</span>
            </div>
            <div className="share-link-description">{link.description}</div>
          </a>
        ))}
      </nav>
    </main>
  )
}

export default App
