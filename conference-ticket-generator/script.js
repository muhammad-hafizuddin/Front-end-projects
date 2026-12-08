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

  uploadContainer.addEventListener('click', (e) => {
  if (e.target.closest('button, label')) return;
  avatarInput.click();
});
  // ---------- generic error helpers ----------
  //A reusable function — instead of repeating "add red border, write the message, 
  // unhide it" for every field, any field can call showError(theInput, theErrorSpan,
  //  'some message').
  function showError(input, errorEl, message) {
    input.classList.add('error');
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
  }
// setAttribute('aria-invalid', 'true') — tells screen readers this 
// field currently fails validation (an accessibility attribute).
// errorEl.textContent = message — writes the message into the empty <span>.
// classList.remove('hidden') — the span starts with class="error-message hidden"
//  in the HTML, so removing hidden makes it visible.

  function clearError(input, errorEl) {
    input.classList.remove('error');
    input.setAttribute('aria-invalid', 'false');
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
  }
  //The exact reverse: strips the error styling, marks the field valid for 
  // screen readers, empties the message, and re-hides the span.

  // ---------- avatar ----------
  //validateAvatarFile takes a File object (or undefined/null if nothing's picked). 
  // !file is true when file is null, undefined, or otherwise falsy — meaning nothing
  //  was selected. If so, show the "required" error on the upload container itself 
  // (not an input, so we reuse the same helper on a <div> instead of an <input> —
  //  that's why the helper takes any element, not specifically an input).
  function validateAvatarFile(file) {
    if (!file) {
      showError(uploadContainer, avatarError, 'Please upload a photo to continue.');
      return false;
    }

    //Every File object has a .type property — the browser reads this from the file's 
    // actual content/headers, not just its extension, so someone can't fool it by
    //  renaming a .exe to .png. We only accept the two MIME types PNG and JPEG use.
    if (file.type !== 'image/png' && file.type !== 'image/jpeg') {
      showError(uploadContainer, avatarError, 'Please upload a PNG or JPG image.');
      return false;
    }

    //.size is the file's byte count. If it exceeds our 500KB limit, reject it.
    //  Otherwise, clear any old error and return true — the file is good.
    /* MAKE NEW JS CODE WITH REPLACE THE NEW LINE OF TEXT ON INFO-CONTAINER */
    if (file.size > MAX_AVATAR_BYTES) {
      showError(uploadContainer, avatarError, 'File too large. Please upload a photo under 500KB.');
      return false;
    }
    clearError(uploadContainer, avatarError);
    return true;
  }

  //Puts the upload box back to its brand-new, empty-state appearance:
  //  forget the stored image, hide the thumbnail and clear its src 
  // (so it's not still holding old image data in memory),
  //  bring back the cloud icon and the instructional text, 
  // and hide the "Remove/Change" buttons.
  function resetAvatarUI() {
    avatarDataUrl = null;
    avatarThumb.classList.add('hidden');
    avatarThumb.src = '';
    uploadIcon.classList.remove('hidden');
    uploadText.classList.remove('hidden');
    uploadText.textContent = 'Drag and drop or click to upload';
    avatarActions.classList.add('hidden');
  }


  //The opposite state: store the image data, point the thumbnail's src
  //  at it so it actually renders, give it real alt text (accessibility), 
  // show the thumbnail, hide the icon and instructional text, 
  // and reveal the Remove/Change buttons.
  function showAvatarPreview(dataUrl) {
    avatarDataUrl = dataUrl;
    avatarThumb.src = dataUrl;
    avatarThumb.alt = 'Avatar preview';
    avatarThumb.classList.remove('hidden');
    uploadIcon.classList.add('hidden');
    uploadText.classList.add('hidden');
    avatarActions.classList.remove('hidden');
  }


  //If it passes: FileReader is a browser API for reading file contents. 
  // reader.readAsDataURL(file) starts reading the file asynchronously —
  //  it doesn't block the rest of the page while it works, 
  // especially important for larger images. When it finishes,
  //  the onload callback fires automatically, and e.target.result contains 
  // the finished data URL string, which we hand off to showAvatarPreview.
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


  //The file input fires a change event whenever someone picks a file (via the dialog).
  //  this inside this callback refers to avatarInput itself. this.files is a list 
  // (technically a FileList) of chosen files — this.files[0] grabs the first one.

  //  The && guards against this.files being empty (e.g., if someone opens the dialog
  //  and cancels) — in that case this.files[0] would be undefined, and file becomes falsy,
  //  which handleAvatarFile already knows how to handle via validateAvatarFile's !file check.
  avatarInput.addEventListener('change', function () {
    const file = this.files && this.files[0];
    handleAvatarFile(file);
  });

