let dashboardData = [];
let lineChartInstance = null;

// Load the JSON dataset
async function loadOutbreakData() {
    try {
        const response = await fetch('covid-19.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        dashboardData = await response.json();
        console.log("Milestone 2: Data successfully loaded!");
        
        // Initial dashboard render
        updateDashboard();
    } catch (error) {
        console.error("Failed to load dataset:", error);
    }
}

// Process details and filter by country selection
function updateDashboard() {
    const selectedCountry = document.getElementById('countrySelect').value;

    // Filter down array entries and sort chronologically
    const countryTimeline = dashboardData.filter(record => record.country === selectedCountry);
    countryTimeline.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    if (countryTimeline.length === 0) return;

    // Extract time-series values for the charts
    const datesLabels = countryTimeline.map(record => record.date);
    const cumulativeConfirmed = countryTimeline.map(record => record.confirmed || 0);

    // Render the new chart instance
    renderLineChart(datesLabels, cumulativeConfirmed);
}

// Construct the Chart.js Line Graph
function renderLineChart(labels, confirmedData) {
    const ctx = document.getElementById('lineChart').getContext('2d');
    
    // Destroy previous instance to prevent overlapping glitches when switching countries
    if (lineChartInstance) {
        lineChartInstance.destroy();
    }

    lineChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Cumulative Confirmed Cases',
                data: confirmedData,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.1,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'top' }
            }
        }
    });
}

// Listen for selector dropdown changes
document.getElementById('countrySelect').addEventListener('change', updateDashboard);
window.addEventListener('DOMContentLoaded', loadOutbreakData);
