const meuFormulario = document.querySelector('#meu-formulario');
const inputNome = document.querySelector('#nome');
const inputEmail = document.querySelector('#email');
const mensagem = document.querySelector('.mensagem');
const usuarios = document.querySelector('#usuarios');

meuFormulario.addEventListener('submit', enviarFormulario);

function enviarFormulario(e) {  
    e.preventDefault();

    if (inputNome.value === '' || inputEmail.value === '') {
        mensagem.innerText = 'Por favor, preencha todos os campos.';
        mensagem.style.color = 'red';
        } else {
            const li = document.createElement('li');

            const span = document.createElement('span');
            span.innerText = `Nome: ${inputNome.value}, Email: ${inputEmail.value}`;
            li.appendChild(span);
            usuarios.appendChild(li);
            mensagem.innerText = 'Usuário adicionado com sucesso!';
            mensagem.style.color = 'green';
            inputNome.value = '';
            inputEmail.value = '';
        
        } 
    }