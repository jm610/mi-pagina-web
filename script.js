document.addEventListener("DOMContentLoaded", () => {
  // Contador de autos seleccionados
  let selectedCount = 0;
  const counterEl = document.getElementById('selectedCounter');
  counterEl.textContent = `Autos seleccionados: ${selectedCount}`;

  // Toast
  function showToast(message, type = "success") {
    const toastEl = document.getElementById('toast');
    const toastBody = document.getElementById('toastMessage');
    toastEl.className = "toast align-items-center border-0";
    toastEl.classList.add(type === "success" ? "text-bg-success" : "text-bg-danger");
    let icon = type === "success" ? "✅" : "❌";
    toastBody.innerHTML = `${icon} ${message}`;
    new bootstrap.Toast(toastEl).show();
  }

  // Setup card
  function setupCard(cardId, textId, extraId, selectBtnId, removeBtnId, price, title) {
    const card = document.getElementById(cardId);
    const text = document.getElementById(textId);
    const extra = document.getElementById(extraId);
    const selectBtn = document.getElementById(selectBtnId);
    const removeBtn = document.getElementById(removeBtnId);

    selectBtn.addEventListener('click', () => {
      if (!card.classList.contains('selected')) {
        card.classList.add('border','border-success','shadow','bg-light','selected');
        text.textContent = `¡${title} seleccionado ✅!`;
        extra.style.display = "block";
        selectedCount++;
        counterEl.textContent = `Autos seleccionados: ${selectedCount}`;
        showToast(`Has seleccionado: ${title}`, "success");
      }
    });

    removeBtn.addEventListener('click', () => {
      if (card.classList.contains('selected')) {
        card.classList.remove('border','border-success','shadow','bg-light','selected');
        text.textContent = `Precio: $${price}`;
        extra.style.display = "none";
        selectedCount--;
        counterEl.textContent = `Autos seleccionados: ${selectedCount}`;
        showToast(`Has retirado: ${title}`, "danger");
      }
    });
  }

  // Cards fijas
  setupCard('card1', 'text1', 'extra1', 'select1', 'remove1', 915727, 'Mclaren Senna');
  setupCard('card2', 'text2', 'extra2', 'select2', 'remove2', 1050000, 'Ferrari 488 Pista');
  setupCard('card3', 'text3', 'extra3', 'select3', 'remove3', 850000, 'Lamborghini Aventador');

  // Agregar cards dinámicas
  let counter = 4; // ahora empieza en 4 porque ya tienes 3 fijas
  const inputTitle = document.getElementById("imgTitle");
  const inputUrl = document.getElementById("imgUrl");
  const inputPrice = document.getElementById("imgPrice");
  const btnAdd = document.getElementById("btnAdd");
  const gallery = document.getElementById("gallery");

  btnAdd.addEventListener("click", () => {
    const title = inputTitle.value.trim();
    const url = inputUrl.value.trim();
    const price = inputPrice.value.trim();

    if (!title || !url || !price) {
      alert("Por favor ingresa título, URL y precio válido.");
      return;
    }

    const cardId = `card${counter}`;
    const textId = `text${counter}`;
    const extraId = `extra${counter}`;
    const selectBtnId = `select${counter}`;
    const removeBtnId = `remove${counter}`;

    const col = document.createElement("div");
    col.classList.add("col-md-4");
    col.innerHTML = `
      <div id="${cardId}" class="card">
        <img src="${url}" class="card-img-top" alt="${title}">
        <div class="card-body text-center">
          <h5 class="card-title">${title}</h5>
          <p id="${textId}" class="card-text">Precio: $${price}</p>
          <p id="${extraId}" class="card-text hidden-text">¡${title} seleccionado ✅!</p>
          <button id="${selectBtnId}" class="btn btn-primary">Seleccionar</button>
          <button id="${removeBtnId}" class="btn btn-danger">Retirar</button>
        </div>
      </div>
    `;

    gallery.appendChild(col);
    setupCard(cardId, textId, extraId, selectBtnId, removeBtnId, price, title);

    inputTitle.value = "";
    inputUrl.value = "";
    inputPrice.value = "";
    counter++;
  });
});
