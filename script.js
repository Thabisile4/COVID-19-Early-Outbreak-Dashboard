let dashboardData = null;
let myChart = null;
let currentChartType = 'line';

async function loadDashboardData() {
  try {
    const response = await fetch('covid-19.json');
    dashboardData = await response.json();
    console.log("Dashboard data loaded:", dashboardData);
    console.log("Data keys:", Object.keys(dashboardData));
    populateCountryDropdown();
  } catch (error) {
    console.error("Error loading JSON:", error);
  }
}

function populateCountryDropdown() {
  const dropdown = document.getElementById('countrySelect');
  dropdown.innerHTML = '';
  const countries = Object.keys(dashboardData);
  countries.forEach(country => {
    const option = document.createElement('option');
    option.value = country;
    option.textContent = country;
    dropdown.appendChild(option);
  });
  console.log("Country selector populated with:", countries);
  updateDashboard();
}

function updateDashboard() {
  const country = document.getElementById('countrySelect').value;
  const data = dashboardData[country];
  console.log("Selected country:", country, data);
  updateChart(country, data);
  calculateSummaryMetrics(data);
}

function updateChart(country, data) {
  const ctx = document.getElementById('covidChart').getContext('2d');
  const labels = data.map(item => item.date);
  const values = data.map(item => item.confirmed);

  if (myChart) {
    myChart.destroy();
  }

  myChart = new Chart(ctx, {
    type: currentChartType,
    data: {
      labels: labels,
      datasets: [{
        label: `Confirmed Cases - ${country}`,
        data: values,
        borderColor: 'blue',
        backgroundColor: 'rgba(0,0,255,0.2)',
        fill: true
      }]
    },
    options: {
      responsive: true
    }
  });
}

function calculateSummaryMetrics(data) {
  const totalCases = data[data.length - 1].confirmed;
  const earliest = data[0].confirmed;
  const growthRate = ((totalCases - earliest) / earliest * 100).toFixed(2);

  let peakDate = data[0].date;
  let maxJump = 0;
  for (let i = 1; i < data.length; i++) {
    const jump = data[i].confirmed - data[i-1].confirmed;
    if (jump > maxJump) {
      maxJump = jump;
      peakDate = data[i].date;
    }
  }

  document.getElementById('totalCases').textContent = totalCases;
  document.getElementById('peakDate').textContent = peakDate;
  document.getElementById('growthRate').textContent = growthRate + '%';

  console.log("Metrics:", { totalCases, peakDate, growthRate });
}

function toggleChartType() {
  currentChartType = currentChartType === 'line' ? 'bar' : 'line';
  document.getElementById('toggleBtn').textContent = `Switch to ${currentChartType === 'line' ? 'Bar' : 'Line'} Chart`;
  updateDashboard();
}

document.addEventListener('DOMContentLoaded', () => {
  loadDashboardData();
  document.getElementById('countrySelect').addEventListener('change', updateDashboard);
  document.getElementById('toggleBtn').addEventListener('click', toggleChartType);
});
