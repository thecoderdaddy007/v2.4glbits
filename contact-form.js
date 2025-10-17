document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');

  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const serviceSelect = document.getElementById('service');
  const messageTextarea = document.getElementById('message');
  const privacyCheckbox = document.getElementById('privacy');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const phoneError = document.getElementById('phoneError');
  const serviceError = document.getElementById('serviceError');
  const messageError = document.getElementById('messageError');
  const privacyError = document.getElementById('privacyError');

  const successMessage = document.getElementById('formSuccess');

  function validateName(name) {
    if (!name || name.trim().length < 2) {
      return 'Please enter a valid name (at least 2 characters)';
    }
    if (!/^[a-zA-Z\s]+$/.test(name)) {
      return 'Name should only contain letters and spaces';
    }
    return '';
  }

  function validateEmail(email) {
    if (!email || email.trim().length === 0) {
      return 'Email address is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return 'Please enter a valid email address';
    }
    return '';
  }

  function validatePhone(phone) {
    if (!phone || phone.trim().length === 0) {
      return 'Phone number is required';
    }
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone)) {
      return 'Please enter a valid phone number';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      return 'Phone number must be at least 10 digits';
    }
    return '';
  }

  function validateService(service) {
    if (!service || service === '') {
      return 'Please select a service';
    }
    return '';
  }

  function validateMessage(message) {
    if (!message || message.trim().length < 10) {
      return 'Please enter a message (at least 10 characters)';
    }
    return '';
  }

  function validatePrivacy(checked) {
    if (!checked) {
      return 'You must agree to the privacy policy';
    }
    return '';
  }

  function showError(input, errorElement, errorMessage) {
    input.classList.add('error');
    errorElement.textContent = errorMessage;
    errorElement.classList.add('show');
  }

  function clearError(input, errorElement) {
    input.classList.remove('error');
    errorElement.textContent = '';
    errorElement.classList.remove('show');
  }

  nameInput.addEventListener('blur', () => {
    const error = validateName(nameInput.value);
    if (error) {
      showError(nameInput, nameError, error);
    } else {
      clearError(nameInput, nameError);
    }
  });

  emailInput.addEventListener('blur', () => {
    const error = validateEmail(emailInput.value);
    if (error) {
      showError(emailInput, emailError, error);
    } else {
      clearError(emailInput, emailError);
    }
  });

  phoneInput.addEventListener('blur', () => {
    const error = validatePhone(phoneInput.value);
    if (error) {
      showError(phoneInput, phoneError, error);
    } else {
      clearError(phoneInput, phoneError);
    }
  });

  serviceSelect.addEventListener('change', () => {
    const error = validateService(serviceSelect.value);
    if (error) {
      showError(serviceSelect, serviceError, error);
    } else {
      clearError(serviceSelect, serviceError);
    }
  });

  messageTextarea.addEventListener('blur', () => {
    const error = validateMessage(messageTextarea.value);
    if (error) {
      showError(messageTextarea, messageError, error);
    } else {
      clearError(messageTextarea, messageError);
    }
  });

  privacyCheckbox.addEventListener('change', () => {
    const error = validatePrivacy(privacyCheckbox.checked);
    if (error) {
      showError(privacyCheckbox, privacyError, error);
    } else {
      clearError(privacyCheckbox, privacyError);
    }
  });

  nameInput.addEventListener('input', () => {
    if (nameInput.classList.contains('error')) {
      const error = validateName(nameInput.value);
      if (!error) {
        clearError(nameInput, nameError);
      }
    }
  });

  emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('error')) {
      const error = validateEmail(emailInput.value);
      if (!error) {
        clearError(emailInput, emailError);
      }
    }
  });

  phoneInput.addEventListener('input', () => {
    if (phoneInput.classList.contains('error')) {
      const error = validatePhone(phoneInput.value);
      if (!error) {
        clearError(phoneInput, phoneError);
      }
    }
  });

  messageTextarea.addEventListener('input', () => {
    if (messageTextarea.classList.contains('error')) {
      const error = validateMessage(messageTextarea.value);
      if (!error) {
        clearError(messageTextarea, messageError);
      }
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    const nameErrorMsg = validateName(nameInput.value);
    if (nameErrorMsg) {
      showError(nameInput, nameError, nameErrorMsg);
      isValid = false;
    } else {
      clearError(nameInput, nameError);
    }

    const emailErrorMsg = validateEmail(emailInput.value);
    if (emailErrorMsg) {
      showError(emailInput, emailError, emailErrorMsg);
      isValid = false;
    } else {
      clearError(emailInput, emailError);
    }

    const phoneErrorMsg = validatePhone(phoneInput.value);
    if (phoneErrorMsg) {
      showError(phoneInput, phoneError, phoneErrorMsg);
      isValid = false;
    } else {
      clearError(phoneInput, phoneError);
    }

    const serviceErrorMsg = validateService(serviceSelect.value);
    if (serviceErrorMsg) {
      showError(serviceSelect, serviceError, serviceErrorMsg);
      isValid = false;
    } else {
      clearError(serviceSelect, serviceError);
    }

    const messageErrorMsg = validateMessage(messageTextarea.value);
    if (messageErrorMsg) {
      showError(messageTextarea, messageError, messageErrorMsg);
      isValid = false;
    } else {
      clearError(messageTextarea, messageError);
    }

    const privacyErrorMsg = validatePrivacy(privacyCheckbox.checked);
    if (privacyErrorMsg) {
      showError(privacyCheckbox, privacyError, privacyErrorMsg);
      isValid = false;
    } else {
      clearError(privacyCheckbox, privacyError);
    }

    if (isValid) {
      form.style.display = 'none';
      successMessage.style.display = 'flex';

      console.log('Form submitted successfully:', {
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        company: document.getElementById('company').value,
        service: serviceSelect.value,
        message: messageTextarea.value
      });

      setTimeout(() => {
        form.reset();
        form.style.display = 'flex';
        successMessage.style.display = 'none';
      }, 5000);
    } else {
      const firstError = form.querySelector('.error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
    }
  });
});
