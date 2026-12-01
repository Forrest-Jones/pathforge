# ⟡ Pathforge

[![ci](https://github.com/Forrest-Jones/pathforge/actions/workflows/ci.yml/badge.svg)](https://github.com/Forrest-Jones/pathforge/actions/workflows/ci.yml)

**Zero to job-ready in AI security, offensive security and quantum-safe cryptography.**
Live app: <https://forrest-jones.github.io/pathforge/>

Pathforge is a free, ethics-first, single-page career-training app. It lays out a **10-stage roadmap** and gives every stage:

- free hands-on learning platforms with verified links (pwn.college, OverTheWire, PortSwigger Web Security Academy, TryHackMe free, Hack The Box free, Blue Team Labs, Lakera Gandalf, Dreadnode Crucible, and more),
- honest certification options with approximate costs (including free options and "no cert exists yet" where that is the truth),
- a proof-of-skill project that produces a public artifact hiring managers can read in a minute.

| # | Stage |
|---|---|
| 1 | Foundations: Linux, networking, Python/Go, scripting |
| 2 | Systems & network security |
| 3 | Web & application security |
| 4 | Offensive practice (authorized labs only) |
| 5 | Blue team, SIEM & threat hunting |
| 6 | Cloud & Kubernetes security |
| 7 | AI / LLM security & red teaming (OWASP LLM Top 10, MITRE ATLAS) |
| 8 | Post-quantum cryptography (FIPS 203/204/205, CBOM) |
| 9 | Secure engineering & automation |
| 10 | Career: job-ready |

## Features

- **Progress tracking** in `localStorage`, with **JSON export / import** (no server, no account, nothing leaves your browser).
- **Skills radar chart** (pure SVG, no dependencies). Each stage score is half self-rating, half checklist completion; the dashed line is the 80% job-ready target.
- **Preset**: "Forrest Jones" maps an existing skill set (Python, SQL, Go, Solidity, Kubernetes, AWS, GCP, Docker, LLMOps, MCP, Hugging Face) and three shipped projects ([Shorline](https://github.com/Forrest-Jones/shorline), [Collapse](https://github.com/Forrest-Jones/collapse), [Q-Day Radar](https://github.com/Forrest-Jones/qday-radar)) onto the stages. Every rating is editable.
- **Skills-gap summary and a 30/60/90-day plan** using free resources.
- **Ethics banner** pinned to the top of the page.

## Ethics and authorization

Pathforge is defensive and educational. Practice only on your own lab, on devices you own, and on sanctioned platforms (CTFs, HTB, TryHackMe, PortSwigger, pwn.college, Gandalf, Crucible, bug-bounty programs within their stated scope). **Never test third-party systems without written authorization.** The app contains no exploit code, no evasion techniques and no targeting data.

## Credits

- **CyberWithHarsh**: the "10-stage cybersecurity roadmap, zero to job-ready" reel that inspired the structure.
- **SnailSploit / [claude-red](https://github.com/SnailSploit/Claude-Red)** (MIT): an offensive-security skills library, linked as a *study resource only* for authorized labs and CTFs. Nothing from it is copied or catalogued here.

## Develop

```bash
npm install
npm test            # schema + safety validation + DOM smoke test (jsdom)
npm run links       # verify every outbound link is non-404 (needs network)
python3 -m http.server 8000   # then open http://localhost:8000
```

CI runs tests on every push and checks all links weekly. To change the roadmap, edit `data.js`; `scripts/validate.mjs` enforces structure, the authorization banner on offensive content, and a basic no-PII/secrets check.

Costs shown are approximate list prices and change often. Confirm on each vendor page.

## License

MIT, © 2026 Forrest Jones.
