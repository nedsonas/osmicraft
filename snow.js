const snowContainer = document.createElement("div");
snowContainer.id = "snow-container";
snowContainer.setAttribute("aria-hidden", "true");
document.body.prepend(snowContainer);

const snowAmount = 100;

for (let i = 0; i < snowAmount; i++) {
    const snow = document.createElement("div");
    snow.className = "snowflake";

    const size = Math.random() * 8 + 2;
    const duration = Math.random() * 12 + 8;

    snow.style.width = size + "px";
    snow.style.height = size + "px";
    snow.style.left = Math.random() * 100 + "%";
    snow.style.opacity = Math.random() * 0.6 + 0.2;
    snow.style.animationDuration = duration + "s";
    snow.style.animationDelay = -Math.random() * duration + "s";

    snowContainer.appendChild(snow);
}