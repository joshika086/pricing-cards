
// Get the monthly and yearly buttons
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

// Get all pricing amounts
const prices = document.querySelectorAll(".amount");

// Get all billing period labels
const units = document.querySelectorAll(".unit");


// Function to change the billing period
function setBillingPeriod(period) {

    // Update all prices
    prices.forEach(function(price) {

        price.textContent = price.dataset[period];

    });


    // Update billing labels
    units.forEach(function(unit) {

        if (period === "monthly") {
            unit.textContent = "/ month";
        } 
        else {
            unit.textContent = "/ year";
        }

    });


    // Update active button styles
    monthlyButton.classList.toggle(
        "active", period === "monthly"
    );

    yearlyButton.classList.toggle(
        "active", period === "yearly"
    );


    // Update accessibility attributes
    monthlyButton.setAttribute(
        "aria-pressed", String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed", String(period === "yearly")
    );

}


// When Monthly button is clicked
monthlyButton.addEventListener("click", function() {

    setBillingPeriod("monthly");

});


// When Yearly button is clicked
yearlyButton.addEventListener("click", function() {

    setBillingPeriod("yearly");

});


// Show monthly prices when website opens
setBillingPeriod("monthly");
