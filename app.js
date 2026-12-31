const plans = [
	{
		name: "Basic",
		monthlyPrice: 10,
		features: ["1 project", "Email support"],
		featured: false,
	},
	{
		name: "Pro",
		monthlyPrice: 25,
		features: ["10 projects", "Priority support"],
		featured: true,
	},
	{
		name: "Enterprise",
		monthlyPrice: 60,
		features: ["Unlimited projects", "Dedicated support"],
		featured: false,
	},
];

const html = plans
	.map(function (plan) {
		return `<div class="card ${plan.featured ? "featured" : ""}">
        <h2>${plan.name}</h2>
        <p class="price" data-monthly="${plan.monthlyPrice}">$${plan.monthlyPrice}</p>
        <p class="period">per month</p>
        <span class="badge">Save 2 months</span>
        <ul>
			${plan.features
				.map(function (feature) {
					return `<li>${feature}</li>`;
				})
				.join("")}
        </ul>
        <button type="button" class="choose">Choose ${plan.name}</button>
      </div>`;
	})
	.join("");

document.querySelector(".cards").innerHTML = html;

// Toggle class
const YEARLY_MULTIPLIER = 10;
const toggleButtons = document.querySelectorAll(".toggle button");
const prices = document.querySelectorAll(".card .price");
const periods = document.querySelectorAll(".card .period");
const badges = document.querySelectorAll(".card .badge");

toggleButtons.forEach(function (button) {
	button.addEventListener("click", function () {
		// Mark only the clicked button as active
		toggleButtons.forEach(function (btn) {
			btn.classList.toggle("active", btn === button);
		});

		// Update Cards
		const pricingMode = button.dataset.billing;

		const isYearly = pricingMode === "yearly";
		const multiplier = isYearly ? YEARLY_MULTIPLIER : 1;
		const label = isYearly ? "per year" : "per month";

		prices.forEach(function (price) {
			price.textContent = "$" + Number(price.dataset.monthly) * multiplier;
		});

		periods.forEach(function (period) {
			period.textContent = label;
		});

		badges.forEach(function (badge) {
			badge.classList.toggle("visible", isYearly);
		});
	});
});
