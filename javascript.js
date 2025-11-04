const STORAGE_KEY = 'sage-x3-login-remember';

const form = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const rememberCheckbox = document.getElementById('remember');
const feedbackElement = document.querySelector('.form-feedback');
const submitButton = document.querySelector('.s_submit');
const trollAudio = document.getElementById('trollAudio');

const restoreRememberedUser = () => {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (!savedData) {
            return;
        }

        const { username, remember } = JSON.parse(savedData);
        if (remember && username) {
            usernameInput.value = username;
            rememberCheckbox.checked = true;
        }
    } catch (error) {
        console.warn('No se pudo restaurar el usuario guardado:', error);
    }
};

const setFeedbackMessage = (message, type = 'error') => {
    const classMap = {
        error: 'form-feedback--error',
        success: 'form-feedback--success',
    };

    feedbackElement.textContent = message;
    feedbackElement.hidden = false;
    feedbackElement.classList.remove('form-feedback--error', 'form-feedback--success');
    const className = classMap[type] ?? classMap.error;
    feedbackElement.classList.add(className);
};

const clearFeedbackMessage = () => {
    feedbackElement.hidden = true;
    feedbackElement.textContent = '';
    feedbackElement.classList.remove('form-feedback--error', 'form-feedback--success');
};

const rememberUserIfNeeded = (username, remember) => {
    try {
        if (remember) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({ username, remember }));
        } else {
            localStorage.removeItem(STORAGE_KEY);
        }
    } catch (error) {
        console.warn('No se pudo actualizar la preferencia de recordar usuario:', error);
    }
};

const playEasterEggAudio = async () => {
    if (!trollAudio) {
        return;
    }

    try {
        await trollAudio.play();
    } catch (error) {
        if (error.name !== 'NotAllowedError') {
            console.warn('No se pudo reproducir el audio:', error);
        }
    }
};

const simulateLogin = async ({ username, password, remember }) => {
    clearFeedbackMessage();

    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (!trimmedUsername && !trimmedPassword) {
        setFeedbackMessage('Introduce tu usuario y contraseña para continuar.');
        usernameInput.focus();
        return;
    }

    if (!trimmedUsername) {
        setFeedbackMessage('El campo Usuario es obligatorio.');
        usernameInput.focus();
        return;
    }

    if (!trimmedPassword) {
        setFeedbackMessage('El campo Contraseña es obligatorio.');
        passwordInput.focus();
        return;
    }

    if (trimmedPassword.length < 6) {
        setFeedbackMessage('Tu contraseña debe tener al menos 6 caracteres.');
        passwordInput.focus();
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Conectando…';

    await new Promise((resolve) => setTimeout(resolve, 800));

    rememberUserIfNeeded(trimmedUsername, remember);
    setFeedbackMessage('Acceso correcto. ¡Bienvenido de nuevo!', 'success');
    playEasterEggAudio();

    submitButton.disabled = false;
    submitButton.textContent = 'Conectar';
};

form.addEventListener('submit', (event) => {
    event.preventDefault();

    simulateLogin({
        username: usernameInput.value,
        password: passwordInput.value,
        remember: rememberCheckbox.checked,
    });
});

restoreRememberedUser();

