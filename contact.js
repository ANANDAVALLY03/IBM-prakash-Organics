document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let subject = document.getElementById('subject').value;
    let message = document.getElementById('message').value;

    // Basic form validation
    if (name === '' || email === '' || subject === '' || message === '') {
        document.getElementById('form-message').textContent = 'All fields are required.';
        document.getElementById('form-message').style.color = 'red';
    } else {
        document.getElementById('form-message').textContent = 'Thank you for contacting us, ' + name + '. We will get back to you soon!';
        document.getElementById('form-message').style.color = 'green';
    }
});
