
    const ratingButtons = document.querySelectorAll('.rating');
    ratingButtons.forEach(btn => {
      btn.addEventListener('click', function () {
        ratingButtons.forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
      });
    });

    const submitButton = document.querySelector('.submit');
    const mainCard = document.querySelector('.main');
    const submitCard = document.querySelector('.submit-card');
    const selectedRating = document.querySelector('.selected-rating');

    submitButton.addEventListener('click', function () {
      const selected = document.querySelector('.rating.selected');
      if (selected) {
        const ratingValue = selected.textContent;
        selectedRating.textContent = `You selected ${ratingValue} out of 5`;
        mainCard.style.display = 'none';
        submitCard.style.display = 'grid';
      } else {
        alert('Please select a rating before submitting.');
      }
    });