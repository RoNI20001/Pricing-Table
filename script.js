  //   const toggle = document.getElementById("toggle");
  //   const bg = document.getElementById("toggle-bg");
  //   const monthly = document.getElementById("monthly");
  //   const yearly = document.getElementById("yearly");
  //   // 
  // const priceEl = document.getElementById("price");
  // const periodEl = document.getElementById("period");

  //   let isMonthly = true;
    
  //   toggle.addEventListener("click", () => {
  //     if (isMonthly) {
  //       bg.style.left = "calc(50% - 5px)";
  //       monthly.classList.remove("active");
  //       yearly.classList.add("active");
  //        priceEl.textContent = "350";
  //        periodEl.textContent = "/Year";
  //     } else {
  //       bg.style.left = "5px";
  //       yearly.classList.remove("active");
  //       monthly.classList.add("active");
  //        priceEl.textContent = "350";
  //        periodEl.textContent = "/Year";
  //     }
  //     isMonthly = !isMonthly;
  //   });

const toggle = document.getElementById("toggle");
const bg = document.getElementById("toggle-bg");
const monthly = document.getElementById("monthly");
const yearly = document.getElementById("yearly");

const priceEl = document.getElementById("price");
const periodEl = document.getElementById("period");
const priceEl1 = document.getElementById("price1");
const periodEl1 = document.getElementById("period1");
const priceEl2 = document.getElementById("price2");
const periodEl2 = document.getElementById("period2");

let isMonthly = true;
let isAnimating = false; // prevent rapid double clicks

toggle.addEventListener("click", () => {
  if (isAnimating) return; // ignore if animation still running
  isAnimating = true;

  if (isMonthly) {
    bg.style.left = "calc(50% - 5px)";
    monthly.classList.remove("active");
    yearly.classList.add("active");

    priceEl.textContent = "350";
    periodEl.textContent = "/Year";
    priceEl1.textContent = "850";
    periodEl1.textContent = "/Year";
    priceEl2.textContent = "950";
    periodEl2.textContent = "/Year";
  } else {
    bg.style.left = "5px";
    yearly.classList.remove("active");
    monthly.classList.add("active");

    priceEl.textContent = "35";
    periodEl.textContent = "/Month";
    priceEl1.textContent = "84";
    periodEl1.textContent = "/Month";
    priceEl2.textContent = "95";
    periodEl2.textContent = "/Month";
  }

  isMonthly = !isMonthly;

  // allow next click after animation ends
  setTimeout(() => {
    isAnimating = false;
  }, 300); // matches CSS transition time
});

  