//When "Remove image" is clicked: avatarInput.value = '' clears the file input 
// (this is the standard trick to un-select a chosen file — you can't directly delete 
// from .files, but setting .value to an empty string resets it).

//  Then reset the UI,
//  and immediately show the "required" error since the field is now empty again.
  removeImageBtn.addEventListener('click', function () {
    avatarInput.value = '';
    resetAvatarUI();
    showError(uploadContainer, avatarError, 'Please upload a photo to continue.');
  });


  //"Change image" doesn't need custom logic — it just simulates a click on the
  //  (invisible) file input, which pops open the browser's native file picker again,
  //  exactly as if the person had clicked the upload box itself.
  changeImageBtn.addEventListener('click', function () {
    avatarInput.click();
  });

  // Basic drag-and-drop support onto the upload container
  //Browsers have default behaviors for drag events — e.g.,
  //  dropping a file onto a webpage normally tries to open that file as a
  //  new page/download. 
  // e.preventDefault() cancels that default so we can handle 
  // the drop ourselves instead. This loop attaches that same "cancel the default"
  //  listener to three different drag-related events in one pass, rather than writing 
  // it out three separate times.
  ['dragover', 'dragleave', 'drop'].forEach(function (evt) {
    uploadContainer.addEventListener(evt, function (e) {
      e.preventDefault();
    });
  });

//When a file is actually dropped: e.dataTransfer.files holds whatever was dropped 
// (same FileList type as a normal file picker). We grab the first file.
//  If one exists, we do something slightly clever: avatarInput.files = e.dataTransfer.files
//  manually assigns the dropped files to the real file input (so it's as if the person picked
//  them through the dialog), then avatarInput.dispatchEvent(new Event('change'))
//  manually fires the change event ourselves — since setting .files directly doesn't
//  naturally trigger it. This means the exact same change listener from earlier handles 
// both click-uploads and drag-and-drop uploads, with no duplicated logic.
  uploadContainer.addEventListener('drop', function (e) {
    const file = e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) {
      avatarInput.files = e.dataTransfer.files;
      avatarInput.dispatchEvent(new Event('change'));
    }
  });

  // ---------- name ----------
  //Same pattern we walked through in detail earlier: trim whitespace, check for emptiness,
  //  check against the regex, clear the error and return true if both checks pass.

  //validateEmail() and validateUsername() follow the identical shape, just swapping in
  //  emailPattern / usernamePattern and their own input/error elements —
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

  //This is a compact way to wire up three fields at once instead of copy-pasting the same two addEventListener calls three times.
//We build an array of [input, errorSpan, validateFunction] triples.

//.forEach loops over each triple. The function ([input, errorEl, validateFn]) 
// part is array destructuring in the parameter list — it automatically unpacks
//  each 3-item array into three separate named variables for that iteration.

//input.addEventListener('blur', validateFn) — validate when the user tabs/clicks away from the field.

