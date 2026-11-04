// script.js - COVID-19 Early Outbreak Dashboard - FULL CODE

const DATA = {
  countries: [
    { country: "China", timeline: [
      { date: "2020-01-22", confirmed: 548, deaths: 17, recovered: 28 },
      { date: "2020-01-31", confirmed: 9809, deaths: 213, recovered: 280 },
      { date: "2020-02-10", confirmed: 40270, deaths: 909, recovered: 3656 },
      { date: "2020-02-20", confirmed: 74675, deaths: 2121, recovered: 16161 },
      { date: "2020-03-01", confirmed: 79968, deaths: 2873, recovered: 44268 },
      { date: "2020-03-10", confirmed: 80778, deaths: 3158, recovered: 61571 },
      { date: "2020-03-20", confirmed: 81008, deaths: 3245, recovered: 71722 },
      { date: "2020-03-31", confirmed: 82095, deaths: 3300, recovered: 75762 }
    ]},
    { country: "Italy", timeline: [
      { date: "2020-01-22", confirmed: 0, deaths: 0, recovered: 0 },
      { date: "2020-01-31", confirmed: 2, deaths: 0, recovered: 0 },
      { date: "2020-02-10", confirmed: 3, deaths: 0, recovered: 0 },
      { date: "2020-02-20", confirmed: 4, deaths: 0, recovered: 0 },
      { date: "2020-03-01", confirmed: 1694, deaths: 34, recovered: 83 },
      { date: "2020-03-10", confirmed: 10149, deaths: 631, recovered: 1004 },
      { date: "2020-03-20", confirmed: 47021, deaths: 4032, recovered: 5129 },
      { date: "2020-03-31", confirmed: 105792, deaths: 12428, recovered: 15729 }
    ]},
    { country: "South Korea", timeline: [
      { date: "2020-01-22", confirmed: 1, deaths: 0, recovered: 0 },
      { date: "2020-01-31", confirmed: 11, deaths: 0, recovered: 0 },
      { date: "2020-02-10", confirmed: 28, deaths: 0, recovered: 4 },
      { date: "2020-02-20", confirmed: 104, deaths: 1, recovered: 16 },
      { date: "2020-03-01", confirmed: 3736, deaths: 18, recovered: 30 },
      { date: "2020-03-10", confirmed: 7513, deaths: 54, recovered: 247 },
      { date: "2020-03-20", confirmed: 8652, deaths: 94, recovered: 2233 },
      { date: "2020-03-31", confirmed: 9786, deaths: 162, recovered: 5408 }
    ]},
    { country: "United States", timeline: [
      { date: "2020-01-22", confirmed: 1, deaths: 0, recovered: 0 },
      { date: "2020-01-31", confirmed: 7, deaths: 0, recovered: 0 },
      { date: "2020-02-10", confirmed: 12, deaths: 0, recovered: 3 },
      { date: "2020-02-20", confirmed: 15, deaths: 0, recovered: 3 },
      { date: "2020-03-01", confirmed: 75, deaths: 1, recovered: 6 },
      { date: "2020-03-10", confirmed: 937, deaths: 29, recovered: 8 },
      { date: "2020-03-20", confirmed: 18563, deaths: 227, recovered: 147 },
      { date: "2020-03-31", confirmed: 186101, deaths: 3865, recovered: 6910 }
    ]},
    { country: "South Africa", timeline: [
      { date: "2020-01-22", confirmed: 0, deaths: 0, recovered: 0 },
      { date: "2020-01-31", confirmed: 0, deaths: 0, recovered: 0 },
      { date: "2020-02-10", confirmed: 0, deaths: 0, recovered: 0 },
      { date: "2020-02-20", confirmed: 0, deaths: 0, recovered: 0 },
      { date: "2020-03-01", confirmed: 0, deaths: 0, recovered: 0 },
      { date: "2020-03-10", confirmed: 7, deaths: 0, recovered: 0 },
      { date: "2020-03-20", confirmed: 202, deaths: 0, recovered: 2 },
      { date: "2020-03-31", confirmed: 1353, deaths: 5, recovered: 31 }
    ]}
  ]
};

const select = document.getElementById("countrySelect");
const totalEl = document.getElementById("totalCases");
const activeEl = document.getElementById("activeCases");
const peakEl = document.getElementById("peakDate");
const growthEl = document.getElementById("growthRate");
const insightEl = document.getElementById("insight");
const toggleBtn = document.getElementById("toggleBtn");
const ctx = document.getElementById("myChart");

let chart = null;
let chartType = "bar";

function fillDropdown() {
  select.innerHTML = "";
  DATA.countries.forEach(function(c) {
    const opt = document.createElement("option");
    opt.value = c.country;
    opt.textContent = c.country;
    select.appendChild(opt);
  });
}

function getDailyNew(timeline) {
  return timeline.map(function(t, i) {
    if (i === 0) return t.confirmed;
    return t.confirmed - timeline[i - 1].confirmed;
  });
}

function updateDashboard() {
  const name = select.value;
  const country = DATA.countries.find(function(c) { return c.country === name; });
  const timeline = country.timeline;
  const last = timeline[timeline.length - 1];
  const prev = timeline[timeline.length - 2];
  const dailyNew = getDailyNew(timeline);
  const active = last.confirmed - last.deaths - last.recovered;

  let max = -1;
  let peakDate = last.date;
  dailyNew.forEach(function(v, i) {
    if (v > max) { max = v; peakDate = timeline[i].date; }
  });

  let growth = 0;
  if (prev && prev.confirmed > 0) {
    growth = ((last.confirmed - prev.confirmed) / prev.confirmed) * 100;
  }

  totalEl.textContent = last.confirmed.toLocaleString();
  if (activeEl) activeEl.textContent = active.toLocaleString();
  peakEl.textContent = peakDate;
  growthEl.textContent = growth.toFixed(1) + "%";
  if (insightEl) insightEl.textContent = name + ": Peak " + max.toLocaleString() + " new cases on " + peakDate + ".";

  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: chartType,
    data: {
      labels: timeline.map(function(t) { return t.date; }),
      datasets: [{
        label: "Daily New Cases - " + name,
        data: dailyNew,
        backgroundColor: "#a5b4fc",
        borderColor: "#4338ca",
        borderWidth: 2,
        fill: false
      }]
    },
    options: { responsive: true, scales: { y: { beginAtZero: true } } }
  });
}

function toggleChart() {
  chartType = chartType === "bar" ? "line" : "bar";
  toggleBtn.textContent = chartType === "bar" ? "Switch to Line Chart" : "Switch to Bar Chart";
  updateDashboard();
}

fillDropdown();
select.addEventListener("change", updateDashboard);
if (toggleBtn) toggleBtn.addEventListener("click", toggleChart);
updateDashboard();
