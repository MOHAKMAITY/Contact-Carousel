const stack = document.querySelector("#stack");
const upBtn = document.querySelector("#upBtn");
const downBtn = document.querySelector("#downBtn");
const addBtn = document.querySelector("#addBtn");
const formContainer = document.querySelector("#formContainer");
const closeBtn = document.querySelector("#closeBtn");
const form = document.querySelector("#form");

let contacts = JSON.parse(localStorage.getItem("tasks")) || [];

function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(contacts));
}

function showCards() {
  stack.innerHTML = "";

  contacts.forEach(function (contact) {
    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
                    <img src="${contact.imageUrl}" alt="Contact">

                    <h2>${contact.fullName}</h2>

                    <p>Home: ${contact.homeTown}</p>

                    <p>Purpose: ${contact.purpose}</p>

                    <p>Category: ${contact.category}</p>
                `;

    stack.appendChild(card);
  });

  updateStack();
}

function updateStack() {
  const cards = document.querySelectorAll(".stack .card");

  cards.forEach(function (card, i) {
    card.style.zIndex = cards.length - i;

    card.style.transform = `translateY(${i * 10}px) scale(${1 - i * 0.04})`;

    card.style.opacity = i < 3 ? 1 : 0;

    card.style.pointerEvents = i === 0 ? "auto" : "none";
  });
}

upBtn.addEventListener("click", function () {
  let lastChild = stack.lastElementChild;

  if (lastChild) {
    stack.insertBefore(lastChild, stack.firstElementChild);

    updateStack();
  }
});

downBtn.addEventListener("click", function () {
  let firstChild = stack.firstElementChild;

  if (firstChild) {
    stack.appendChild(firstChild);

    updateStack();
  }
});

addBtn.addEventListener("click", function () {
  formContainer.style.display = "flex";
});

closeBtn.addEventListener("click", function () {
  formContainer.style.display = "none";
});

form.addEventListener("submit", function (evt) {
  evt.preventDefault();

  const imageUrl = document.querySelector("#imageUrl").value.trim();

  const fullName = document.querySelector("#fullName").value.trim();

  const homeTown = document.querySelector("#homeTown").value.trim();

  const purpose = document.querySelector("#purpose").value.trim();

  if (!imageUrl || !fullName || !homeTown || !purpose) {
    alert("Please fill in all fields.");

    return;
  }

  const categoryRadios = document.querySelectorAll('input[name="category"]');

  let selected = null;

  categoryRadios.forEach(function (cat) {
    if (cat.checked) {
      selected = cat.value;
    }
  });

  if (!selected) {
    alert("Please select a category.");

    return;
  }

  contacts.push({
    imageUrl: imageUrl,

    fullName: fullName,

    homeTown: homeTown,

    purpose: purpose,

    category: selected,
  });

  saveToLocalStorage();

  showCards();

  form.reset();

  formContainer.style.display = "none";
});

showCards();