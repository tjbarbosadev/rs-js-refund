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
