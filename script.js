document.addEventListener("DOMContentLoaded", function() {

  const bookingForm = document.getElementById("bookingForm");

  bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const destination = document.getElementById("destination").value;
    const date = document.getElementById("travelDate").value;

    const message = document.getElementById("bookingMessage");

    message.textContent =
      "Thank you, " + name +
      "! Your travel enquiry for " + destination +
      " on " + date +
      " has been submitted successfully.";

    bookingForm.reset();
  });

});