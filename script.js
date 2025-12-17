// Dark Mode Toggle
document.addEventListener('DOMContentLoaded', function() {
  
  // Dark Mode Button
  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function() {
      document.body.classList.toggle('dark-mode');
      
      // Save preference to localStorage
      const isDarkMode = document.body.classList.contains('dark-mode');
      localStorage.setItem('darkMode', isDarkMode);
      
      // Update button text
      themeBtn.textContent = isDarkMode ? 'Toggle Light Mode' : 'Toggle Dark Mode';
    });
    
    // Load saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
      document.body.classList.add('dark-mode');
      themeBtn.textContent = 'Toggle Light Mode';
    }
  }
  
  // Edit Job Title Button
  const editJobBtn = document.getElementById('editJobBtn');
  const jobTitle = document.getElementById('jobTitle');
  if (editJobBtn && jobTitle) {
    editJobBtn.addEventListener('click', function() {
      const currentText = jobTitle.textContent;
      const newText = prompt('Edit your job title:', currentText);
      
      if (newText !== null && newText.trim() !== '') {
        jobTitle.textContent = newText;
      }
    });
  }
  
  // Toggle Skills Visibility
  const toggleSkillsBtn = document.getElementById('toggleSkillsBtn');
  const skillsSection = document.getElementById('skillsSection');
  let skillsVisible = true;
  
  if (toggleSkillsBtn && skillsSection) {
    toggleSkillsBtn.addEventListener('click', function() {
      skillsVisible = !skillsVisible;
      
      if (skillsVisible) {
        skillsSection.style.display = 'block';
        toggleSkillsBtn.textContent = 'Hide Skills';
      } else {
        skillsSection.style.display = 'none';
        toggleSkillsBtn.textContent = 'Show Skills';
      }
    });
  }
  
});

// F. Automatically Display Today's Date in Footer
const dateDisplay = document.getElementById('dateDisplay');

if (dateDisplay) {
  const today = new Date();
  dateDisplay.textContent = "Today's date: " + today.toDateString();
}

// G. Greeting based on timezone and time of day
function setGreeting() {
  const greetingDiv = document.getElementById("Greeting");

  // Get local time
  const now = new Date();
  const hours = now.getHours();
  let greetingMessage = "";

  if (hours >= 5 && hours < 12) {
    greetingMessage = "Good Morning! Sun is rising, get up! ";
  } else if (hours >= 12 && hours < 18) {
    greetingMessage = "Good Afternoon! Let's continue our agenda! ";
  } else if (hours >= 18 && hours < 22) {
    greetingMessage = "Good Evening! Time to go to the bed. ";
  } else {
    greetingMessage = "Good Night! Have a sweet dreams.";
  }

  greetingDiv.textContent = greetingMessage;
}

// Run greeting when page loads
window.onload = setGreeting;

// H. Date and Time
const displayElement = document.getElementById("currentDateTime");

// Function to update the date and time
function updateDateTime() {
  const now = new Date(); // Create a new Date object
  const dateTimeString = now.toLocaleString(); // Convert to a localized string

  // Update the innerHTML of the display element
  displayElement.innerHTML = dateTimeString;
}

// Call the function once to display the initial time
updateDateTime();

// Optionally, update the time every second for a live clock effect
setInterval(updateDateTime, 1000); // Update every 1000 milliseconds (1 second)
