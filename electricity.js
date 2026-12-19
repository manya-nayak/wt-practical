// Electricity bill slabs. CHANGE these numbers to match your lab question.
// First 100 units  -> Rs 5 per unit
// Next 100 units   -> Rs 7 per unit
// Above 200 units  -> Rs 10 per unit
function calculateBill() {
    let name = document.getElementById("customerName").value.trim();
    let units = parseFloat(document.getElementById("units").value);
    let error = document.getElementById("error");
    let result = document.getElementById("result");

    error.textContent = "";
    result.style.display = "none";

    if (name === "") {
        error.textContent = "Please enter the customer name.";
        return;
    }
    if (isNaN(units) || units < 0) {
        error.textContent = "Please enter valid units consumed.";
        return;
    }

    let bill = 0;
    if (units <= 100) {
        bill = units * 5;
    } else if (units <= 200) {
        bill = 100 * 5 + (units - 100) * 7;
    } else {
        bill = 100 * 5 + 100 * 7 + (units - 200) * 10;
    }

    document.getElementById("displayName").textContent = name;
    document.getElementById("displayUnits").textContent = units;
    document.getElementById("billAmount").textContent = "₹" + bill.toFixed(2);
    result.style.display = "block";
}
