// Shopping cart interactions:
// - increment/decrement quantity
// - delete item
// - like item (heart color toggle)
// - recompute total price after every change

document.addEventListener("DOMContentLoaded", () => {
  const cartContainer =
    document.querySelector(".list-products") ||
    document.querySelector(".cart-items") ||
    document;

  function parsePrice(rawValue) {
    const cleaned = String(rawValue).replace(/[^0-9.-]/g, "");
    const parsed = Number.parseFloat(cleaned);
    return Number.isNaN(parsed) ? 0 : parsed;
  }

  function getItemElement(fromButton) {
    return fromButton.closest(".card-body") || fromButton.closest(".card");
  }

  function getQuantityElement(itemEl) {
    return itemEl?.querySelector(".quantity");
  }

  function getUnitPrice(itemEl) {
    const unitPriceEl = itemEl?.querySelector(".unit-price");
    return parsePrice(unitPriceEl?.textContent ?? 0);
  }

  function updateTotal() {
    const itemBodies = document.querySelectorAll(".card-body");
    let total = 0;

    itemBodies.forEach((itemEl) => {
      const qtyEl = getQuantityElement(itemEl);
      const qty = Number.parseInt(qtyEl?.textContent ?? "0", 10) || 0;
      const unitPrice = getUnitPrice(itemEl);
      total += qty * unitPrice;
    });

    const totalEl =
      document.querySelector(".total") ||
      document.querySelector(".total-price") ||
      document.getElementById("total");

    if (totalEl) {
      totalEl.textContent = `${total} $`;
    }
  }

  cartContainer.addEventListener("click", (event) => {
    const plusBtn = event.target.closest(".fa-plus-circle, .plus-btn");
    if (plusBtn) {
      const itemEl = getItemElement(plusBtn);
      const qtyEl = getQuantityElement(itemEl);
      const currentQty = Number.parseInt(qtyEl?.textContent ?? "0", 10) || 0;
      if (qtyEl) qtyEl.textContent = String(currentQty + 1);
      updateTotal();
      return;
    }

    const minusBtn = event.target.closest(".fa-minus-circle, .minus-btn");
    if (minusBtn) {
      const itemEl = getItemElement(minusBtn);
      const qtyEl = getQuantityElement(itemEl);
      const currentQty = Number.parseInt(qtyEl?.textContent ?? "0", 10) || 0;
      if (qtyEl && currentQty > 0) {
        qtyEl.textContent = String(currentQty - 1);
      }
      updateTotal();
      return;
    }

    const deleteBtn = event.target.closest(".fa-trash-alt, .delete-btn");
    if (deleteBtn) {
      const card = deleteBtn.closest(".card");
      if (card) {
        card.remove();
      } else {
        const itemEl = getItemElement(deleteBtn);
        itemEl?.remove();
      }
      updateTotal();
      return;
    }

    const likeBtn = event.target.closest(".fa-heart, .like-btn");
    if (likeBtn) {
      likeBtn.classList.toggle("liked");
      // Fallback inline style if stylesheet does not define .liked
      likeBtn.style.color = likeBtn.classList.contains("liked") ? "red" : "";
    }
  });

  updateTotal();
});
