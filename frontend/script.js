const loginForm = document.getElementById('login-form');
const loginMessage = document.getElementById('login-message');

const API_URL = 'http://localhost:3000';

// LOGIN
loginForm.addEventListener('submit', async (e) => {

    e.preventDefault();

    // pega usuário e senha
    const username =
        document.getElementById('username').value;

    const password =
        document.getElementById('password').value;

    try {

        // envia login para o servidor
        const response = await fetch(`${API_URL}/login`, {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                username,
                password
            })

        });

        // resposta do backend
        const data = await response.json();

        // LOGIN CORRETO
        if (data.auth) {

            // salva token
            localStorage.setItem(
                'jwt-token',
                data.token
            );

            // redireciona para próxima página
            window.location.href = "/grupo.html";

        } else {

            // login inválido
            loginMessage.textContent =
                'Usuário ou senha inválidos';

        }

    } catch (error) {

        console.error('Erro:', error);

        loginMessage.textContent =
            'Erro ao conectar ao servidor';

    }

});