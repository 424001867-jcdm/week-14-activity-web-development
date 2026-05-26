document.addEventListener('DOMContentLoaded', function () {
    const registrationForm = document.getElementById('activityRegistrationForm');
    const successStatusAlert = document.getElementById('successStatusAlert');

    registrationForm.addEventListener('submit', function (event) {
        
        event.preventDefault();

        if (!registrationForm.checkValidity()) {
            
            event.stopPropagation();
            
            successStatusAlert.classList.add('d-none');
            successStatusAlert.classList.remove('d-flex');
            
        } else {
            
            successStatusAlert.classList.remove('d-none');
            successStatusAlert.classList.add('d-flex');
            
            registrationForm.reset();
            
            // Strip off the previous visual success borders highlight flags
            registrationForm.classList.remove('was-validated');
            return;
        }

        registrationForm.classList.add('was-validated');

    }, false);
});