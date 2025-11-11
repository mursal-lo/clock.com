// Function to update both digital and analog clocks
function updateTime() {
    const now = new Date();
    
    // Update Digital Clock
    updateDigitalClock(now);
    
    // Update Analog Clock
    updateAnalogClock(now);
}

// Function to update digital clock display
function updateDigitalClock(now) {
    // Get hours, minutes, and seconds
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    
    // Update time display
    document.getElementById('digital-time').textContent = `${hours}:${minutes}:${seconds}`;
    
    // Update date display
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    document.getElementById('digital-date').textContent = now.toLocaleDateString('en-US', options);
}

// Function to update analog clock hands
function updateAnalogClock(now) {
    // Get current time values
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    
    // Calculate rotation angles for each hand
    // Hour hand: moves 30 degrees per hour + additional movement based on minutes
    const hourDegrees = (hours % 12) * 30 + (minutes * 0.5);
    
    // Minute hand: moves 6 degrees per minute + additional movement based on seconds
    const minuteDegrees = minutes * 6 + (seconds * 0.1);
    
    // Second hand: moves 6 degrees per second
    const secondDegrees = seconds * 6;
    
    // Apply rotations to clock hands
    document.getElementById('hour-hand').style.transform = `rotate(${hourDegrees}deg)`;
    document.getElementById('minute-hand').style.transform = `rotate(${minuteDegrees}deg)`;
    document.getElementById('second-hand').style.transform = `rotate(${secondDegrees}deg)`;
}

// Function to initialize the clock
function initializeClock() {
    // Update time immediately when page loads
    updateTime();
    
    // Set up interval to update every second
    setInterval(updateTime, 1000);
    
    // Add event listener for when DOM is fully loaded
    document.addEventListener('DOMContentLoaded', function() {
        console.log('Clock initialized successfully!');
    });
}

// Start the clock when script loads
initializeClock();

// Additional utility functions

// Function to get formatted time string
function getFormattedTime() {
    const now = new Date();
    return now.toLocaleTimeString();
}

// Function to get formatted date string
function getFormattedDate() {
    const now = new Date();
    return now.toLocaleDateString();
}

// Function to convert 24-hour to 12-hour format
function convertTo12Hour(hours) {
    const hour12 = hours % 12 || 12;
    const ampm = hours < 12 ? 'AM' : 'PM';
    return { hour: hour12, period: ampm };
}

// Export functions if needed (for module systems)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        updateTime,
        updateDigitalClock,
        updateAnalogClock,
        getFormattedTime,
        getFormattedDate,
        convertTo12Hour
    };
}
