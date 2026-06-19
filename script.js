let storeName = "Ouru Superstores";

console.log(storeName);
function showMessage() {
    alert("Thank you for contacting Ouru Superstores!");
}
function showProducts() {
    alert("We stock Cement, Mabati, Paints, Water Tanks and Hardware Tools.");
}
function searchProducts() {

    let searchTerm =
        document.getElementById("searchInput").value;

    alert("Searching for: " + searchTerm);
}
function showOffers() {
    alert("Today's offers include Cement, Mabati and Paint discounts!");
}
if (searchTerm === "cement") {
   // code here
}
function calculateCost() {

    let bags =
        document.getElementById("bags").value;

    let pricePerBag = 975;

    let total = bags * pricePerBag;

    document.getElementById("result").innerHTML =
        "Total Cost: KES " + total;
}
let vat = total * 0.16;
let finalTotal = total + vat;