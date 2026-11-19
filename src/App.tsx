import { useEffect, useState } from "react";

// ▼ Your links
const EMAIL = "jaskaransingh2004@gmail.com";
const LINKEDIN_URL = "https://linkedin.com/in/jaskaran-singh-a6b19b160";
const GITHUB_URL = "https://github.com/Jusrealm9576";
const RESUME_URL = "/Jaskaran-Singh-Resume.pdf";

// Simulated lab feed shown in the hero
const feed = [
  { t: "14:02:11", src: "zeek", msg: "conn 10.0.4.23 → 10.0.1.5:22 tcp established" },
  { t: "14:02:12", src: "wazuh", msg: "sshd: failed password for admin from 10.0.4.23" },
  { t: "14:02:12", src: "wazuh", msg: "sshd: failed password for root from 10.0.4.23" },
  { t: "14:02:13", src: "suricata", msg: "ET SCAN SSH brute force attempt 10.0.4.23" },
  { t: "14:02:14", src: "wazuh", msg: "sshd: failed password for admin from 10.0.4.23" },
  { t: "14:02:15", src: "zeek", msg: "dns query updates.internal → 10.0.1.9" },
];
const HIT = 3; // the line that becomes the detection

const featured = {
  title: "Detection & monitoring lab",
  summary:
    "A virtual SOC that pulls Wazuh, Suricata and Zeek into one place, so simulated brute-force and lateral-movement attacks show up as alerts I can investigate end to end.",
  did: [
    "Correlated SIEM alerts with packet captures to confirm or dismiss each one",
    "Wrote Suricata rules for command injection and SSH brute force",
    "Mapped every detection to a MITRE ATT&CK technique",
  ],
  stack: "Wazuh, Suricata, Zeek, MITRE ATT&CK",
  repo: `${GITHUB_URL}/soc-detection-lab`,
};

const projects = [
  {
    title: "Malware detection with machine learning",
    metric: "2.9M",
    metricLabel: "executables classified",
    summary:
      "A pipeline that sorts malicious from benign executables using engineered features. Logistic Regression beat the baseline F1-score by 7%.",
    stack: "Python, scikit-learn, pandas, Matplotlib",
    repo: `${GITHUB_URL}/malware-detection-ml`,
  },
  {
    title: "Enterprise security architecture",
    metric: "5",
    metricLabel: "network zones designed",
    summary:
      "A security-first network for Well.ca: public, DMZ, internal, management and user zones, with firewall rules, VPN and role-based access built on Zero Trust.",
    stack: "NIST, Zero Trust, RBAC, network design",
    repo: `${GITHUB_URL}/enterprise-security-architecture`,
  },
];

const experience = [
  {
    when: "2026 – now",
    role: "Cybersecurity & AI solutions volunteer",
    org: "Church management platform, remote",
    text: "Privacy-focused AI architecture and secure data migration, with local session-based processing aligned to GDPR, PIPEDA and OECD principles.",
  },
  {
    when: "2025 – 2026",
    role: "IT intern",
    org: "Orange Model Management, Toronto",
    text: "Ran Active Directory, IAM permissions, Microsoft 365, endpoints and patching. Automated backups in PowerShell and helped write the incident response and disaster recovery plans.",
  },
  {
    when: "2022 – 2026",
    role: "Honours B.I.T., Cybersecurity",
    org: "Seneca Polytechnic, North York",
    text: "Security operations, digital forensics, network defence, governance and risk.",
  },
];

const toolkit = [
  ["Security operations", "SIEM monitoring, threat detection, log analysis, incident response, vulnerability management, risk assessment"],
  ["Tools", "Splunk, Wazuh, Suricata, Zeek, Wireshark, Nessus, Nmap, Burp Suite"],
  ["Systems & networks", "TCP/IP, IDS/IPS, firewalls, Active Directory, Windows Server, Linux, Microsoft 365"],
  ["Code & frameworks", "Python, PowerShell, Bash, SQL, MITRE ATT&CK, NIST, ISO 27001, OWASP Top 10"],
];

