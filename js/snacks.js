document.addEventListener('DOMContentLoaded', () => {
  // Redirect to login if not logged in (optional)
  if (!localStorage.getItem('loggedInUser ')) {
    
    window.location.href = 'index.html';
    return;
  }

  let selectedSnacks = [];

  // Handle "Add" button clicks
  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
      const cardBody = button.closest('.card-body');
      const qtyInput = cardBody.querySelector('.snack-qty');
      const qty = parseInt(qtyInput.value);
      const name = qtyInput.dataset.name;
      const price = parseFloat(qtyInput.dataset.price);

      if (qty > 0) {
        // Check if snack already in cart
        const existing = selectedSnacks.find(item => item.name === name);
        if (existing) {
          existing.qty += qty;
        } else {
          selectedSnacks.push({ name, qty, price });
        }
        alert(`${qty} x ${name} added to cart.`);
        qtyInput.value = 0; // reset input
      } else {
        alert('Please enter a quantity greater than 0.');
      }
    });
  });


  

  // Handle "Skip Snacks & Proceed to Checkout" button
  document.getElementById('skip-snacks-btn').addEventListener('click', () => {
    // Save selected snacks to localStorage
    localStorage.getItem('selectedSnacks', JSON.stringify(selectedSnacks));
    // Redirect to checkout page
    window.location.href = 'checkout.html';
  });
});