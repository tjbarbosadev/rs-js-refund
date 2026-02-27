'use strict';

// Seleciona elementos de formulário
const form = document.querySelector('form');
const amount = document.getElementById('amount');
const expense = document.getElementById('expense');
const category = document.getElementById('category');

// Função para formatar o valor como moeda brasileira
function formatCurrency(value) {
  // Usa Intl.NumberFormat para formatar o valor como moeda brasileira
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

// Captura o evento de entrada no campo de valor e remove caracteres não numéricos
amount.oninput = () => {
  // Remove caracteres não numéricos e converte para número
  let value = amount.value.replace(/\D/g, '');

  // Divide o valor por 100 para obter o valor real em reais
  value = Number(value) / 100;

  // Formata o valor como moeda brasileira e exibe no campo
  amount.value = formatCurrency(value);
};

// Captura o evento de envio do formulário
form.onsubmit = (e) => {
  // Previne o comportamento padrão de envio do formulário
  e.preventDefault();

  // Cria um novo objeto de despesa com os valores do formulário
  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  };
};
