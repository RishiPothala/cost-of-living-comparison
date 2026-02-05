// Get DOM elements
const city1Select = document.getElementById("city1");
const city2Select = document.getElementById("city2");
const tableBody = document.querySelector("#comparisonTable tbody");

const city1Name = document.getElementById("city1Name");
const city2Name = document.getElementById("city2Name");

// Get city list from local DB
const cities = Object.keys(cityData);

// Cost categories (must match data.js keys)
const categories = [
  "rent",
  "food",
  "transport",
  "medical",
  "utilities",
  "gym",
  "entertainment",
  "hotel"
];


cities.forEach(city => {
  const option = document.createElement("option");
  option.value = city;
  option.textContent = city;
  city1Select.appendChild(option);
});

/* --------------------------------
   Event Listeners
-------------------------------- */
city1Select.addEventListener("change", onCity1Change);
city2Select.addEventListener("change", compareCities);

/* --------------------------------
   Handle City 1 Selection
-------------------------------- */
function onCity1Change() {
  const selectedCity1 = city1Select.value;

  // Reset City 2 dropdown
  city2Select.innerHTML =
    `<option value="" disabled selected hidden>Select City</option>`;

  // Clear table
  tableBody.innerHTML = `
    <tr class="empty-state">
      <td colspan="3">Select two cities to see the comparison 📊</td>
    </tr>
  `;

  // Populate City 2 excluding City 1
  cities.forEach(city => {
    if (city !== selectedCity1) {
      const option = document.createElement("option");
      option.value = city;
      option.textContent = city;
      city2Select.appendChild(option);
    }
  });
}

/* --------------------------------
   Compare Cities & Render Table
-------------------------------- */
function compareCities() {
  const city1 = city1Select.value;
  const city2 = city2Select.value;

  if (!city1 || !city2) return;

  city1Name.textContent = city1;
  city2Name.textContent = city2;

  tableBody.innerHTML = "";

  let totalCity1 = 0;
  let totalCity2 = 0;

  // Render category rows
  categories.forEach(category => {
    const cost1 = cityData[city1][category];
    const cost2 = cityData[city2][category];

    totalCity1 += cost1;
    totalCity2 += cost2;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${capitalize(category)}</td>
      <td>₹${format(cost1)}</td>
      <td>₹${format(cost2)}</td>
    `;
    tableBody.appendChild(row);
  });

  // Render total row
  const totalRow = document.createElement("tr");
  totalRow.style.fontWeight = "bold";
  totalRow.style.background = "#eef2ff";

  totalRow.innerHTML = `
    <td>Total Monthly Cost</td>
    <td>₹${format(totalCity1)}</td>
    <td>₹${format(totalCity2)}</td>
  `;

  tableBody.appendChild(totalRow);
}

/* --------------------------------
   Utility Functions
-------------------------------- */
function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function format(number) {
  return number.toLocaleString("en-IN");
}
