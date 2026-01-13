import { Canvas } from '@react-three/fiber'
import { ScrollControls, Scroll } from '@react-three/drei'
import { Suspense } from 'react'
import Scene from './components/Scene'
import './index.css'

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#FAFAFA' }}>
      <Canvas shadows camera={{ position: [0, 0, 5], fov: 35 }}>
        {/* Transparent background for cleaner blend */}

        <Suspense fallback={null}>
          <ScrollControls pages={4} damping={0.25}>
            <Scene />

            <Scroll html>
              <div className="scroll-container" style={{
                width: '100vw',
                position: 'relative'
              }}>
                {/* Hero Section */}
                <section className="section hero-section" style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  textAlign: 'center'
                }}>
                  <div className="hero-badge">
                    ✦ CREATIVE AGENCY ✦
                  </div>
                  <h1 className="hero-title" style={{ fontSize: 'clamp(4rem, 18vw, 16rem)' }}>
                    DESIGN<br />STUDIO
                  </h1>
                  <p className="hero-subtitle">
                    We craft digital experiences that push boundaries.
                  </p>
                  <div className="scroll-indicator">
                    <span>Scroll</span>
                    <div className="scroll-line" />
                  </div>
                </section>

                {/* Sichtbarkeit Section */}
                <section className="section" style={{
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  paddingLeft: '10vw'
                }}>
                  <div className="content-block">
                    <div className="section-number">01 — VISIBILITY</div>
                    <h2 className="section-title">SICHT<br />BARKEIT</h2>
                    <p className="section-text">
                      Dominate search results. Own your digital presence.
                      Websites, Google Business, SEO strategies that work.
                    </p>
                    <div className="tag-container">
                      {['Websites', 'SEO', 'Google Business'].map((tag, i) => (
                        <span key={i} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Visuals Section - Adjusted padding/alignment */}
                <section className="section" style={{
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  paddingRight: '12vw' /* Increased padding to bring it in from right */
                }}>
                  <div className="content-block right-align">
                    <div className="section-number">02 — CONTENT</div>
                    <h2 className="section-title">VISUALS</h2>
                    <p className="section-text">
                      Stunning drone cinematography. Immersive 360° virtual tours.
                      Show the world your best angle.
                    </p>
                    <div className="tag-container right-align">
                      {['Drone Footage', '360° Tours', 'Photography'].map((tag, i) => (
                        <span key={i} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Effizienz Section */}
                <section className="section" style={{
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div className="content-block center-align">
                    <div className="section-number">03 — AUTOMATION</div>
                    <h2 className="section-title">EFFIZIENZ</h2>
                    <p className="section-text" style={{ maxWidth: '600px' }}>
                      Custom software solutions. Intelligent automation.
                      Streamline your workflow and scale your business.
                    </p>
                    <div className="tag-container center-align">
                      {['Custom Software', 'Automation', 'AI Integration'].map((tag, i) => (
                        <span key={i} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            </Scroll>
          </ScrollControls>
        </Suspense>
      </Canvas>
    </div>
  )
}

export default App
