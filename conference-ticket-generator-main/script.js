/*This wraps the entire file in an IIFE (Immediately Invoked Function Expression)
 — a function that runs itself right away. Its only job here is to keep every variable
  (form, nameInput, etc.) scoped inside this function instead of leaking into the global
   window object, where it could clash with variables from other scripts. */
(function () {
  const form = document.querySelector('.ticket-form');
  const formView = document.querySelector('.main');
  const ticketView = document.getElementById('ticket-view');

  const avatarInput = document.getElementById('avatar-input');
  const uploadContainer = document.getElementById('upload-container');
  const avatarThumb = document.getElementById('avatar-thumb');
  const uploadIcon = document.getElementById('upload-icon');
  const uploadText = document.getElementById('upload-text');
  const avatarActions = document.getElementById('avatar-actions');
  const removeImageBtn = document.getElementById('remove-image-btn');
  const changeImageBtn = document.getElementById('change-image-btn');
  const avatarError = document.getElementById('avatar-error');

  const nameInput = document.getElementById('user-name');
  const nameError = document.getElementById('name-error');

  const emailInput = document.getElementById('user-email');
  const emailError = document.getElementById('email-error');

  const usernameInput = document.getElementById('user-message');
  const usernameError = document.getElementById('username-error');

    //File sizes in JavaScript's File API come in bytes, not kilobytes. 
    // 500 * 1024 converts "500KB" into the actual byte count (512,000)
    //  so we can compare it directly against file.size.
  const MAX_AVATAR_BYTES = 500 * 1024; // 500KB

  //^ — start of the string.
//[A-Za-z\s'-] — a character class allowing: uppercase letters, lowercase letters, whitespace (\s), apostrophes, and hyphens.
//+ — one or more of those characters in a row.//
//$ — end of the string.//
//Together: "the entire string, start to finish, must consist only of letters/spaces/apostrophes/hyphens." Numbers or symbols like @ or 123 would fail this.//
  const namePattern = /^[A-Za-z\s'-]+$/;

  //[^\s@]+ means "one or more characters that are not whitespace or @",
  //  so this reads as "some text, then @, then some text, then ., then some text"
  //  — a lightweight but effective email shape check.
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  //@? means "an @ symbol, zero or one times" (i.e., optional), followed by one or more
  //  letters/digits/hyphens. This lets someone type either 
  // torvalds or @torvalds and both pass.
  const usernamePattern = /^@?[A-Za-z0-9-]+$/;

  //This will hold the uploaded image converted to a data URL 
  // (a big base64-encoded string that represents the image directly, 
  // no server needed) once someone picks a valid file. It starts as
  //  null because no file has been picked yet. Unlike the consts above, 
  // this needs to be let because its value changes over time.
  let avatarDataUrl = null;

  // ---------- generic error helpers ----------
  function showError(input, errorEl, message) {
    input.classList.add('error');
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
  }

  function clearError(input, errorEl) {
    input.classList.remove('error');
    input.setAttribute('aria-invalid', 'false');
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
  }

  // ---------- avatar ----------
  function validateAvatarFile(file) {
    if (!file) {
      showError(uploadContainer, avatarError, 'Please upload a photo to continue.');
      return false;
    }
    if (file.type !== 'image/png' && file.type !== 'image/jpeg') {
      showError(uploadContainer, avatarError, 'Please upload a PNG or JPG image.');
      return false;
    }
    /* MAKE NEW JS CODE WITH REPLACE THE NEW LINE OF TEXT ON INFO-CONTAINER */
    if (file.size > MAX_AVATAR_BYTES) {
      showError(uploadContainer, avatarError, 'File too large. Please upload a photo under 500KB.');
      return false;
    }
    clearError(uploadContainer, avatarError);
    return true;
  }

  function resetAvatarUI() {
    avatarDataUrl = null;
    avatarThumb.classList.add('hidden');
    avatarThumb.src = '';
    uploadIcon.classList.remove('hidden');
    uploadText.classList.remove('hidden');
    uploadText.textContent = 'Drag and drop or click to upload';
    avatarActions.classList.add('hidden');
  }

  function showAvatarPreview(dataUrl) {
    avatarDataUrl = dataUrl;
    avatarThumb.src = dataUrl;
    avatarThumb.alt = 'Avatar preview';
    avatarThumb.classList.remove('hidden');
    uploadIcon.classList.add('hidden');
    uploadText.classList.add('hidden');
    avatarActions.classList.remove('hidden');
  }

  function handleAvatarFile(file) {
    const isValid = validateAvatarFile(file);

    if (!isValid) {
      resetAvatarUI();
      return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
      showAvatarPreview(e.target.result);
    };
    reader.readAsDataURL(file);
  }

  avatarInput.addEventListener('change', function () {
    const file = this.files && this.files[0];
    handleAvatarFile(file);
  });

  removeImageBtn.addEventListener('click', function () {
    avatarInput.value = '';
    resetAvatarUI();
    showError(uploadContainer, avatarError, 'Please upload a photo to continue.');
  });

  changeImageBtn.addEventListener('click', function () {
    avatarInput.click();
  });

  // Basic drag-and-drop support onto the upload container
  ['dragover', 'dragleave', 'drop'].forEach(function (evt) {
    uploadContainer.addEventListener(evt, function (e) {
      e.preventDefault();
    });
  });

  uploadContainer.addEventListener('drop', function (e) {
    const file = e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) {
      avatarInput.files = e.dataTransfer.files;
      avatarInput.dispatchEvent(new Event('change'));
    }
  });

  // ---------- name ----------
  function validateName() {
    const value = nameInput.value.trim();

    if (value === '') {
      showError(nameInput, nameError, 'Full name is required.');
      return false;
    }
    if (!namePattern.test(value)) {
      showError(nameInput, nameError, 'Enter a valid name (letters only).');
      return false;
    }
    clearError(nameInput, nameError);
    return true;
  }

  // ---------- email ----------
  function validateEmail() {
    const value = emailInput.value.trim();

    if (value === '') {
      showError(emailInput, emailError, 'Email address is required.');
      return false;
    }
    if (!emailPattern.test(value)) {
      showError(emailInput, emailError, 'Please enter a valid email address.');
      return false;
    }
    clearError(emailInput, emailError);
    return true;
  }

  // ---------- github username ----------
  function validateUsername() {
    const value = usernameInput.value.trim();

    if (value === '') {
      showError(usernameInput, usernameError, 'GitHub username is required.');
      return false;
    }
    if (!usernamePattern.test(value)) {
      showError(usernameInput, usernameError, 'Username can only contain letters, numbers, and hyphens.');
      return false;
    }
    clearError(usernameInput, usernameError);
    return true;
  }

  // Live validation: re-check on blur, clear-as-you-fix on input
  [
    [nameInput, nameError, validateName],
    [emailInput, emailError, validateEmail],
    [usernameInput, usernameError, validateUsername]
  ].forEach(function ([input, errorEl, validateFn]) {
    input.addEventListener('blur', validateFn);
    input.addEventListener('input', function () {
      if (input.classList.contains('error')) validateFn();
    });
  });

  // ---------- submit ----------
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const file = avatarInput.files && avatarInput.files[0];
    const isAvatarValid = validateAvatarFile(file);
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isUsernameValid = validateUsername();

    if (!(isAvatarValid && isNameValid && isEmailValid && isUsernameValid)) {
      // Move focus to the first invalid field for keyboard/screen-reader users
      const firstInvalid = form.querySelector('.error, .upload-container.error');
      if (firstInvalid) {
        const focusTarget = firstInvalid.id === 'upload-container' ? avatarInput : firstInvalid;
        focusTarget.focus();
      }
      return;
    }

    // Populate the ticket
    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const username = usernameInput.value.trim().replace(/^@/, '');
    const ticketNumber = String(Math.floor(10000 + Math.random() * 89999));

    document.getElementById('user-name-display').textContent = fullName;
    document.getElementById('user-email-display').textContent = email;
    document.getElementById('username').textContent = fullName;
    document.getElementById('user-github-display-ticket').textContent = '@' + username;
    document.getElementById('ticket-number').textContent = '#' + ticketNumber;

    const avatarPreview = document.getElementById('avatar-preview');
    if (avatarDataUrl) {
      avatarPreview.src = avatarDataUrl;
      avatarPreview.alt = fullName + ' avatar';
    }

    formView.style.display = 'none';
    ticketView.style.display = '';
    ticketView.focus({ preventScroll: false });
  });
})();