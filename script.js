// Get the HTML elements by their IDs (so we can change them later)
let button = document.getElementById("scanBtn");
let status = document.getElementById("status");
let result = document.getElementById("result");

// A list of fun cyber identities to choose from
let cyberNames = [
  "Firewall Guardian",
  "Code Sentinel",
  "Encryption Knight",
  "Packet Whisperer",
  "Data Defender"
];

// When the button is clicked, this code will run
button.onclick = function () {
  // Step 1: change the message
  status.textContent = "Scanning your cyber identity...";

  // Step 2: hide the old result (if any)
  result.classList.add("hidden");

  // Step 3: wait for 3 seconds (3000 milliseconds)
  setTimeout(function () {
    // Step 4: choose a random name from the list above
    let randomIndex = Math.floor(Math.random() * cyberNames.length);
    let name = cyberNames[randomIndex];

    // Step 5: show the result
    status.textContent = "Scan complete ✅";
    result.textContent = "Your Cyber Identity: " + name;
    result.classList.remove("hidden");
  }, 3000); // 3000 means 3 seconds
};

