/* =========================================
   WSPL HOSTING - COMPLETE JAVASCRIPT
========================================= */


/* 1. HOSTING PLAN PRICES */

const prices = {
    starter: {
        monthly: 199,
        yearly: 1990
    },

    business: {
        monthly: 499,
        yearly: 4990
    },

    pro: {
        monthly: 999,
        yearly: 9990
    }
};


/* 2. SELECT HTML ELEMENTS */

// Billing buttons
const monthlyBtn = document.querySelector("#monthly-btn");
const yearlyBtn = document.querySelector("#yearly-btn");

// Pricing elements
const priceElements = document.querySelectorAll(".price");
const billingNotes = document.querySelectorAll(".billing-note");

// Promo elements
const promoInput = document.querySelector("#promo-code");
const applyBtn = document.querySelector("#apply-promo");
const message = document.querySelector("#message");

// Plan selection buttons
const planButtons = document.querySelectorAll(".select-plan");

// Calculator elements
const priceInput = document.querySelector("#price");
const monthsInput = document.querySelector("#months");
const serversInput = document.querySelector("#servers");
const calculateBtn = document.querySelector("#calculate");

const subtotalEl = document.querySelector("#subtotal");
const gstEl = document.querySelector("#gst");
const totalEl = document.querySelector("#total");
const calculatorMessage = document.querySelector("#calculator-message");


/* 3. APPLICATION VARIABLES */

let isYearly = false;
let selectedPlan = "starter";
let discountApplied = false;


/* 4. FORMAT CURRENCY */

function formatCurrency(amount) {

    return "₹" + amount.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}


/* 5. UPDATE PRICING */

function updatePrices() {

    priceElements.forEach(function (element) {

        const plan = element.dataset.plan;

        let amount = isYearly
            ? prices[plan].yearly
            : prices[plan].monthly;


        // Apply discount only to selected eligible plan

        if (
            discountApplied &&
            isYearly === true &&
            plan === selectedPlan &&
            (plan === "business" || plan === "pro")
        ) {

            amount = amount * 0.9;

        }


        element.textContent =
            formatCurrency(amount) +
            (isYearly ? " / year" : " / month");

    });


    // Update billing notes

    billingNotes.forEach(function (note) {

        note.textContent = isYearly
            ? "Billed yearly"
            : "Billed monthly";

    });

}


/* 6. MONTHLY BILLING */

monthlyBtn.addEventListener("click", function () {

    isYearly = false;
    discountApplied = false;

    monthlyBtn.classList.add("active");
    yearlyBtn.classList.remove("active");

    updatePrices();

    message.textContent =
        "Monthly billing selected.";

});


/* 7. YEARLY BILLING */

yearlyBtn.addEventListener("click", function () {

    isYearly = true;
    discountApplied = false;

    yearlyBtn.classList.add("active");
    monthlyBtn.classList.remove("active");

    updatePrices();

    message.textContent =
        "Yearly billing selected. WSPL10 gives 10% off Business or Pro.";

});


/* 8. SELECT HOSTING PLAN */

planButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        selectedPlan = button.dataset.selectPlan;

        // Update calculator with selected plan's monthly price

        priceInput.value = prices[selectedPlan].monthly;

        // Require promo to be applied again after changing plan

        discountApplied = false;

        updatePrices();

        message.textContent =
            selectedPlan.charAt(0).toUpperCase() +
            selectedPlan.slice(1) +
            " plan selected. You can calculate its hosting cost below.";

        // Scroll to calculator

        document.querySelector("#calculator").scrollIntoView({
            behavior: "smooth"
        });

    });

});


/* 9. APPLY PROMO CODE */

applyBtn.addEventListener("click", function () {

    const code = promoInput.value.trim().toUpperCase();

    discountApplied = false;


    if (code !== "WSPL10") {

        message.textContent =
            "Invalid promo code. Please enter WSPL10.";

    } else if (isYearly === false) {

        message.textContent =
            "Valid code! Please select yearly billing to use this offer.";

    } else if (
        selectedPlan !== "business" &&
        selectedPlan !== "pro"
    ) {

        message.textContent =
            "WSPL10 is valid, but the discount is available only on Business or Pro yearly plans.";

    } else {

        discountApplied = true;

        message.textContent =
            "Success! 10% discount applied to your " +
            selectedPlan +
            " yearly plan.";

    }


    updatePrices();

});


