
// Campos validados: Data de nascimento, CPF, E-mail e Telefone

const form = document.querySelector('form');
form.setAttribute('novalidate', ''); // desliga a validação nativa do navegador (usamos a nossa)

const campos = {
  aniversario: { input: document.getElementById('aniversario'), validar: validarDataNascimento },
  cpf: { input: document.getElementById('cpf'), validar: validarCPF },
  email: { input: document.getElementById('email'), validar: validarEmail },
  celular: { input: document.getElementById('celular'), validar: validarTelefone },
};

/* ---------- Mensagens de erro ---------- */

function mostrarErro(input, mensagem) {
  let erro = input.parentElement.querySelector('.erro');
  if (!erro) {
    erro = document.createElement('span');
    erro.className = 'erro';
    erro.id = `erro-${input.id}`;
    erro.setAttribute('role', 'alert');
    input.insertAdjacentElement('afterend', erro);
  }
  erro.textContent = mensagem;
  input.classList.add('invalido');
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-describedby', erro.id);
}

function limparErro(input) {
  const erro = input.parentElement.querySelector('.erro');
  if (erro) erro.remove();
  input.classList.remove('invalido');
  input.removeAttribute('aria-invalid');
  input.removeAttribute('aria-describedby');
}

/* ---------- Regras de cada campo ---------- */
// Cada função retorna uma mensagem de erro (string) ou '' se estiver tudo certo.

function validarTelefone(valor) {
  const texto = valor.trim();
  if (!texto) return 'Informe o telefone com DDD.';
  if (/[a-zA-ZÀ-ÿ]/.test(texto)) return 'O telefone não pode conter letras.';

  const numeros = texto.replace(/\D/g, '');
  if (numeros.length !== 10 && numeros.length !== 11) {
    return 'Insira um número de telefone válido, com DDD (10 ou 11 números).';
  }
  return '';
}

function validarEmail(valor) {
  const texto = valor.trim();
  if (!texto) return 'Informe o e-mail.';
  const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formato.test(texto)) return 'Insira um e-mail válido, como nome@email.com.';
  return '';
}

function validarCPF(valor) {
  const texto = valor.trim();
  if (!texto) return 'Informe o CPF.';

  const cpf = texto.replace(/\D/g, '');
  if (cpf.length !== 11) return 'O CPF precisa ter 11 números.';

  // Rejeita sequências como 111.111.111-11 (passam na conta, mas não são válidas)
  if (/^(\d)\1{10}$/.test(cpf)) return 'Insira um CPF válido.';

  // Cálculo dos dígitos verificadores
  const calcularDigito = (base) => {
    let soma = 0;
    for (let i = 0; i < base.length; i++) {
      soma += Number(base[i]) * (base.length + 1 - i);
    }
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  const digito1 = calcularDigito(cpf.slice(0, 9));
  const digito2 = calcularDigito(cpf.slice(0, 10));

  if (digito1 !== Number(cpf[9]) || digito2 !== Number(cpf[10])) {
    return 'Insira um CPF válido.';
  }
  return '';
}

function validarDataNascimento(valor) {
  const texto = valor.trim();
  if (!texto) return 'Informe a data de nascimento.';

  const partes = texto.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!partes) return 'Use o formato dd/mm/aaaa. Exemplo: 25/12/2000.';

  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  const ano = Number(partes[3]);

  // Confere se a data existe (ex.: 31/02 não existe)
  const data = new Date(ano, mes - 1, dia);
  const existe =
    data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia;
  if (!existe || ano < 1900) return 'Essa data não existe. Confira dia, mês e ano.';

  // Não pode ser no futuro
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  if (data > hoje) return 'A data de nascimento não pode ser no futuro.';

  return '';
}

/* ---------- Ligando tudo ao formulário ---------- */

function validarCampo({ input, validar }) {
  const mensagem = validar(input.value);
  if (mensagem) {
    mostrarErro(input, mensagem);
    return false;
  }
  limparErro(input);
  return true;
}

Object.values(campos).forEach((campo) => {
  // Valida quando a pessoa sai do campo
  campo.input.addEventListener('blur', () => validarCampo(campo));
  // Se já estava com erro, revalida enquanto digita para o erro sumir assim que corrigir
  campo.input.addEventListener('input', () => {
    if (campo.input.classList.contains('invalido')) validarCampo(campo);
  });
});

form.addEventListener('submit', (evento) => {
  evento.preventDefault();

  let primeiroInvalido = null;
  Object.values(campos).forEach((campo) => {
    const ok = validarCampo(campo);
    if (!ok && !primeiroInvalido) primeiroInvalido = campo.input;
  });

  if (primeiroInvalido) {
    primeiroInvalido.focus();
    return;
  }

  alert('Inscrição realizada com sucesso!');
  form.reset();
});