// Set `status` to "Published" and `href` to the post once a write-up is live
const writing = [
  {
    title: "Windows post-exploitation threat hunting",
    text: "Tracing EternalBlue, LSASS access and Pass-the-Hash across Sysmon, Suricata and Wazuh.",
    status: "Published",
    href: "https://github.com/Jusrealm9576/WindowsThreatHunting/blob/main/blog.md",
  },
  { title: "Building a home SOC with Wazuh, Suricata and Zeek", text: "Wiring three open-source tools into one detection pipeline.", status: "Drafting", href: featured.repo },
  { title: "What a 7% F1 gain means for malware detection", text: "Feature engineering and model choice on 2.9M samples.", status: "Drafting", href: projects[0].repo },
  { title: "Designing a five-zone network with Zero Trust", text: "Zones, firewall rules and access control for an e-commerce business.", status: "Drafting", href: projects[1].repo },
];

function AlertFeed() {
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [shown, setShown] = useState(reduce ? feed.length : 0);
  const [detected, setDetected] = useState(reduce);

  useEffect(() => {
    if (reduce) return;
    const timers = feed.map((_, i) => setTimeout(() => setShown(i + 1), 350 + i * 260));
    timers.push(setTimeout(() => setDetected(true), 350 + feed.length * 260 + 400));
    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  return (
    <div className={`feed ${detected ? "is-detected" : ""}`} aria-label="Simulated alert feed from my detection lab">
      <div className="feed-bar">
        <span className="dots" aria-hidden="true" />
        <span>Lab feed, simulated</span>
        <span className="live">{detected ? "1 detection" : "Monitoring"}</span>
      </div>
      <ol className="feed-lines">
        {feed.map((l, i) => (
          <li key={i} className={`${i < shown ? "in" : ""} ${i === HIT && detected ? "hit" : ""}`}>
            <time>{l.t}</time>
            <b>{l.src}</b>
            <span>{l.msg}</span>
          </li>
        ))}
      </ol>
      <div className="verdict" aria-live="polite">
        <div>
          <p className="verdict-title">SSH brute force from 10.0.4.23</p>
          <p>41 failed logins in 60 seconds across admin and root. Source isolated, rule tuned.</p>
        </div>
        <dl>
          <div>
            <dt>Technique</dt>
            <dd>T1110</dd>
          </div>
          <div>
            <dt>Severity</dt>
            <dd>High</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied("Copied");
    } catch {
      setCopied("Couldn't copy, select it instead");
    }
    setTimeout(() => setCopied(""), 2400);
  };

  const nav = [
    ["Work", "#work"],
    ["Experience", "#experience"],
    ["Writing", "#writing"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="site">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="nav">
        <a href="#top" className="brand">
          Jaskaran Singh
        </a>
        <nav className={menu ? "open" : ""}>
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn btn-dark nav-cta" href={RESUME_URL} download>
          Résumé
        </a>
        <button className="burger" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu">
          <span />
          <span />
        </button>
      </header>

      <main id="main">
        <section id="top" className="hero wrap">
          <p className="hello">
            <span className="status" aria-hidden="true" />
            Security analyst in Toronto, open to SOC roles
          </p>
          <h1>I turn noisy logs into clear decisions.</h1>
          <div className="hero-row">
            <p className="hero-lede">
              I’m Jaskaran, a CompTIA Security+ certified analyst with an Honours degree in
              cybersecurity. I build detection labs, investigate alerts and harden the systems
              behind them.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#work">
                See my work
              </a>
              <a className="btn btn-glass" href={RESUME_URL} download>
                Download résumé
              </a>
            </div>
          </div>
          <AlertFeed />
        </section>

        <section id="work" className="wrap block">
          <div className="block-head">
            <h2>Selected work</h2>
            <p>Labs and design projects where I detected, investigated or reduced real risk.</p>
          </div>

          <article className="featured glass">
            <div className="featured-copy">
              <p className="tag">Detection engineering</p>
              <h3>{featured.title}</h3>
              <p className="summary">{featured.summary}</p>
              <ul className="did">
                {featured.did.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className="stack">{featured.stack}</p>
              <div className="links">
                <a href={featured.repo} target="_blank" rel="noopener noreferrer">
                  View on GitHub
                </a>
                <a href="#writing">Read the write-up</a>
              </div>
            </div>
            <figure className="code">
              <figcaption>Sample Suricata rule from the lab</figcaption>
              <pre>
                <code>
                  <span className="k">alert</span> tcp $EXTERNAL_NET any {"->"} $HOME_NET 22 ({"\n"}
                  {"  "}msg:<span className="s">"LAB SSH brute force"</span>;{"\n"}
                  {"  "}flow:to_server,established;{"\n"}
                  {"  "}content:<span className="s">"SSH-"</span>; depth:4;{"\n"}
                  {"  "}detection_filter:track by_src,{"\n"}
                  {"    "}count <span className="n">10</span>, seconds <span className="n">60</span>;{"\n"}
                  {"  "}metadata:mitre_technique_id <span className="s">T1110</span>;{"\n"}
                  {"  "}sid:<span className="n">1000101</span>; rev:<span className="n">3</span>;){"\n"}
                </code>
              </pre>
              <p className="code-note">
                Fires when one source opens 10 or more SSH sessions in 60 seconds.
              </p>
            </figure>
          </article>

          <div className="pair">
            {projects.map((p) => (
              <article className="project glass" key={p.title}>
                <p className="metric">
                  {p.metric}
                  <span>{p.metricLabel}</span>
                </p>
                <h3>{p.title}</h3>
                <p className="summary">{p.summary}</p>
                <p className="stack">{p.stack}</p>
                <div className="links">
                  <a href={p.repo} target="_blank" rel="noopener noreferrer">
                    View on GitHub
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="wrap block split">
          <div className="about">
            <h2>Curious about how systems break, so I can help them hold.</h2>
            <p>
              My work sits where monitoring, infrastructure and automation meet: correlating alerts,
              tightening identity and access, and scripting the boring parts away. Four years in
              retail operations taught me to stay calm and methodical when things go wrong.
            </p>
            <ul className="creds">
              <li>CompTIA Security+</li>
              <li>Honours B.I.T., Cybersecurity</li>
            </ul>
          </div>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role}>
                <p className="when">{e.when}</p>
                <div>
                  <h3>{e.role}</h3>
                  <p className="org">{e.org}</p>
                  <p>{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap block">
          <div className="block-head">
            <h2>Toolkit</h2>
            <p>What I use day to day, grouped by the job it does.</p>
          </div>
          <dl className="toolkit glass">
            {toolkit.map(([area, tools]) => (
              <div key={area}>
                <dt>{area}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="writing" className="wrap block">
          <div className="block-head">
            <h2>Writing</h2>
            <p>Investigation write-ups and build notes from my labs.</p>
          </div>
          <ul className="posts">
            {writing.map((w) => (
              <li key={w.title}>
                <a href={w.href} target="_blank" rel="noopener noreferrer">
                  <span className="post-title">{w.title}</span>
                  <span className="post-text">{w.text}</span>
                  <span className={`post-status ${w.status === "Published" ? "live" : ""}`}>{w.status}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="wrap contact">
          <div className="contact-panel">
            <h2>Hiring for a SOC or security analyst role? Let’s talk.</h2>
            <a className="big-email" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <div className="contact-actions">
              <button className="btn btn-light" onClick={copyEmail}>
                {copied || "Copy email"}
              </button>
              <a className="btn btn-ghost" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a className="btn btn-ghost" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a className="btn btn-ghost" href={RESUME_URL} download>
                Résumé
              </a>
            </div>
          </div>
          <footer>
            <span>© 2026 Jaskaran Singh</span>
            <span>Toronto, Canada</span>
            <a href="#top">Back to top</a>
          </footer>
        </section>
      </main>
    </div>
  );
}
