import Link from "next/link";

const modules = [
  {
    title: "Resonance Array",
    description:
      "Layer ethereal synthscapes, cathedral-length reverbs, and granular echoes that blur the line between sound design and composition."
  },
  {
    title: "Luminous Sequencer",
    description:
      "Orchestrate evolving pulses, delay-scattered percussion, and light-swollen pads in a timing grid built for cinematic flow."
  },
  {
    title: "Spartan Voicing",
    description:
      "Generate atmospheric chanting, processed vocal swells, and harmonic halos tuned to major modal blends."
  },
  {
    title: "Slipspace Mixer",
    description:
      "Route instruments through temporal gateways, automate dimensional sweeps, and capture live takes in zero-latency shimmer."
  }
];

export default function Page() {
  return (
    <main>
      <section className="halo-card">
        <div className="halo-scanline" />
        <div className="halo-orbit" />

        <header className="halo-header">
          <p className="halo-subtitle">Cortana Protocol 117</p>
          <h1 className="halo-title">Halo Resonance</h1>
          <p className="halo-subtitle">Immersive audio suite crafted for luminous sci-fi storytelling.</p>
        </header>

        <div className="halo-grid">
          {modules.map((module) => (
            <article key={module.title} className="halo-panel">
              <h3>{module.title}</h3>
              <p>{module.description}</p>
            </article>
          ))}
        </div>

        <div className="cta-row">
          <Link className="halo-button" href="https://music.youtube.com/watch?v=QkewAZskGGE" target="_blank">
            Listen To The Halo Suite
          </Link>
          <Link className="halo-button" href="mailto:resonance@pillarbastion.com">
            Request Access
          </Link>
        </div>

        <footer className="halo-footer">
          <span className="signal-indicator">
            <span className="signal-dot" />
            status: synchronized
          </span>
          <span>orbital drift &lt; 0.02 arcsec</span>
          <span>mjr protocol v7.3</span>
        </footer>
      </section>
    </main>
  );
}
