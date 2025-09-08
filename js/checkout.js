document.addEventListener('DOMContentLoaded', () => {
  const orderSummary = document.getElementById('order-summary');
  const proceedBtn = document.getElementById('proceed-to-payment-btn');
  const contactModalEl = document.getElementById('contactModal');
  const contactForm = document.getElementById('contact-form');

  // Example order data - replace with your real data or localStorage
  const orderData = {
    movie: 'Avengers: Endgame',
    showtime: '10:00 AM',
    theater: 'AMC Empire 25',
    seats: ['A1', 'A2'],
    tickets: 2,
    ticketPrice: 10,
    snacks: [
      { name: 'Popcorn (Large)', qty: 1, price: 5 },
      { name: 'Soda (Large)', qty: 2, price: 3 }
    ]
  };

  function renderOrderSummary() {
    let total = orderData.tickets * orderData.ticketPrice;
    let html = `
      Movie: ${orderData.movie}<br>
      Showtime: ${orderData.showtime}<br>
      Theater: ${orderData.theater}<br>
      Seats: ${orderData.seats.join(', ')}<br>
      Tickets: ${orderData.tickets} x $${orderData.ticketPrice} = $${orderData.tickets * orderData.ticketPrice}<br>
      Snacks:<br>
    `;

    if (orderData.snacks.length === 0) {
      html += 'None<br>';
    } else {
      orderData.snacks.forEach(snack => {
        const snackTotal = snack.qty * snack.price;
        html += `- ${snack.name} (x${snack.qty}): $${snackTotal}<br>`;
        total += snackTotal;
      });
    }

    html += `<strong>Total: $${total}</strong>`;
    orderSummary.innerHTML = html;
  }

  renderOrderSummary();

  proceedBtn.addEventListener('click', () => {
    const modal = new bootstrap.Modal(contactModalEl);
    modal.show();
  });

  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    // You can add form validation or submission logic here
    alert('Form submitted!');

    // Close modal
    const modal = bootstrap.Modal.getInstance(contactModalEl);
    modal.hide();

    // Redirect or show confirmation page
    window.location.href = 'confirmation.html';
  });
});
