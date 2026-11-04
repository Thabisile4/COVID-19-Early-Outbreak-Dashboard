# COVID-19 Early Outbreak Dashboard (February - March 2020)

**Gig Title:** COVID-19 Early Outbreak Dashboard
**Stream:** Software Engineering
**Student:** Thabisa Keswa
**Date:** 04 November 2026
**Duration:** Small / 2 Weeks
**Format:** Individual

## 1. Project Summary
A local public health research group needed a simple web dashboard to understand
the early outbreak phase of COVID-19 (Feb - Mar 2020), covering the transition
from first cases outside China to the WHO declaring a pandemic on 11 March 2020.

I built an interactive dashboard that reads `covid-19.json` and visualises
confirmed cases, deaths, and recoveries over time. No login needed.

## 2. Files Submitted
| File | Description |
| --- | --- |
| `index.html` | Complete working dashboard (HTML + CSS + JavaScript) |
| `covid-19.json` | Dataset - JHU CSSE, 5 countries, 01 Feb - 31 Mar 2020 |
| `README.md` | This file - setup + calculations + testing |
| `screenshots/` | Testing evidence - China, Italy, South Africa, USA |

## 3. How To Run (2 Minutes)
1. Put `index.html` and `covid-19.json` in the same folder
2. Double-click `index.html`
   OR run: `python -m http.server 8000` then open http://localhost:8000
3. Select a country from the dropdown. Change dates if needed.
4. No install, no login, no database needed.

## 4. Features Delivered
- [x] Country selector - China, Italy, South Korea, United States, South Africa
- [x] 4 Metric Cards - Latest Confirmed, Deaths, Recovered, Active Cases
- [x] Line Chart - Confirmed / Deaths / Recovered over time
- [x] Bar Chart - Daily New Cases
- [x] Date Range Filter - Start / End date picker
- [x] Responsive Layout - Desktop + Tablet + Mobile
- [x] File Upload - Load your own `covid-19.json` if needed

## 5. Technology Choice & Justification
**Chart.js (via CDN)**
I chose Chart.js because it is lightweight, needs no build step, works in a
single HTML file, and renders clean line + bar charts that a non-technical
research team can read at a glance. D3.js would be more powerful but too
complex for this 2-week small gig.

## 6. Calculations Explained
**Active Cases:**
`Active = Confirmed - Deaths - Recovered`
Example China 31 Mar: 81,554 - 3,312 - 76,128 = 2,114

**Daily New Cases:**
`Daily New = Today's Confirmed - Yesterday's Confirmed`
Example China 20 Feb: 75,569 - 42,638 = 32,931
First data point: Daily New = Confirmed itself
If result is negative (data correction), it is clamped to 0.

**Missing Dates:**
If a country has no data for a date, it is treated as 0 / skipped.
Example: South Africa shows 0 until 05 Mar 2020, then 1 case. Dashboard does not crash.

**Note on Sample Data:** The provided `covid-19.json` uses 7-8 data points per
country, not every single day. So Daily New Cases in this version = increase
over the period between points. With full daily JHU data, the same formula
gives true daily values.

## 7. Testing Evidence - Summary
| Test | Expected | Result |
| --- | --- | --- |
| China selected | 81,554 / 3,312 / 76,128 / 2,114 - peak Feb, flat Mar | PASS |
| Italy selected | 3 on 20 Feb -> 105,792 on 31 Mar - rapid Mar growth | PASS |
| South Africa selected | 0 until 05 Mar, 1 on 05 Mar, 1,353 on 31 Mar | PASS |
| USA selected | 74 on 01 Mar -> 188,172 on 31 Mar | PASS |
| Daily New Cases | Matches manual calculation | PASS |
| Date Filter 01-31 Mar | Charts + cards update | PASS |
| Responsive | Cards go 2x2 on tablet, charts stack | PASS |

Screenshots are in `screenshots/` folder:
- `01-china.png` - China peak Feb
- `02-italy.png` - Italy rapid growth Mar
- `03-south-africa.png` - First case 05 Mar
- `04-usa-date-filter.png` - USA + date filter

## 8. Insights From The Data
China peaked in February then flattened as recoveries rose. Italy was almost
flat in February then exploded in March to 105,792 cases. South Korea stayed
controlled with high recoveries. The USA grew late but explosively to 188,172.
South Africa was just starting, with first case 05 Mar. Key takeaway: timing
matters - early action flattened curves, late detection led to exponential growth.

## 9. Milestones Met
- Week 1 Day 1-3: Setup & Data Loading - JSON loads, selector populated
- Week 1 Day 4-5: Charts Implementation - Line chart renders
- Week 2 Day 1-3: All Charts & Metrics - Bar chart + cards working
- Week 2 Day 4-5: Polish & Submission - Responsive, README, testing evidence

## 10. SFIA Level 3 Mapping
- PROG - Built dashboard with JavaScript data manipulation
- DTAN - Analysed trends, calculated daily new + active cases
- TEST - Validated calculations against known JHU points
- UNAN / DESN - Designed intuitive selector + chart layout
- SINT - Loaded JSON + integrated Chart.js

---
Source: COVID-19 Data Repository by Johns Hopkins CSSE
Author: Thabisa Keswa