/* 10. SERVER PLAN CALCULATOR */

function calculateTotal() {

    const price = Number(priceInput.value);
    const months = Number(monthsInput.value);
    const servers = Number(serversInput.value);


    // Validate inputs

    if (
        priceInput.value.trim() === "" ||
        monthsInput.value.trim() === "" ||
        serversInput.value.trim() === "" ||
        !Number.isFinite(price) ||
        !Number.isFinite(months) ||
        !Number.isFinite(servers) ||
        price < 0 ||
        months < 1 ||
        servers < 1 ||
        !Number.isInteger(months) ||
        !Number.isInteger(servers)
    ) {

        calculatorMessage.textContent =
            "Please enter a valid price, months and server count.";

        return;

    }


    // Calculate subtotal

    const subtotal = price * months * servers;


    // Calculate 18% GST

    const gst = subtotal * 0.18;


    // Calculate grand total

    const total = subtotal + gst;


    // Display results

    subtotalEl.textContent = formatCurrency(subtotal);

    gstEl.textContent = formatCurrency(gst);

    totalEl.textContent = formatCurrency(total);


    calculatorMessage.textContent =
        "Calculation completed successfully!";

}


/* 11. CALCULATE BUTTON */

calculateBtn.addEventListener("click", calculateTotal);


/* 12. INITIAL DISPLAY */

updatePrices();

calculateTotal();

/* =================================
   CONTACT SALES FORM VALIDATION
================================= */

const salesForm = document.getElementById("sales-form");

if (salesForm) {

    const salesFields = {
        name: document.getElementById("sales-name"),
        company: document.getElementById("sales-company"),
        email: document.getElementById("sales-email"),
        phone: document.getElementById("sales-phone"),
        plan: document.getElementById("sales-plan"),
        message: document.getElementById("sales-message")
    };

    const salesSuccess = document.getElementById("sales-success");

    // Get the validation error for each field
    function getSalesFieldError(fieldName, value) {

        if (value === "") {
            return "This field is required.";
        }

        if (fieldName === "email") {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(value)) {
                return "Please enter a valid email address.";
            }
        }

        if (fieldName === "phone") {
            const phonePattern = /^\d{10}$/;

            if (!phonePattern.test(value)) {
                return "Phone number must contain exactly 10 digits.";
            }
        }

        return "";
    }

    // Validate one field
    function validateSalesField(fieldName) {

        const field = salesFields[fieldName];
        const errorElement = document.getElementById(
            `sales-${fieldName}-error`
        );

        const value = field.value.trim();
        const errorMessage = getSalesFieldError(fieldName, value);

        errorElement.textContent = errorMessage;

        if (errorMessage !== "") {
            field.classList.add("invalid");
            field.setAttribute("aria-invalid", "true");
            return false;
        }

        field.classList.remove("invalid");
        field.removeAttribute("aria-invalid");

        return true;
    }

    // Validate fields as the user types or changes a selection
    Object.keys(salesFields).forEach(function (fieldName) {

        const field = salesFields[fieldName];

        field.addEventListener("input", function () {
            validateSalesField(fieldName);
            salesSuccess.textContent = "";
        });

        field.addEventListener("change", function () {
            validateSalesField(fieldName);
            salesSuccess.textContent = "";
        });

    });

    // Handle form submission
    salesForm.addEventListener("submit", function (event) {

        event.preventDefault();

        salesSuccess.textContent = "";

        let isFormValid = true;
        let firstInvalidField = null;

        // Validate every field before submission
        Object.keys(salesFields).forEach(function (fieldName) {

            const isValid = validateSalesField(fieldName);

            if (!isValid) {
                isFormValid = false;

                if (!firstInvalidField) {
                    firstInvalidField = salesFields[fieldName];
                }
            }

        });

        // Stop if any field is invalid
        if (!isFormValid) {
            firstInvalidField.focus();
            return;
        }

        // Show success message
        salesSuccess.textContent =
            "Thank you! Your sales enquiry has been submitted successfully.";

        // Reset the form after successful validation
        salesForm.reset();

        // Clear validation styles and error messages
        Object.keys(salesFields).forEach(function (fieldName) {

            const field = salesFields[fieldName];

            field.classList.remove("invalid");
            field.removeAttribute("aria-invalid");

            document.getElementById(
                `sales-${fieldName}-error`
            ).textContent = "";

        });

    });

}