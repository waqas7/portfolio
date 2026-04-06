import React from "react";

export default function Portfolio() {
  const section = { maxWidth: "1100px", margin: "0 auto", padding: "48px 20px" };
  const card = { background: "#1f2937", padding: "20px", borderRadius: "12px", marginBottom: "16px" };
  const btn = { background: "#ffffff", color: "#111827", padding: "10px 16px", borderRadius: "8px", textDecoration: "none", display: "inline-block", marginRight: "10px" };

  return (
    <div style={{ background: "#0b1220", color: "#e5e7eb", fontFamily: "Arial, sans-serif", lineHeight: 1.6 }}>
      {/* Header */}
      <header style={{ ...section, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0 }}>Muhammad Waqas Khan</h1>
        <div>
          <a href="#" style={{ marginRight: 12, color: "#9ca3af" }}>GitHub</a>
          <a href="#" style={{ marginRight: 12, color: "#9ca3af" }}>LinkedIn</a>
          <a href="mailto:waqaskhan_7@hotmail.com" style={{ color: "#9ca3af" }}>Email</a>
        </div>
      </header>

      {/* Hero */}
      <section style={section}>
        <h2 style={{ fontSize: 40, marginBottom: 8 }}>Senior Android Engineer</h2>
        <p style={{ color: "#9ca3af", maxWidth: 700 }}>
          I build scalable, secure Android applications using Kotlin/Java, MVVM, and modern APIs. I’ve shipped apps with millions of downloads and improved performance, stability, and user experience.
        </p>
        <div style={{ marginTop: 16 }}>
          <a href="#projects" style={btn}>View Projects</a>
          <a href="/cv.pdf" style={{ ...btn, background: "transparent", color: "#e5e7eb", border: "1px solid #374151" }}>Download CV</a>
        </div>
      </section>

      {/* Impact Metrics */}
      <section style={section}>
        <h3>Impact</h3>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 12 }}>
          {["📱 Millions of downloads","⚡ Up to 30% performance improvement","🔐 Security & reverse engineering expertise","🌐 Full‑stack (Laravel) experience"].map((m,i)=> (
            <div key={i} style={{ ...card, minWidth: 220 }}>{m}</div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section style={section}>
        <h3>Tech Stack</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
          {["Kotlin","Java","Android SDK","MVVM","Coroutines","Room","WorkManager","Firebase","REST APIs","SQLite","Git","Laravel"].map(s => (
            <span key={s} style={{ background: "#111827", border: "1px solid #374151", padding: "8px 12px", borderRadius: 999 }}>{s}</span>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section style={section}>
        <h3>Experience</h3>
        <div style={{ marginTop: 12 }}>
          <div style={card}>
            <h4 style={{ margin: "0 0 4px 0" }}>Software Engineer – Android</h4>
            <p style={{ color: "#9ca3af", margin: 0 }}>Generic Apps • 2021–2023</p>
            <ul>
              <li>Built and shipped Android apps at scale; integrated REST APIs.</li>
              <li>Adopted MVVM/Clean Architecture to improve maintainability.</li>
              <li>Reduced crashes and improved performance across devices.</li>
            </ul>
          </div>

          <div style={card}>
            <h4 style={{ margin: "0 0 4px 0" }}>Research Engineer</h4>
            <p style={{ color: "#9ca3af", margin: 0 }}>Ministry of Defense • 2018–2021</p>
            <ul>
              <li>Analyzed Android apps for vulnerabilities; performed reverse engineering.</li>
              <li>Implemented protections for user data and secure coding practices.</li>
            </ul>
          </div>

          <div style={card}>
            <h4 style={{ margin: "0 0 4px 0" }}>Android Developer</h4>
            <p style={{ color: "#9ca3af", margin: 0 }}>Axact • 2017–2018</p>
            <ul>
              <li>Delivered production Android features in Agile teams.</li>
              <li>Collaborated with design/QA for high‑quality releases.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" style={section}>
        <h3>Selected Projects</h3>
        <p style={{ color: "#9ca3af" }}>Replace links below with your real Play Store/GitHub URLs.</p>
        <div style={{ marginTop: 12 }}>
          <div style={card}>
            <h4>E‑Commerce Android App</h4>
            <p>Secure payments, real‑time updates, scalable API integration.</p>
            <p style={{ color: "#9ca3af" }}>Impact: 500K+ downloads • 30% faster load time</p>
            <a href="#" style={btn}>Play Store</a>
            <a href="#" style={{ ...btn, background: "transparent", color: "#e5e7eb", border: "1px solid #374151" }}>Code</a>
          </div>

          <div style={card}>
            <h4>Secure Messaging App</h4>
            <p>End‑to‑end security, authentication, privacy‑first design.</p>
            <p style={{ color: "#9ca3af" }}>Impact: Improved security posture • Active users</p>
            <a href="#" style={btn}>Play Store</a>
            <a href="#" style={{ ...btn, background: "transparent", color: "#e5e7eb", border: "1px solid #374151" }}>Code</a>
          </div>

          <div style={card}>
            <h4>Ride Booking App</h4>
            <p>Google Maps tracking, Firebase backend, real‑time updates.</p>
            <p style={{ color: "#9ca3af" }}>Impact: High ratings • Reliable tracking</p>
            <a href="#" style={btn}>Play Store</a>
            <a href="#" style={{ ...btn, background: "transparent", color: "#e5e7eb", border: "1px solid #374151" }}>Code</a>
          </div>

          <div style={card}>
            <h4>Web Portal (Laravel)</h4>
            <p>Admin dashboard, analytics, user management.</p>
            <p style={{ color: "#9ca3af" }}>Impact: Streamlined operations • Data insights</p>
            <a href="#" style={btn}>Live Demo</a>
            <a href="#" style={{ ...btn, background: "transparent", color: "#e5e7eb", border: "1px solid #374151" }}>Code</a>
          </div>
        </div>
      </section>

      {/* About */}
      <section style={section}>
        <h3>About</h3>
        <p style={{ color: "#9ca3af", maxWidth: 800 }}>
          Based in the UK. I focus on building reliable mobile systems, clean architecture, and measurable impact. I enjoy improving performance, reducing crashes, and delivering user‑centric features.
        </p>
      </section>

      {/* Contact CTA */}
      <section style={{ ...section, textAlign: "center" }}>
        <h3>Let’s Work Together</h3>
        <p style={{ color: "#9ca3af" }}>Birmingham, UK • waqaskhan_7@hotmail.com • +44 7435690264</p>
        <a href="mailto:waqaskhan_7@hotmail.com" style={btn}>Email Me</a>
      </section>

      {/* Footer */}
      <footer style={{ ...section, borderTop: "1px solid #1f2937", color: "#9ca3af", textAlign: "center" }}>
        © {new Date().getFullYear()} Muhammad Waqas Khan
      </footer>
    </div>
  );
}
