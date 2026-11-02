// Global variables to track our chart instance, raw data, and current visual display type
let covidChart = null;
let dashboardData = null;
let currentChartType = 'line'; // Default visualization type

// Select HTML structural elements from the DOM
const countrySelect = document.getElementById('countrySelect');
const toggleBtn = document.getElementById('toggleChartType');
const ctx = document.getElementById('covidChart').getContext('2d');

// Select summary card metrics elements
const totalCasesCard = document.getElementById('totalCasesCard');
const peakDateCard = document.getElementById('peakDateCard');
const growthRateCard = document.getElementById('growthRateCard');

// 1. Fetch the data from your local JSON configuration source file
async function loadDashboardData() {
    try {
        const response = await fetch('covid-19.json');
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        dashboardData = await response.json();
        
        // Populate the select option controls dynamically
        populateCountryDropdown(dashboardData.countries);
        
        // Render initial default dashboard view using the first country entry
        if (dashboardData.countries.length > 0) {
            renderDashboard(dashboardData.countries[0]);
        }
        
    } catch (error) {
        console.error("Failed to load dashboard data source:", error);
    }
}

// 2. Auto-generate option nodes inside the selection element dropdown
function populateCountryDropdown(countries) {
    countrySelect.innerHTML = '';
    countries.forEach((item, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = item.country;
        countrySelect.appendChild(option);
    });
}

// 3. Central coordinator to process calculations and refresh layout view elements
function renderDashboard(countryObj) {
    calculateSummaryMetrics(countryObj.data);
    updateChart(countryObj);
}

// 4. Mathematical logic engine to compute summary statistics
function calculateSummaryMetrics(dataArray) {
    if (!dataArray || dataArray.length === 0) {
        totalCasesCard.textContent = '0';
        peakDateCard.textContent = 'N/A';
        growthRateCard.textContent = '0%';
        return;
    }

    // A. Total Cases calculation (latest entry value)
    const totalCases = dataArray[dataArray.length - 1].cases;
    totalCasesCard.textContent = totalCases.toLocaleString();

    // B. Growth Rate calculation ((latest - earliest) / earliest)
    const earliestCases = dataArray[0].cases;
    if (earliestCases > 0) {
        const growthRate = ((totalCases - earliestCases) / earliestCases) * 100;
        growthRateCard.textContent = `${growthRate.toFixed(1)}%`;
    } else {
        growthRateCard.textContent = '0%';
    }

    // C. Peak Date calculation (date with highest single period jump)
    let maxJump = 0;
    let peakDate = dataArray[0].date;

    for (let i = 1; i < dataArray.length; i++) {
        const currentJump = dataArray[i].cases - dataArray[i - 1].cases;
        if (currentJump > maxJump) {
            maxJump = currentJump;
            peakDate = dataArray[i].date;
        }
    }
    peakDateCard.textContent = peakDate;
}

// 5. Render or update the Chart.js visual canvas context
function updateChart(countryObj) {
    const labels = countryObj.data.map(entry => entry.date);
    const caseData = countryObj.data.map(entry => entry.cases);

    if (covidChart) {
        covidChart.destroy();
    }

    covidChart = new Chart(ctx, {
        type: currentChartType,
        data: {
            labels: labels.length > 0 ? labels : ['No Data Available'],
            datasets: [{
                label: `Confirmed Cases in ${countryObj.country}`,
                data: caseData.length > 0 ? caseData : [],
                borderColor: '#007bef',
                backgroundColor: currentChartType === 'line' ? 'rgba(0, 123, 239, 0.1)' : '#007bef',
                borderWidth: 2,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// 6. Interactive changes event listener for country selector menu
countrySelect.addEventListener('change', (e) => {
    const selectedIndex = e.target.value;
    const selectedCountryData = dashboardData.countries[selectedIndex];
    renderDashboard(selectedCountryData);
});

// 7. Click event listener to toggle chart structure type layout
toggleBtn.addEventListener('click', () => {
    if (currentChartType === 'line') {
        currentChartType = 'bar';
        toggleBtn.textContent = 'Switch to Line Chart';
    } else {
        currentChartType = 'line';
        toggleBtn.textContent = 'Switch to Bar Chart';
    }
    // Re-render chart structure for currently chosen drop option configuration
    const selectedCountryData = dashboardData.countries[countrySelect.value];
    updateChart(selectedCountryData);
});

// Run initialization routine on load execution
loadDashboardData();
