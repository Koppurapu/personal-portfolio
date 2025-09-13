document.addEventListener('DOMContentLoaded', function () {
  // Fade-in animation for elements with .fade-in class
  const fadeIns = document.querySelectorAll('.fade-in');
  function fadeInOnScroll() {
    fadeIns.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        section.classList.add('visible');
      }
    });
  }
  window.addEventListener('scroll', fadeInOnScroll);
  fadeInOnScroll();
});

function handleSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if (name && email && message) {
    alert('Thank you for your message! I will get back to you soon.');
    // Here you could add code to send the form data to a server
    // For now, we'll just clear the form
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';
  }
}
