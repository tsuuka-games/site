import './App.css'
import Button from './components/Button'
import Logo from './assets/icon.svg'

function App() {
  return (
    <div className="app">
      <header className="site-header">
        <div className="header-actions">
          <Button variant="ghost">Button A</Button>
          <Button variant="ghost">Button B</Button>
        </div>
        <div className="brand">
          <img className="app-logo" src={Logo} alt="Tsuuka logo" />
          <p className="display-text app-brand-name">Tsuuka</p>
        </div>
        <div className="header-actions">
          <Button variant="ghost">Button C</Button>
          <Button>Button D</Button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Subtitle here</p>
            <h1 className="hero-title">
              This is a headline that should draw the user's attention and make them want to learn more about the product.
            </h1>
            <p className="hero-subtitle">
              A brief description that expands on the headline and gives users a reason to be excited about the product.
            </p>
            <div className="hero-actions">
              <Button size="lg">Main CTA</Button>
              <Button size="lg" variant="secondary">
                Secondary CTA
              </Button>
            </div>
            <div className="hero-stats">
              <div>
                <span className="stat-value">12+</span>
                <span className="stat-label">Stats</span>
              </div>
              <div>
                <span className="stat-value">4.9</span>
                <span className="stat-label">User Rating</span>
              </div>
              <div>
                <span className="stat-value">24/7</span>
                <span className="stat-label">Live Action</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card">
              <p className="hero-card-title">A Standout Feature</p>
              <p className="hero-card-body">
                A concise description of a key feature that highlights its value and encourages users to explore further. Use rule of three to keep it scannable and engaging.
              </p>
              <div className="hero-card-actions">
                <Button variant="secondary">Main Action</Button>
                <Button variant="ghost">Secondary Action</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="palette">
          <div className="palette-header">
            <h2>Brand Colours</h2>
            <p>
              The brand leans on electric teal, sunlit gold, and bold
              magenta for contrast.
            </p>
          </div>
          <div className="palette-grid">
            <div className="swatch swatch-primary">
              <span>Primary 1</span>
              <strong>#73D2DE</strong>
            </div>
            <div className="swatch swatch-secondary">
              <span>Primary 2</span>
              <strong>#218380</strong>
            </div>
            <div className="swatch swatch-accent">
              <span>Accent</span>
              <strong>#FFBC42</strong>
            </div>
            <div className="swatch swatch-border">
              <span>Border</span>
              <strong>#D81159</strong>
            </div>
            <div className="swatch swatch-bg">
              <span>Background</span>
              <strong>#465352</strong>
            </div>
          </div>
        </section>

        <section className="features">
          <h2>Built for users who love speed</h2>
          <div className="feature-grid">
            <article>
              <h3>Live Something</h3>
              <p>Something live and interactive to keep users engaged and coming back for more.</p>
            </article>
            <article>
              <h3>Collaboration</h3>
              <p>Allowing users to connect with friends in real-time can enhance engagement and foster a sense of community.</p>
            </article>
            <article>
              <h3>Content Creation</h3>
              <p>Allow users to create and share their own content, growing the product without need for additional resources.</p>
            </article>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
