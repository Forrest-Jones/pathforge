/* Pathforge data: stages, resources, certs, projects, presets.
   Costs are approximate USD list prices; always confirm on the vendor page before paying.
   Everything here points at free/legal learning platforms or sanctioned ranges. */
window.PATHFORGE = {
  version: 1,
  credits: [
    { name: "CyberWithHarsh", url: "https://www.facebook.com/CyberWithHarsh.Official/", note: "Inspiration: the \"10-stage cybersecurity roadmap, zero to job-ready\" reel." },
    { name: "SnailSploit / claude-red", url: "https://github.com/SnailSploit/Claude-Red", note: "MIT-licensed offensive-security skills library. Linked as a STUDY resource only; nothing from it is reproduced here." }
  ],
  stages: [
    {
      id: "foundations", n: 1, name: "Foundations", icon: "🧱",
      tagline: "Linux, networking, Python/Go and scripting: the ground every other stage stands on.",
      outcome: "Comfortable in a Linux shell, can read a packet capture, and can script small security tools in Python or Go.",
      resources: [
        { name: "OverTheWire: Bandit", url: "https://overthewire.org/wargames/bandit/", note: "Linux command-line wargame, free, runs on their servers by design." },
        { name: "Linux Journey", url: "https://linuxjourney.com/", note: "Free, gentle Linux fundamentals." },
        { name: "Professor Messer Network+ course", url: "https://www.professormesser.com/network-plus/n10-009/n10-009-video/n10-009-training-course/", note: "Free video course for networking fundamentals." },
        { name: "Wireshark documentation", url: "https://www.wireshark.org/docs/", note: "Learn packet analysis on your own traffic." },
        { name: "Nmap Network Scanning (book)", url: "https://nmap.org/book/", note: "Free online book. Scan only hosts you own or are authorized to test." },
        { name: "A Tour of Go", url: "https://go.dev/tour/", note: "Official interactive Go intro." },
        { name: "Python tutorial", url: "https://docs.python.org/3/tutorial/", note: "Official docs." }
      ],
      certs: [
        { name: "ISC2 Certified in Cybersecurity (CC)", cost: "Free exam and self-paced training (ISC2 1MCC program, limited seats)", url: "https://www.isc2.org/landing/1mcc" },
        { name: "CompTIA Security+", cost: "~$425 exam voucher; HR filters and DoD 8140 often ask for it", url: "https://www.comptia.org/certifications/security" }
      ],
      project: "Write a small Go or Python CLI that parses auth logs from your own VM and flags brute-force patterns, with unit tests and a README. Ship it with CI.",
      projectEvidence: "A public repo with tests and CI shows hiring managers you can build, not only click."
    },
    {
      id: "netlinux", n: 2, name: "Systems & Network Security", icon: "🌐",
      tagline: "How operating systems and networks fail: permissions, services, protocols, hardening.",
      outcome: "Can harden a Linux host, explain common protocol weaknesses, and enumerate your own lab network methodically.",
      resources: [
        { name: "pwn.college", url: "https://pwn.college/", note: "Free ASU dojo with belts; its own infrastructure is the sanctioned target." },
        { name: "OverTheWire wargames", url: "https://overthewire.org/wargames/", note: "Bandit, Leviathan, Natas and more." },
        { name: "TryHackMe (free rooms)", url: "https://tryhackme.com/", note: "Guided browser labs; many rooms are free." },
        { name: "Hack The Box (free tier)", url: "https://www.hackthebox.com/", note: "Free tier machines and Starting Point." },
        { name: "CIS Benchmarks", url: "https://www.cisecurity.org/benchmark/kubernetes", note: "Free hardening baselines (Kubernetes shown; others on the site)." },
        { name: "CISA", url: "https://www.cisa.gov/", note: "Free advisories and guidance." }
      ],
      certs: [
        { name: "CompTIA Network+ / Security+", cost: "~$370 to ~$425 per exam", url: "https://www.comptia.org/certifications/security" }
      ],
      project: "Stand up an isolated home lab (VMs, no bridge to your real network). Harden one Linux server to a CIS baseline, write before/after evidence, and publish the checklist.",
      projectEvidence: "Hardening write-ups prove defensive judgment, not only attack curiosity."
    },
    {
      id: "web", n: 3, name: "Web & Application Security", icon: "🕸️",
      tagline: "OWASP Top 10, auth, APIs and injection classes, practiced on purpose-built vulnerable apps.",
      outcome: "Can find, explain and fix the common web vulnerability classes and write a clear finding.",
      resources: [
        { name: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", note: "Free, best-in-class labs with a built-in sanctioned target." },
        { name: "OWASP Web Security Testing Guide", url: "https://owasp.org/www-project-web-security-testing-guide/", note: "The methodology reference." },
        { name: "OWASP Juice Shop", url: "https://owasp.org/www-project-juice-shop/", note: "Intentionally vulnerable app you run locally." },
        { name: "Hacker101", url: "https://www.hacker101.com/", note: "Free HackerOne course and CTF." },
        { name: "picoCTF", url: "https://picoctf.org/", note: "Free beginner-friendly CTF platform." }
      ],
      certs: [
        { name: "Burp Suite Certified Practitioner (BSCP)", cost: "~$99 exam; study material free via Web Security Academy", url: "https://portswigger.net/web-security/certification" },
        { name: "CompTIA PenTest+", cost: "~$425 exam voucher", url: "https://www.comptia.org/certifications/pentest" }
      ],
      project: "Complete 30 PortSwigger labs, then write three professional-style findings (title, severity, reproduction in the lab, root cause, fix) for Juice Shop issues you run locally.",
      projectEvidence: "Well-written findings are the artifact that separates hires from applicants."
    },
    {
      id: "offsec", n: 4, name: "Offensive Practice (Authorized Labs Only)", icon: "🎯",
      tagline: "Methodical penetration-testing practice on ranges built to be attacked: CTFs, HTB, vuln VMs.",
      outcome: "Can run a scoped test on a lab target end to end and deliver a report with remediation advice.",
      banner: "Authorized lab / CTF platforms only. Never test third parties or anything you do not own or have written permission to test.",
      resources: [
        { name: "Hack The Box Academy", url: "https://academy.hackthebox.com/", note: "Structured modules; some free." },
        { name: "TryHackMe learning paths", url: "https://tryhackme.com/", note: "Free introductory rooms." },
        { name: "CTFtime", url: "https://ctftime.org/", note: "Calendar of sanctioned CTF competitions." },
        { name: "Root-Me", url: "https://www.root-me.org/", note: "Free challenge platform." },
        { name: "VulnHub", url: "https://www.vulnhub.com/", note: "Download vulnerable VMs and run them in your isolated lab." },
        { name: "Huntress CTF", url: "https://huntress.ctf.games/", note: "Free CTF platform." },
        { name: "MITRE ATT&CK", url: "https://attack.mitre.org/", note: "Shared vocabulary for adversary behavior." },
        { name: "SnailSploit / claude-red (study resource)", url: "https://github.com/SnailSploit/Claude-Red", note: "Open-source methodology library for AI-assisted study. Use ONLY on authorized labs and CTF platforms, never third parties. Pathforge does not reproduce its content.", flag: "study-only" }
      ],
      certs: [
        { name: "HTB Certified Penetration Testing Specialist (CPTS)", cost: "~$210 exam voucher plus Academy subscription for modules; verify current pricing", url: "https://academy.hackthebox.com/" },
        { name: "OffSec OSCP (PEN-200)", cost: "Roughly $1,600 to $2,700 depending on bundle; verify on vendor page", url: "https://www.offsec.com/courses/pen-200/" },
        { name: "GIAC GPEN", cost: "Several thousand USD with SANS course; exam-only attempt is lower", url: "https://www.giac.org/certifications/penetration-tester-gpen/" }
      ],
      project: "Do 10 retired HTB or THM machines in your isolated lab. Write a full pentest-style report for one (executive summary, scope, findings, risk, fixes) and publish a sanitized version.",
      projectEvidence: "One polished report outweighs fifty unexplained flags."
    },
    {
      id: "blue", n: 5, name: "Blue Team, SIEM & Threat Hunting", icon: "🛡️",
      tagline: "Detect, triage and hunt: logs, SIEM queries, detection rules and incident response.",
      outcome: "Can build detections, triage alerts and hunt using ATT&CK-mapped hypotheses.",
      resources: [
        { name: "Blue Team Labs Online", url: "https://blueteamlabs.online/", note: "Free tier of defensive challenges." },
        { name: "LetsDefend", url: "https://letsdefend.io/", note: "SOC analyst simulation (free tier available)." },
        { name: "CyberDefenders", url: "https://cyberdefenders.org/", note: "Blue-team CTFs and forensics labs." },
        { name: "Splunk free training", url: "https://www.splunk.com/en_us/training/free-courses/overview.html", note: "Free Splunk fundamentals courses." },
        { name: "Elastic free training", url: "https://www.elastic.co/training/free", note: "Free Elastic Stack and security training." },
        { name: "Sigma rules", url: "https://github.com/SigmaHQ/sigma", note: "Vendor-neutral detection rule format." },
        { name: "Security Onion", url: "https://securityonionsolutions.com/", note: "Free open-source SOC platform you can run in your lab." },
        { name: "Wazuh", url: "https://wazuh.com/", note: "Open-source XDR/SIEM for your lab." }
      ],
      certs: [
        { name: "Microsoft SC-200 (Security Operations Analyst)", cost: "~$165 exam; free learning paths on Microsoft Learn", url: "https://learn.microsoft.com/en-us/credentials/certifications/security-operations-analyst/" },
        { name: "Blue Team Level 1 (BTL1)", cost: "Roughly GBP 400; verify on vendor page", url: "https://www.securityblue.team/" }
      ],
      project: "Deploy Security Onion or Wazuh in your lab, replay attack traffic from your own lab VMs, write five Sigma detections mapped to ATT&CK, and document false-positive tuning.",
      projectEvidence: "Detection engineering is the most in-demand blue-team skill and rare in portfolios."
    },
    {
      id: "cloud", n: 6, name: "Cloud & Kubernetes Security", icon: "☁️",
      tagline: "IAM, misconfiguration, container and cluster security on AWS, GCP and Kubernetes.",
      outcome: "Can threat-model a cloud workload, harden a cluster and detect runtime abuse.",
      resources: [
        { name: "Kubernetes security docs", url: "https://kubernetes.io/docs/concepts/security/", note: "Official security concepts." },
        { name: "Kubernetes Goat", url: "https://github.com/madhuakula/kubernetes-goat", note: "Intentionally vulnerable cluster you deploy in your own lab." },
        { name: "CloudGoat (Rhino Security Labs)", url: "https://github.com/RhinoSecurityLabs/cloudgoat", note: "Deploy into your own AWS account; mind free-tier cost and tear down after." },
        { name: "OWASP WrongSecrets", url: "https://github.com/OWASP/wrongsecrets", note: "Secrets-management lab." },
        { name: "Trivy", url: "https://github.com/aquasecurity/trivy", note: "Free scanner for images, IaC and clusters." },
        { name: "Falco", url: "https://falco.org/", note: "Free runtime threat detection for containers." },
        { name: "Google Cloud Skills Boost", url: "https://www.cloudskillsboost.google/", note: "Free tier of labs and quests." },
        { name: "AWS Training", url: "https://www.aws.training/", note: "Free digital courses." }
      ],
      certs: [
        { name: "Certified Kubernetes Security Specialist (CKS)", cost: "~$445 exam (includes one retake); requires CKA", url: "https://training.linuxfoundation.org/certification/certified-kubernetes-security-specialist/" },
        { name: "AWS Certified Security - Specialty", cost: "~$300 exam", url: "https://aws.amazon.com/certification/certified-security-specialty/" },
        { name: "Google Professional Cloud Security Engineer", cost: "~$200 exam", url: "https://cloud.google.com/learn/certification/cloud-security-engineer" }
      ],
      project: "Harden a small Kubernetes cluster against the CIS benchmark, add Trivy in CI and a Falco rule, and publish a before/after report with the exact controls.",
      projectEvidence: "Pairs directly with existing Kubernetes, AWS and GCP experience."
    },
    {
      id: "ai", n: 7, name: "AI / LLM Security & Red Teaming", icon: "🤖",
      tagline: "OWASP LLM Top 10, MITRE ATLAS, prompt-injection defense and model red-teaming on sanctioned ranges.",
      outcome: "Can threat-model an LLM app or agent, run an automated red-team harness, and design guardrails.",
      banner: "Red-team only models and apps you own, or sanctioned ranges such as Gandalf and Crucible. Never attack third-party AI services.",
      resources: [
        { name: "Lakera Gandalf", url: "https://gandalf.lakera.ai/", note: "Sanctioned prompt-injection game." },
        { name: "Dreadnode Crucible", url: "https://crucible.dreadnode.io/", note: "Sanctioned AI red-team challenge platform." },
        { name: "OWASP Top 10 for LLM Applications", url: "https://genai.owasp.org/llm-top-10/", note: "The standard risk list." },
        { name: "MITRE ATLAS", url: "https://atlas.mitre.org/", note: "Adversary tactics for AI systems." },
        { name: "NIST AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework", note: "Governance vocabulary hiring managers expect." },
        { name: "Microsoft AI Red Team guidance", url: "https://learn.microsoft.com/en-us/security/ai-red-team/", note: "Practical red-team methodology." },
        { name: "PyRIT", url: "https://github.com/Azure/PyRIT", note: "Open-source red-team framework; run against your own models." },
        { name: "garak", url: "https://github.com/NVIDIA/garak", note: "Open-source LLM vulnerability scanner for your own deployments." },
        { name: "promptfoo", url: "https://github.com/promptfoo/promptfoo", note: "Eval and red-team harness for your own apps." },
        { name: "LLM Guard", url: "https://github.com/protectai/llm-guard", note: "Open-source input/output guardrails." }
      ],
      certs: [
        { name: "No dominant AI-security cert exists yet", cost: "Free: public proof beats paper (Crucible rankings, write-ups, open-source harnesses). Pair with Security+ or BSCP for HR filters.", url: "https://atlas.mitre.org/" }
      ],
      project: "Build a local RAG or MCP-agent demo, threat-model it with ATLAS and the LLM Top 10, attack it with promptfoo or garak, then ship fixes and a before/after scorecard.",
      projectEvidence: "Directly matches AI-security job posts that ask for LLM red-team harness experience."
    },
    {
      id: "pqc", n: 8, name: "Post-Quantum Cryptography", icon: "⚛️",
      tagline: "FIPS 203/204/205, crypto inventories (CBOM), migration planning and applied cryptography.",
      outcome: "Can inventory a codebase's cryptography, map it to NIST timelines and plan a migration.",
      resources: [
        { name: "NIST PQC project", url: "https://www.nist.gov/pqcrypto", note: "Official program." },
        { name: "FIPS 203 (ML-KEM)", url: "https://csrc.nist.gov/pubs/fips/203/final", note: "Key encapsulation standard." },
        { name: "FIPS 204 (ML-DSA)", url: "https://csrc.nist.gov/pubs/fips/204/final", note: "Signature standard." },
        { name: "FIPS 205 (SLH-DSA)", url: "https://csrc.nist.gov/pubs/fips/205/final", note: "Hash-based signature standard." },
        { name: "Open Quantum Safe / liboqs", url: "https://github.com/open-quantum-safe/liboqs", note: "Open-source PQC library; contributions are strong signal." },
        { name: "CryptoHack", url: "https://cryptohack.org/", note: "Free interactive cryptography challenges." },
        { name: "Cryptopals", url: "https://cryptopals.com/", note: "Classic cryptographic attack exercises on toy systems." },
        { name: "Cryptography I (Coursera, audit free)", url: "https://www.coursera.org/learn/crypto", note: "Dan Boneh's course; audit for free." },
        { name: "IBM Quantum Learning", url: "https://quantum.cloud.ibm.com/learning", note: "Free Qiskit courses." }
      ],
      certs: [
        { name: "No mainstream PQC cert yet", cost: "Free: open-source contributions and shipped tools are the credential", url: "https://openquantumsafe.org/" }
      ],
      project: "Already built: a CBOM/SARIF scanner (Shorline), a quantum-sourced randomness beacon (Collapse) and a quantum-risk toolkit (Q-Day Radar). Next: add a malicious-fixture test suite and submit one upstream PR to liboqs or a crypto library.",
      projectEvidence: "This is Drew's strongest differentiator: very few applicants have shipped PQC tooling."
    },
    {
      id: "devsecops", n: 9, name: "Secure Engineering & Automation", icon: "⚙️",
      tagline: "DevSecOps, supply chain, secrets, smart-contract and agent/MCP security, security automation.",
      outcome: "Can bake security checks into CI/CD and review code, dependencies and agent tool permissions.",
      resources: [
        { name: "OWASP WrongSecrets", url: "https://github.com/OWASP/wrongsecrets", note: "Secrets lab." },
        { name: "Trivy", url: "https://github.com/aquasecurity/trivy", note: "Scan dependencies and IaC in CI." },
        { name: "freeCodeCamp cybersecurity articles", url: "https://www.freecodecamp.org/news/tag/cybersecurity/", note: "Free tutorials." },
        { name: "Cybrary", url: "https://www.cybrary.it/", note: "Free tier of security courses." },
        { name: "SANS skills roadmap", url: "https://www.sans.org/cyber-security-skills-roadmap/", note: "Map of roles and skills." }
      ],
      certs: [
        { name: "GitHub, GCP and AWS security badges", cost: "Mostly free skill badges", url: "https://www.cloudskillsboost.google/" }
      ],
      project: "Add Semgrep or CodeQL, secret scanning, SBOM generation and dependency review to one of your repos, and write up how many real findings it caught and how you tuned false positives.",
      projectEvidence: "AppSec and AI-security roles repeatedly ask for CI-integrated scanning and supply-chain controls."
    },
    {
      id: "career", n: 10, name: "Career: Job-Ready", icon: "🚀",
      tagline: "Portfolio, resume, interviews, sanctioned bug bounty and networking.",
      outcome: "A portfolio site, a targeted resume, a few public write-ups and a pipeline of applications.",
      resources: [
        { name: "HackerOne (in-scope programs only)", url: "https://hackerone.com/hackers", note: "Only test assets explicitly in scope under a program's policy." },
        { name: "Bugcrowd (in-scope programs only)", url: "https://bugcrowd.com/", note: "Same rule: scope and safe-harbor first." },
        { name: "CTFtime", url: "https://ctftime.org/", note: "Team up for sanctioned CTFs; public results build credibility." },
        { name: "NIST NICE workforce framework", url: "https://www.nist.gov/itl/applied-cybersecurity/nice", note: "Role vocabulary for resumes." },
        { name: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/", note: "Search alerts for AI security and PQC roles." }
      ],
      certs: [
        { name: "CISSP / CISM (later, for management paths)", cost: "~$750 / ~$575 to $760 exam, plus experience requirements", url: "https://www.isc2.org/certifications/cissp" }
      ],
      project: "Publish a portfolio page linking your three flagship projects, two write-ups and one conference-style talk outline. Apply to 5 targeted roles per week using the shortlist.",
      projectEvidence: "Recruiters spend about a minute: make the best proof impossible to miss."
    }
  ],
  presets: {
    drew: {
      label: "Forrest Jones (Drew) preset",
      note: "Self-assessed starting point mapped from existing skills and projects. Ratings are 0 to 5 and fully editable. Nothing is hidden: adjust anything that does not match reality.",
      skills: ["Python", "SQL", "Go", "Solidity", "Kubernetes", "AWS", "GCP", "Docker", "LLMOps", "MCP", "Hugging Face"],
      role: "CTO, Solomon Energy of Texas (since Jan 2022)",
      projects: [
        { name: "Shorline", url: "https://github.com/Forrest-Jones/shorline", desc: "Open-source post-quantum migration scanner; CycloneDX CBOM + SARIF output.", stages: ["pqc", "devsecops", "career"] },
        { name: "Collapse", url: "https://github.com/Forrest-Jones/collapse", desc: "Verifiable quantum randomness beacon with ML-DSA signatures and health tests.", stages: ["pqc", "career"] },
        { name: "Q-Day Radar", url: "https://github.com/Forrest-Jones/qday-radar", desc: "Quantum-readiness toolkit with TLS/SSH exposure scanner and IBM Quantum runs.", stages: ["pqc", "career"] }
      ],
      ratings: { foundations: 4, netlinux: 3, web: 2, offsec: 1, blue: 2, cloud: 3, ai: 3, pqc: 4, devsecops: 3, career: 2 },
      why: {
        foundations: "Python, Go, SQL, Docker used professionally.",
        netlinux: "Runs infrastructure as CTO; formal hardening evidence still thin.",
        web: "Builds web apps; little structured appsec practice on record.",
        offsec: "No public CTF/lab record yet: the biggest gap for offensive roles.",
        blue: "Operational monitoring experience, no SIEM/detection portfolio yet.",
        cloud: "Kubernetes, AWS, GCP daily; security-specific certs/projects missing.",
        ai: "LLMOps, MCP, Hugging Face experience; red-team practice not yet documented.",
        pqc: "Three shipped, public PQC/quantum projects.",
        devsecops: "CI and Docker skills; add scanning/SBOM evidence.",
        career: "Strong flagship projects; no targeted resume/certs/write-ups yet."
      },
      done: ["pqc:project"]
    }
  },
  plan: {
    gaps: [
      { title: "No public offensive/CTF record", why: "Offensive and AppSec postings ask for pentest or CTF proof. Fix: 30 PortSwigger labs, 10 HTB/THM boxes, two published reports." },
      { title: "No recognized security credential", why: "HR filters and some contracts require one. Fix: ISC2 CC (free) first, then Security+ or BSCP." },
      { title: "AI red-team work is not yet documented", why: "You have LLMOps and MCP skills but no public threat model, harness run or Crucible ranking. Fix: stage 7 project." },
      { title: "Blue-team and detection portfolio missing", why: "Useful for AI-security roles that own detection and response. Fix: five Sigma rules plus a lab write-up." },
      { title: "Resume not targeted at security", why: "CTO background reads as management. Reframe around hands-on shipped security tools, with Shorline, Collapse and Q-Day Radar on top." }
    ],
    phases: [
      { name: "Days 1 to 30: Prove the basics", goals: [
        "Take ISC2 CC free training and exam (or start Security+ study with Professor Messer, free).",
        "Finish OverTheWire Bandit 0 to 20 and 30 PortSwigger Web Security Academy labs.",
        "Join Gandalf (all levels) and 3 Crucible challenges; screenshot and write up what worked and why the defense failed.",
        "Rewrite resume and LinkedIn headline: AI Security / Quantum-Safe Engineer, with three flagship projects.",
        "Set up the isolated home lab (VMs, snapshots, no bridging)."
      ] },
      { name: "Days 31 to 60: Build public proof", goals: [
        "Complete 10 retired HTB or THM machines in the lab; publish one sanitized pentest-style report.",
        "Build the LLM/RAG/MCP threat model and a promptfoo or garak scorecard (stage 7 project); publish it.",
        "Add Semgrep/CodeQL, SBOM and Trivy to Shorline and Collapse CI and write up the results.",
        "Write five Sigma detections in a Security Onion or Wazuh lab.",
        "Apply to 5 roles per week from the shortlist, favoring those that match PQC and AI-security strengths."
      ] },
      { name: "Days 61 to 90: Convert to interviews", goals: [
        "Sit for Security+ or BSCP (about $99 to $425) once practice scores are consistent.",
        "Submit one upstream PR or issue to liboqs, Open Quantum Safe or a crypto/scanner project.",
        "Give a 15 minute public walkthrough of Shorline plus the AI-security threat model (recorded).",
        "Run mock interviews: threat-model a system on a whiteboard, explain a finding to executives.",
        "Keep a tracker: applications, replies, interviews. Target 20 to 30 tailored applications over the 90 days."
      ] }
    ]
  }
};
