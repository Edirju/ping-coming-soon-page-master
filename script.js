const form = document.querySelector('#registrationForm');
const emailInput = document.querySelector('#email');
const errorMsg = document.querySelector('.error-msg');

const emailRegex =
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;

const toggleError = (isValid) => {
  if (isValid) {
    emailInput.classList.remove("border-Red-400");
    errorMsg.classList.add("hidden");
  } else {
    emailInput.classList.add("border-Red-400");
    errorMsg.classList.remove("hidden");
  }
};

form.addEventListener("submit", (e) => {
  const value = emailInput.value.trim();

  // Validamos: ¿Está vacío? o ¿Cumple el formato?
  const isEmailValid = value !== "" && emailRegex.test(value);

  if (!isEmailValid) {
    e.preventDefault(); // Detiene el envío
    toggleError(false);

    // Cambiar mensaje si está vacío vs formato incorrecto (opcional)
    errorMsg.textContent =
      value === ""
        ? "Whoops! It looks like you forgot to add your email"
        : "Please provide a valid email address";
  }
});

// Limpia el error mientras el usuario escribe
emailInput.addEventListener('input', () => {
  // Si el usuario empieza a escribir y había un error, lo ocultamos
  if (emailInput.classList.contains("border-Red-400")) {
    toggleError(true);
  }
});

