// Variable to store our dashboard records locally
let dashboardData = [];

// Fetch data from the local JSON file
async function loadOutbreakData() {
    try {
        const response = await fetch('covid-19.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Parse the JSON data
        dashboardData = await response.json();
        
        // Milestone 1 Target: Verify data prints to the console log cleanly
        console.log("Milestone 1 Success! Data successfully loaded:", dashboardData);
        
    } catch (error) {
        console.error("Failed to load your dataset during Milestone 1 setup:", error);
    }
}

// Trigger initial data file fetch run when web page browser opens
window.addEventListener('DOMContentLoaded', loadOutbreakData);
