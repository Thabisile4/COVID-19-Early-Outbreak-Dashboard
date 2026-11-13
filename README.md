# COVID-19 Early Outbreak Dashboard Implementation Notes

### Formula and Calculation Logic
1. **Active Cases:** Calculated explicitly at runtime per entry step using:
   `Active = Confirmed - Deaths - Recoveries`
2. **Daily New Cases under Variable Gaps:** Since the dataset contains interval timestamps (rather than consecutive calendar entries), daily new values are defined as sequential delta steps:
   `New Cases = Confirmed(t) - Confirmed(t-1)`
   Where $t$ represents the current milestone entry index. The initial entry presents the baseline cumulative raw sum.

### Architectural Decisions Under Ambiguity
* **Chart Engine Choice:** Chosen `Chart.js` via optimized CDN integration. It minimizes boilerplate configurations, automatically addresses container aspect scaling constraints, and handles canvas re-draw garbage collection flawlessly through the `.destroy()` workflow inside state mutations.
* **Missing Date Gaps Handling:** Missing explicit tracking dates across individual timelines (e.g., South Africa starting strictly on March 05) are managed through dynamic contextual domain mapping rather than binding static timeframe arrays across mismatched array indices.
