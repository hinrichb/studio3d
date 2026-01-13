
import { Scroll } from '@react-three/drei'

export default function Overlay() {
    return (
        <Scroll html style={{ width: '100vw', height: '100vh', zIndex: 100 }}>
            {/* Force text color to dark to be sure */}
            <div style={{ color: '#111', width: '100%', height: '100%' }}>
                <section style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '10vw' }}>
                    <h1 style={{ fontSize: '15vw', lineHeight: '0.8em', margin: 0, fontWeight: 900, letterSpacing: '-0.05em' }}>
                        DESIGN<br />STUDIO
                    </h1>
                    <p style={{ fontSize: '1.5rem', marginTop: '2rem', maxWidth: '400px' }}>
                        Future-ready digital experiences.
                    </p>
                </section>

                <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: '10vw' }}>
                    <div style={{ textAlign: 'right' }}>
                        <h2 style={{ fontSize: '10vw', margin: 0 }}>SICHTBARKEIT</h2>
                        <p style={{ fontSize: '1.5rem', maxWidth: '400px', marginLeft: 'auto' }}>
                            Dominate search results. Be seen everywhere.
                            Websites, Google Business, SEO.
                        </p>
                    </div>
                </section>

                <section style={{ height: '100vh', display: 'flex', alignItems: 'center', paddingLeft: '10vw' }}>
                    <div>
                        <h2 style={{ fontSize: '10vw', margin: 0 }}>VISUALS</h2>
                        <p style={{ fontSize: '1.5rem', maxWidth: '400px' }}>
                            Captivating drone shots. Interactive 360 tours.
                            Show the world your best angle.
                        </p>
                    </div>
                </section>

                <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ textAlign: 'center' }}>
                        <h2 style={{ fontSize: '15vw', margin: 0 }}>EFFIZIENZ</h2>
                        <p style={{ fontSize: '1.5rem', maxWidth: '600px', margin: '0 auto' }}>
                            Custom software. Automation.
                            Streamline your workflow.
                        </p>
                    </div>
                </section>
            </div>
        </Scroll>
    )
}
