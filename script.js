// Global variables to track our chart instance and raw data
let covidChart = null;
let dashboardData = null;

// Select HTML structural elements from the DOM
const countrySelect = document.getElementById('countrySelect');
const ctx = document.getElementById('covidChart').getContext('2d');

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
        
        // Render initial default chart using the first country entry
        if (dashboardData.countries.length > 0) {
            updateChart(dashboardData.countries[0]);
        }
        
    } catch (error) {
        console.error("Failed to load dashboard data source:", error);
    }
}

// 2. Auto-generate option nodes inside the selection element dropdown
function populateCountryDropdown(countries) {
    countrySelect.innerHTML = ''; // Clear fallback boilerplate text placeholders
    
    countries.forEach((item, index) => {
        const option = document.createElement('option');
        option.value = index; // Store array positional lookup index
        option.textContent = item.country;
        countrySelect.appendChild(option);
    });
}

// 3. Render or update the Chart.js visual canvas context
function updateChart(countryObj) {
    // Extract dates and corresponding quantitative cases from data configuration array
    const labels = countryObj.data.map(entry => entry.date);
    const caseData = countryObj.data.map(entry => entry.cases);

    // If an instance already exists, destroy it before rendering to avoid trace memory leak overlaps
    if (covidChart) {
        covidChart.destroy();
    }

    // Initialize clean canvas config properties 
    covidChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels.length > 0 ? labels : ['No Data Available'],
            datasets: [{
                label: `Confirmed Cases in ${countryObj.country}`,
                data: caseData.length > 0 ? caseData : [],
                borderColor: '#007bef',
                backgroundColor: 'rgba(0, 123, 239, 0.1)',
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

// 4. Attach interactive changes event listener to structural navigation drop menu
countrySelect.addEventListener('change', (e) => {
    const selectedIndex = e.target.value;
    const selectedCountryData = dashboardData.countries[selectedIndex];
    updateChart(selectedCountryData);
});

// Run initialization routine on load execution
loadDashboardData();
