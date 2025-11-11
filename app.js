const btn_confirm = document.querySelector("#btn-confirm");
const btn_cancel = document.querySelector("#btn-cancel");
const btn_increase = document.querySelector("#btn-increase");
const btn_decrease = document.querySelector("#btn-decrease");
const btn_close = document.querySelector(".btn-close");
const card = document.querySelector(".card");
let seat_counter = document.querySelector(".seat-counter");
let seat_total = document.querySelector(".total");
let counter = 0;
const seat_price = 10;

function get_seat_price(price, num_seats) {
  return price * num_seats;
}

function reset_counter() {
  counter = 0;
  seat_counter.textContent = counter;
  seat_total.textContent = counter;
}

function handle_counter_change() {
  seat_counter.textContent = counter;
  seat_total.textContent = get_seat_price(seat_price, counter);
}

btn_confirm.addEventListener("click", (e) => {
  if (counter === 0) return;
  alert(
    `Thank you for your purchase of $${get_seat_price(seat_price, counter)}!
         Your ${counter} ticket${counter > 1 ? "s" : ""} will arrive shortly   
        `
  );
  reset_counter();
});

// reset counter
btn_cancel.addEventListener("click", (e) => {
  reset_counter();
});

// increase seat
btn_increase.addEventListener("click", (e) => {
  counter++;
  handle_counter_change();
});

// decrease seat
btn_decrease.addEventListener("click", (e) => {
  if (counter === 0) return;
  counter--;
  handle_counter_change();
});

btn_close.addEventListener("click", (e) => {
  card.style.display = "none";
  setTimeout(() => {
    card.style.display = "block";
  }, 1000);
});
