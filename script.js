
// Contact form handling: open user's email client with mailto (no backend)
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}%0AEmail: ${email}%0A%0A${message}`);
    const mailto = `mailto:youremail@example.com?subject=${subject}&body=${body}`;

    window.location.href = mailto;
  });

  const intersectionChecker = document.querySelector('.intersection-checker');

}



