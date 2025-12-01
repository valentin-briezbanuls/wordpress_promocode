(function () {
  const modal = document.querySelector('[data-promocode-modal]');
  const backdrop = document.querySelector('[data-promocode-backdrop]');
  const openButton = document.querySelector('[data-promocode-open]');
  const closeButton = document.querySelector('[data-promocode-close]');
  const form = document.querySelector('[data-promocode-form]');
  const input = document.querySelector('[data-promocode-input]');
  const errorBox = document.querySelector('[data-promocode-error]');
  const submitButton = document.querySelector('[data-promocode-submit]');
  const areaForm = document.querySelector('[data-promocode-area-form]');
  const areaSelect = document.querySelector('[data-promocode-area-select]');
  const areaSubmit = document.querySelector('[data-promocode-area-submit]');
  const selectedCode = document.querySelector('[data-promocode-selected-code]');

  if (!modal || !openButton || !backdrop) {
    return;
  }

  const showModal = () => {
    backdrop.classList.add('is-open');
    modal.focus();
  };

  const hideModal = () => {
    backdrop.classList.remove('is-open');
    resetForms();
  };

  const resetForms = () => {
    form.classList.remove('d-none');
    areaForm.classList.add('d-none');
    errorBox.classList.add('d-none');
    areaSelect.innerHTML = '';
    input.value = '';
    input.disabled = false;
    submitButton.disabled = false;
    submitButton.textContent = submitButton.dataset.originalText || submitButton.textContent;
  };

  const displayError = (message) => {
    if (!message) {
      errorBox.classList.add('d-none');
      return;
    }

    errorBox.textContent = message;
    errorBox.classList.remove('d-none');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    displayError('');

    const code = input.value.trim();
    if (!code) {
      displayError(input.dataset.requiredMessage);
      return;
    }

    const loadingText = submitButton.dataset.loadingText;
    submitButton.dataset.originalText = submitButton.textContent;
    submitButton.textContent = loadingText;
    submitButton.disabled = true;
    input.disabled = true;

    try {
      const response = await fetch(PromocodeModalConfig.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();

      if (response.ok && data.status === 'valid' && Array.isArray(data.areas) && data.areas.length > 0) {
        handleValidCode(code, data.areas);
        return;
      }

      if (data.code === 'promocode_not_found') {
        displayError(submitButton.dataset.notFoundMessage);
      } else {
        displayError(submitButton.dataset.genericError);
      }
    } catch (error) {
      displayError(submitButton.dataset.genericError);
    } finally {
      submitButton.textContent = submitButton.dataset.originalText;
      submitButton.disabled = false;
      input.disabled = false;
    }
  };

  const handleValidCode = (code, areas) => {
    if (areas.length === 1) {
      window.location.href = areas[0].url;
      return;
    }

    populateAreas(areas);
    selectedCode.textContent = code;
    form.classList.add('d-none');
    areaForm.classList.remove('d-none');
  };

  const populateAreas = (areas) => {
    areaSelect.innerHTML = '';
    areas.forEach((area) => {
      const option = document.createElement('option');
      option.value = area.url;
      option.textContent = area.name || area.sector_name || area.id;
      areaSelect.appendChild(option);
    });
  };

  const handleAreaSubmit = (event) => {
    event.preventDefault();
    const url = areaSelect.value;
    if (url) {
      window.location.href = url;
    }
  };

  const handleBackdropClick = (event) => {
    if (event.target === backdrop) {
      hideModal();
    }
  };

  openButton.addEventListener('click', showModal);
  closeButton.addEventListener('click', hideModal);
  backdrop.addEventListener('click', handleBackdropClick);
  form.addEventListener('submit', handleSubmit);
  areaForm.addEventListener('submit', handleAreaSubmit);
})();
