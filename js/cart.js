var PHONE = "233248740994";
var cart = [];

function render() {
  var list = document.getElementById("cart-items");
  var total = 0;
  list.innerHTML = "";

  cart.forEach(function (item, index) {
    total += item.price * item.qty;
    var li = document.createElement("li");
    li.textContent = item.name + " x" + item.qty + " = GH₵ " + (item.price * item.qty) + " ";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "link-btn";
    btn.textContent = "Remove";
    btn.setAttribute("aria-label", "Remove " + item.name);
    btn.addEventListener("click", function () {
      cart.splice(index, 1);
      render();
    });
    li.appendChild(btn);
    list.appendChild(li);
  });

  var empty = cart.length === 0;
  document.getElementById("cart-empty").hidden = !empty;
  document.getElementById("cart-total").textContent = empty ? "" : "Total: GH₵ " + total;
  document.getElementById("clear-btn").hidden = empty;

  var link = document.getElementById("order-link");
  link.hidden = empty;
  if (!empty) {
    var message = "Hello Godfred's Provisions, I would like to order:\n";
    cart.forEach(function (item) {
      message += "- " + item.name + " x" + item.qty + " (GHS " + (item.price * item.qty) + ")\n";
    });
    message += "Total: GHS " + total;
    link.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message);
  }
}

function addItem(name, price) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].name === name) {
      cart[i].qty += 1;
      render();
      return;
    }
  }
  cart.push({ name: name, price: price, qty: 1 });
  render();
}

document.querySelectorAll(".add-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    var product = button.closest(".product");
    addItem(product.dataset.name, Number(product.dataset.price));
  });
});

document.getElementById("clear-btn").addEventListener("click", function () {
  cart = [];
  render();
});

render();