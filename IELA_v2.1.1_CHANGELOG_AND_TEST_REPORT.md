# Change log
- 2.1.1: Smart Advisor video guide (2 new scenes, EN/HI/PA, step clip 8 + full videos + captions + scripts + guide.html rebuilt); "▶ Video" button in Smart Advisor; hub title renamed. Two defects found in headless-browser testing fixed: (a) a gap in the projected balance sheet no longer blocks all steps (warning only); (b) sample data household-loan answer made consistent with Section E.
- 2.1.0: Dashboard, Loan Simulator, Growth Advisor, Action Plan, Mentor (offline + optional AI hook), Learning Centre, Assessment Report, encrypted backup/restore, rebrand to IELA Smart Credit Advisor.
- 2.0.0: Business Health + Credit Readiness. 1.9.x: papers checklist, repayment calendar, quiz/practice, speaker stop, read-aloud fallback.

# Tests run in this workspace (automated, Node + React server render)
| Test | Result |
|---|---|
| App source compiles (esbuild) | Pass |
| Simulator EMI at form values equals engine EMI (₹5,133 on ₹1,50,000, 12%, 36 m, 3 m moratorium) | Pass |
| Simulator DSCR hand check (15000+5133+2000)/(2000+5133)=3.10; min tenure 24 m; stock-release ₹3,639; debtor release ₹7,397 | Pass |
| Readiness hand check Business 89, Financial 95, Documents 53/30, Repayment 100, overall 92 | Pass |
| Mentor: all 10 questions x 3 levels return text with actual figures | Pass |
| Empty form: Health "Incomplete", no score, no crash in Dashboard/Simulator/Plan/Growth | Pass |
| Backup: encrypted round trip, wrong password rejected, plain backup | Pass |
| Dashboard, Simulator, Mentor, Learn, Hub render without error | Pass |

# Added in 2.1.1 (headless Chrome, React 19, sample data)
| Test | Result |
|---|---|
| Complete seven-step walk with sample data, no JS errors | Pass |
| Manufacturing and Services cases end to end; simulator DSCR equals app (Trading 0.49, Manufacturing 0.51, Services 0.43) | Pass |
| Smart Advisor: all 11 tabs open, no NaN/undefined/Infinity | Pass |
| Assessment Report: 11 sections | Pass |
| Action plan marking, encrypted backup round trip | Pass |
| Smart Advisor "Video" button opens (read-aloud fallback shown when mp4 absent) | Pass |

# NOT tested here (needs a real phone / network)
Voice and speech on iPhone, Hindi/Punjabi voices, offline/service worker, PWA install, printing and Save-as-PDF, camera photos, online AI worker against the live API.

# Known limits
- Videos are silent; narration is in-app voice, captions (SRT) and scripts.
- Health and Readiness screens are English + Hindi (Punjabi in videos and guide only).
- Punjabi lesson/video text needs review by a native speaker.
- Score thresholds and industry benchmarks are advisory estimates, editable in Assumptions; not a bank appraisal, CIBIL score or sanction.
- Sample data shows a negative household surplus (red light) by design.
