let mode = "monthly";
const YEARLY_MULTIPLIER = 10;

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
function render() {
	const isYearly = mode === "yearly";
	const cardsHTML = plans
		.map(function (plan) {
			return `<div class="card ${plan.featured ? "featured" : ""}">
			<h2>${plan.name}</h2>
			<p class="price">$${isYearly ? plan.monthlyPrice * YEARLY_MULTIPLIER : plan.monthlyPrice}</p>
			<p class="period">per ${isYearly ? "year" : "month"}</p>
			<span class="badge ${isYearly ? "visible" : ""}">Save 2 months</span>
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

	document.querySelector(".cards").innerHTML = cardsHTML;
}
render();

// Toggle class
const toggleButtons = document.querySelectorAll(".toggle button");

toggleButtons.forEach(function (button) {
	button.addEventListener("click", function () {
		// Mark only the clicked button as active
		toggleButtons.forEach(function (btn) {
			btn.classList.toggle("active", btn === button);
		});
		mode = button.dataset.billing;
		render();
	});
});
