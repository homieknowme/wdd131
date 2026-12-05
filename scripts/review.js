const currentYear = new Date().getFullYear();
document.querySelector("#currentyear").textContent = currentYear;

document.getElementById("lastModified").textContent = document.lastModified;

const params = new URLSearchParams(window.location.search);

const product = params.get("product");
const rating = params.get("rating");
const installDate = params.get("installDate");

const reviewCountDisplay = document.querySelector("#reviewCount");
const main = document.querySelector("main");

if (product && rating && installDate) {

    let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

    reviewCount++;

    localStorage.setItem("reviewCount", reviewCount);

    reviewCountDisplay.textContent = reviewCount;

} else {
    main.innerHTML = `
        <h2>No Review Submitted</h2>
        <p>Please complete the review form first.</p>
        <a href="form.html">Return to the form</a>
    `;
}