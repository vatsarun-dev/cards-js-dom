const obj = [
  {
    productName: "Amul Milk",
    itemId: 101,
    quantity: 20,
    category: "Food",
    price: 30
  },
  {
    productName: "Galaxy M14",
    itemId: 102,
    quantity: 5,
    category: "Mobile",
    price: 13999
  },
  {
    productName: "Pressure Cooker",
    itemId: 103,
    quantity: 8,
    category: "Kitchen",
    price: 2500
  },
  {
    productName: "LED Bulb",
    itemId: 104,
    quantity: 15,
    category: "Home Appliances",
    price: 199
  },
  {
    productName: "Headphones",
    itemId: 105,
    quantity: 12,
    category: "Electronics",
    price: 1499
  }
];

let editIndex = -1;
const container = document.querySelector(".container2");
const form = document.querySelector("form");
const submitBtn = form.querySelector("button[type='submit']");

function renderData() {
  let sum = "";

  obj.forEach((e, id) => {
    sum += `<div class="items"><h1>Product Name: <span>${e.productName}</span></h1>
              <h3>Quantity: <span>${e.quantity}</span></h3>
              <h3>Category: <span>${e.category}</span></h3>
              <h3>Price: <span>&#8377;${e.price}</span></h3>
              <h3>Item ID: <span>${e.itemId}</span></h3>
              <div class="btn">
                <button id="${id}" type="button">Edit</button>
                <button id="${id}" type="button">Remove</button>
              </div></div>`;
  });

  container.innerHTML = sum || "<p>No inventory items yet. Add your first item above.</p>";
}

renderData();

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const ob = {
    productName: e.target[0].value,
    itemId: Number(e.target[1].value),
    quantity: Number(e.target[2].value),
    category: e.target[3].value,
    price: Number(e.target[4].value)
  };

  if (editIndex === -1) {
    obj.push(ob);
  } else {
    obj[editIndex] = ob;
    editIndex = -1;
    submitBtn.textContent = "Add Item";
  }

  form.reset();
  renderData();
});

container.addEventListener("click", (e) => {
  if (e.target.id && e.target.innerHTML === "Remove") {
    obj.splice(Number(e.target.id), 1);
    renderData();
  }

  if (e.target.id && e.target.innerHTML === "Edit") {
    editIndex = Number(e.target.id);
    const selected = obj[editIndex];
    form[0].value = selected.productName;
    form[1].value = selected.itemId;
    form[2].value = selected.quantity;
    form[3].value = selected.category;
    form[4].value = selected.price;
    submitBtn.textContent = "Update Item";
  }
});
