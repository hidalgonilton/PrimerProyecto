document.getElementById('quote-form').addEventListener('submit', function(event) {
  event.preventDefault();
  this.reset();
  document.getElementById('message').style.display = 'block';
});
