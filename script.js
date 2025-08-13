const theaterElement = document.querySelectorAll('seatStructure');
const totalAmountElement = document.getElementById('totalAmount');
const bookBtn = document.getElementById('bookBtn');

const rows = 5;
const seatsPerRow = 8;
let selectedSeats = [];

function createTheater() {
  for (let row = 1; row <= rows; row++) {
    for (let seat = 1; seat <= seatsPerRow; seat++) {
      const seatElement = document.createElement('seatsBlock');
      seatElement.classList.add('seat');
      seatElement.setAttribute('data-row', row);
      seatElement.setAttribute('data-seat', seat);
      seatElement.addEventListener('click', toggleSeat);
      theaterElement.appendChild(seatElement);
    }
  }
}

function toggleSeat() {
  const selectedSeat = this;
  selectedSeat.classList.toggle('selected');

  const row = selectedSeat.getAttribute('data-row');
  const seat = selectedSeat.getAttribute('data-seat');

  const seatIndex = selectedSeats.findIndex(s => s.row === row && s.seat === seat);

  if (seatIndex !== -1) {
    selectedSeats.splice(seatIndex, 1);
  } else {
    selectedSeats.push({ row, seat });
  }

  updateTotalAmount();
}

function updateTotalAmount() {
  const pricePerSeat = 10; // Set your seat price here
  const totalAmount = selectedSeats.length * pricePerSeat;
  totalAmountElement.textContent = totalAmount;
}

function bookSeats() {
  if (selectedSeats.length === 0) {
    alert('Please select at least one seat.');
  } else {
    alert(`Booked seats: ${JSON.stringify(selectedSeats)}`);
    // You can send the booked seats to your server for further processing
    // Here, we just display an alert with the selected seats.
    resetSeats();
  }
}

function resetSeats() {
  selectedSeats = [];
  const selectedElements = document.querySelectorAll('.seat.selected');
  selectedElements.forEach(element => element.classList.remove('selected'));
  updateTotalAmount();
}

createTheater();
