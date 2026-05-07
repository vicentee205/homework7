// JavaScript is connected
console.log('Hello World!');

// Variables
const ownerName = 'Vicente Esquivel';
let hasDownloadedResume = false;

// Greeting Function
function showGreeting(name) {
    return 'Hello, my name is ' + name + '! Welcome to my portfolio!';
}

// Function to calculate days remaining
function daysUntilDeadline(deadlineDate) {

    const today = new Date();
    const futureDate = new Date(deadlineDate);

    const timeDifference = futureDate - today;

    const daysRemaining = Math.ceil(
        timeDifference / (1000 * 60 * 60 * 24)
    );

    return daysRemaining;
}

// Run when page loads
window.addEventListener('DOMContentLoaded', () => {

    // Display Greeting
    const greetingElement = document.getElementById('greeting-message');

    if (greetingElement) {
        greetingElement.textContent = showGreeting(ownerName);
    }

    // Resume Download Alert
    const resumeButton = document.getElementById('resume-btn');

    if (resumeButton) {

        resumeButton.addEventListener('click', () => {

            // Only show alert once
            if (!hasDownloadedResume) {

                // Bonus Challenge: Delay alert by 2 seconds
                setTimeout(() => {
                    alert('Your resume is downloaded successfully!');
                }, 2000);

                hasDownloadedResume = true;
            }
        });
    }

    // Deadline Calculation
    const remainingDays = daysUntilDeadline('2026-12-15');

    console.log('Days remaining until deadline:', remainingDays);

    const deadlineElement = document.getElementById('deadline-days');

    if (deadlineElement) {
        deadlineElement.textContent = remainingDays;
    }
});