//The input event listener only re-runs validation if .error is currently present
//  — so we're not wastefully validating on every keystroke when there's nothing wrong
//  yet, only once an error is already showing (to clear it as soon as it's fixed).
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
  //Intercepts the form submission. preventDefault() stops the browser from actually 
  // sending the request to /submit-detail and reloading the page — we're handling
  //  everything client-side.
  form.addEventListener('submit', function (event) {
    event.preventDefault();

//Runs every validation function once, regardless of whether each field was already
//  touched — this guarantees that even someone who tabbed straight from field 1 to
//  the submit button (skipping fields entirely) still gets validated on all four.
    const file = avatarInput.files && avatarInput.files[0];
    const isAvatarValid = validateAvatarFile(file);
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isUsernameValid = validateUsername();


//isAvatarValid && isNameValid && isEmailValid && isUsernameValid is true only if all
//  four are true. Wrapped in !(...), this block runs if any of them failed.

//form.querySelector('.error, .upload-container.error') — finds the first element in
//  document order carrying an error class, whether that's an <input class="error">
//  or the <div class="upload-container error">. CSS selectors process comma-separated lists
//  as "match either", and querySelector always returns the first match found when scanning 
// top to bottom.

//The ternary firstInvalid.id === 'upload-container' ? avatarInput : firstInvalid handles 
// a special case: you can't call .focus() usefully on a <div> in the way you can on
//  an <input>, and clicking-to-focus the actual interactive element for the avatar is
//  the hidden file input — so if the broken field turns out to be the upload container, 
// we redirect focus to avatarInput instead of the div itself.

//return exits the submit handler entirely — nothing below (the "success" logic) runs.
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
//.replace(/^@/, '') — ^@ matches an @ only if it's the very first character.
//  If the user typed @torvalds, this strips the leading @, leaving torvalds.
//  If they typed torvalds with no @, there's nothing to strip, so it's unchanged.
//  This normalizes the value regardless of how they typed it.

//Math.random() returns a decimal between 0 (inclusive) and 1 (exclusive).
//  Multiplying by 89999 and adding 10000 scales that into the range 10000–99999, 
// then Math.floor rounds down to a whole number — this generates a random 5-digit
//  ticket number every time. String(...) converts that number into a string so it can
//  be concatenated with '#' below.
    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const username = usernameInput.value.trim().replace(/^@/, '');
    const ticketNumber = String(Math.floor(10000 + Math.random() * 89999));

//Fills in every dynamic spot on the ticket: the "Congrats, [Name]!" heading, 
// the "we've emailed [email]" line, the name shown next to the avatar,
//  the GitHub handle (re-adding the @ we stripped, so display is always consistent 
// no matter what the user typed), and the rotated ticket number in the corner.
    document.getElementById('user-name-display').textContent = fullName;
    document.getElementById('user-email-display').textContent = email;
    document.getElementById('username').textContent = fullName;
    document.getElementById('user-github-display-ticket').textContent = '@' + username;
    document.getElementById('ticket-number').textContent = '#' + ticketNumber;

//Swaps the ticket's placeholder avatar image for the one the user actually uploaded
//  (stored earlier in the avatarDataUrl variable from showAvatarPreview). 
// The if check is a small safety net — since the avatar is required and validated
//  above, avatarDataUrl should always be set by this point, but this guards against 
// ever showing a broken image if something unexpected happened.
    const avatarPreview = document.getElementById('avatar-preview');
    if (avatarDataUrl) {
      avatarPreview.src = avatarDataUrl;
      avatarPreview.alt = fullName + ' avatar';
    }

//Hides the entire form section.
//ticketView.style.display = '' clears the inline display: none that was on it in the
//  HTML, letting it fall back to whatever CSS says it should be (in this case, display: flex from your .ticket class rule).

//ticketView.focus(...) moves keyboard/screen-reader focus onto the ticket the moment
//  it appears — important for accessibility, since otherwise a keyboard or screen-reader
//  user would have no indication anything happened after submitting. 
// This only works because we added tabindex="-1" to that <main> in the HTML
//  (elements aren't focusable by script by default unless they're naturally interactive
//  or have a tabindex). { preventScroll: false } explicitly allows the browser to scroll
//  the page so the newly-focused ticket is actually visible, rather than jumping focus 
// somewhere off-screen silently.

//The final })(); closes and immediately invokes the big wrapper function from the very top of the file.
    formView.style.display = 'none';
    ticketView.style.display = '';
    ticketView.focus({ preventScroll: false });
  });
})();