// Array to store all incidents
let incidents = [];

// Function that runs when the page loads
function init() {
    // Add some example incidents to start
    incidents = [
        {
            location: "Dallas",
            disasterType: "Tornado", 
            severity: 4
        },
        {
            location: "Fort Worth",
            disasterType: "Flood",
            severity: 3
        }
    ];
    
    // Update the dashboard display
    updateDashboard();
}

// Function to add a new incident
function addIncident() {
    // Get the form element
    const form = document.getElementById('incidentForm');
    
    // Get values from the form inputs
    const location = document.getElementById('location').value;
    const disasterType = document.getElementById('disasterType').value; 
    const severity = parseInt(document.getElementById('severity').value);
    
    // Check if all fields are filled out
    if (location === '' || disasterType === '' || !severity) {
        alert('Please fill out all fields!');
        return;
    }
    
    // Check if severity is between 1 and 5
    if (severity < 1 || severity > 5) {
        alert('Severity must be between 1 and 5!');
        return;
    }
    
    // Create a new incident object
    const newIncident = {
        location: location,
        disasterType: disasterType,
        severity: severity
    };
    
    // Add the new incident to our array
    incidents.push(newIncident);
    
    // Clear the form
    form.reset();
    
    // Update the dashboard to show the new incident
    updateDashboard();
    
    // Show success message
    alert('Incident added successfully!');
}

// Function to update all the information on the dashboard
function updateDashboard() {
    updateTotalIncidents();
    updateHighestSeverity();
    displayIncidentsList();
}

// Function to update the total incidents count
function updateTotalIncidents() {
    const totalElement = document.getElementById('totalIncidents');
    totalElement.textContent = incidents.length;
}

// Function to find and display the highest severity incident  
function updateHighestSeverity() {
    const highestElement = document.getElementById('highestSeverity');
    
    // If no incidents, show "None"
    if (incidents.length === 0) {
        highestElement.textContent = 'None';
        return;
    }
    
    // Find the incident with highest severity
    let highest = incidents[0]; // Start with first incident
    
    for (let i = 1; i < incidents.length; i++) {
        if (incidents[i].severity > highest.severity) {
            highest = incidents[i];
        }
    }
    
    // Display the highest severity incident
    highestElement.textContent = `${highest.location} - Level ${highest.severity}`;
}

// Function to display the list of all incidents
function displayIncidentsList() {
    const listElement = document.getElementById('incidentsList');
    
    // If no incidents, show message
    if (incidents.length === 0) {
        listElement.innerHTML = '<p>No incidents reported yet.</p>';
        return;
    }
    
    // Build the HTML for all incidents
    let html = '';
    
    for (let i = 0; i < incidents.length; i++) {
        const incident = incidents[i];
        html += `
            <div style="border: 1px solid #ccc; padding: 15px; margin: 10px 0; border-radius: 4px;">
                <strong>${incident.location}</strong> - ${incident.disasterType}
                <br>
                Severity Level: ${incident.severity}
            </div>
        `;
    }
    
    // Put the HTML into the list element
    listElement.innerHTML = html;
}

// Set up the form submit event
document.addEventListener('DOMContentLoaded', function() {
    // Get the form element
    const form = document.getElementById('incidentForm');
    
    // Add event listener for form submission
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent page refresh
        addIncident(); // Call our add incident function
    });
    
    // Initialize the dashboard
    init();
});
