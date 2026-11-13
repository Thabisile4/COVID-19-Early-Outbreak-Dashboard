let dashboardData = [];
let lineChartInstance = null;
let barChartInstance = null;

// Fetch data from local json file
async function loadOutbreakData() {
    try {
        const response = await fetch('covid-19.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const rawData = await response.json();
        console.log("Raw JSON structural data received:", rawData);

        // AUTO-DETECT STRUCTURE: Extracts array data if wrapped inside an object key
        if (Array.isArray(rawData)) {
            dashboardData = rawData;
        } else if (rawData.records && Array.isArray(rawData.records)) {
            dashboardData = rawData.records;
        } else if (rawData.data && Array.isArray(rawData.data)) {
            dashboardData = rawData.data;
        } else {
            // Fallback: search for any array property inside the object
            const foundKey = Object.keys(rawData).find(key => Array.isArray(rawData[key]));
            dashboardData = foundKey ? rawData[foundKey] : [];
        }

        console.log("Extracted Array records for filtering:", dashboardData);
        
        // Initial dashboard render
        updateDashboard();
    } catch (error) {
        console.error("Failed to load dataset:", error);
    }
}

// Core coordinator function to run calculations and graph updates
function updateDashboard() {
    const selectedCountry = document.getElementById('countrySelect').value;

    if (!Array.isArray(dashboardData) || dashboardData.length === 0) {
        console.error("Dashboard data is empty or not formatted as an array.");
        return;
    }

    // Filter down records and sort chronologically
    const countryTimeline = dashboardData.filter(record => record.country === selectedCountry);
    countryTimeline.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    if (countryTimeline.length === 0) {
        console.warn(`No entries found for country: ${selectedCountry}`);
        return;
    }

    // 1. Calculate Metric Summary Overviews (Latest array item = newest data)
    const latestRecord = countryTimeline[countryTimeline.length - 1];
    const confirmed = latestRecord.confirmed || 0;
    const deaths = latestRecord.deaths || 0;
    const recoveries = latestRecord.recoveries || 0;
    const activeCases = confirmed - deaths - recoveries; // Formula calculation

    // Update the HTML text containers dynamically
    document.getElementById('metric-confirmed').innerText = confirmed.toLocaleString();
    document.getElementById('metric-deaths').innerText = deaths.toLocaleString();
    document.getElementById('metric-recoveries').innerText = recoveries.toLocaleString();
    document.getElementById('metric-active').innerText = activeCases.toLocaleString();

    // 2. Prepare chronological data arrays for line chart mapping
    const datesLabels = countryTimeline.map(record => record.date);
    const cumulativeConfirmed = countryTimeline.map(record => record.confirmed || 0);
    const cumulativeDeaths = countryTimeline.map(record => record.deaths || 0);
    const cumulativeRecoveries = countryTimeline.map(record => record.recoveries || 0);

    // 3. Formula Loop Calculation: Determine daily variations from cumulative data
    const dailyNewCases = [];
    for (let i = 0; i < countryTimeline.length; i++) {
        if (i === 0) {
            dailyNewCases.push(countryTimeline[i].confirmed || 0);
        } else {
            const currentDayConfirmed = countryTimeline[i].confirmed || 0;
            const previousDayConfirmed = countryTimeline[i - 1].confirmed || 0;
            const calculationDifference = currentDayConfirmed - previousDayConfirmed;
            dailyNewCases.push(calculationDifference > 0 ? calculationDifference : 0);
        }
    }

    // 4. Render/Update graph instances safely
    renderLineChart(datesLabels, cumulativeConfirmed, cumulativeDeaths, cumulativeRecoveries);
    renderBarChart(datesLabels, dailyNewCases);
}

// Build Cumulative Line Chart
function renderLineChart(labels, confirmed, deaths, recoveries) {
    const ctx = document.getElementById('lineChart').getContext('2d');
    if (lineChartInstance) lineChartInstance.destroy(); // Prevent duplicate visual overlap glitches

    lineChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                { label: 'Confirmed', data: confirmed, borderColor: '#3b82f6', fill: false },
                { label: 'Deaths', data: deaths, borderColor: '#ef4444', fill: false },
                { label: 'Recoveries', data: recoveries, borderColor: '#10b981', fill: false }
            ]
        },
        options: { responsive: true }
    });
}

// Build Daily New Cases Bar Graph
function renderBarChart(labels, barData) {
    const ctx = document.getElementById('barChart').getContext('2d');
    if (barChartInstance) barChartInstance.destroy();

    barChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Daily New Cases',
                data: barData,
                backgroundColor: '#f59e0b',
                borderColor: '#d97706',
                borderWidth: 1
            }]
        },
        options: { responsive: true }
    });
}

// Event Listeners tracking dropdown change options
document.getElementById('countrySelect').addEventListener('change', updateDashboard);
window.addEventListener('DOMContentLoaded', loadOutbreakData);
