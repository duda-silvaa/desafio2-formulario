# Desafio 2 - Formulário de inscrição

Página de inscrição do **Programa Trilhas**, desenvolvida como parte do Desafio 2. O projeto reproduz a interface proposta no Figma e usa JavaScript para validar os dados antes de concluir o envio do formulário.

## Objetivo

Praticar a criação de páginas com **HTML** e **CSS**, a validação de formulários com **JavaScript** e o trabalho colaborativo com **Git e GitHub**.

## Funcionalidades

- Formulário com informações pessoais, contato e aceite dos termos;
- validação dos campos de data de nascimento, CPF, e-mail e telefone;
- mensagens de erro exibidas junto aos campos que precisam de correção;
- confirmação de inscrição quando todos os campos validados estão corretos.

As validações verificam o formato da data (`dd/mm/aaaa`), se a data existe e não está no futuro, o CPF e seus dígitos verificadores, o formato do e-mail e um telefone com DDD de 10 ou 11 dígitos.

> Este projeto é uma demonstração de front-end: os dados não são enviados nem armazenados em um servidor.

## Tecnologias

- HTML5
- CSS3
- JavaScript

## Como executar

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` em um navegador.
3. Preencha o formulário e envie para testar as validações.

## Estrutura do projeto

```text
├── index.html
├── script.js
├── style.css
└── assets/
    ├── Ilustration.svg
    └── logo-trilhas-inova.svg
```

## Referências do desafio

- [Design do formulário no Figma](https://www.figma.com/design/UDdhOBV1CdKDK6renT1FCb/Desafio-2---Trilhas-3?node-id=0-1&t=cbVbxHya5BMT7vH0-1)
- [Vídeo sobre colaboração no GitHub](https://youtu.be/NtVOBI7pZWs?si=wQjJkA3D0eBZzhxl)


