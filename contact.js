const button = document.getElementById('button');
const name = document.getElementById('name');
const email = document.getElementById('email');
const textarea = document.getElementById('textarea');
const messageError = document.getElementById('messageError');
  
button.addEventListener('click', function() {
  if (!textarea.value.trim()) {
    messageError.textContent = 'Fill the message box.';
    messageError.style.color = 'rgb(14, 32, 37)';
    return;
  }

  window.location.href = 'feedback.html';
});
