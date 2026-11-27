// Regras simples que não dependem do ecrã. São fáceis de testar.

// Muda para a moeda da tua loja: código ISO 4217 (por exemplo 'USD',
// 'EUR', 'BRL') e formato de números da tua língua (por exemplo 'pt').
export const MOEDA = { codigo: 'USD', local: 'pt' }

export function dinheiro(valor) {
  return new Intl.NumberFormat(MOEDA.local, {
    style: 'currency',
    currency: MOEDA.codigo,
  }).format(Number(valor))
}

// Total mostrado no ecrã. O total que conta é calculado pela base de
// dados.
export function totalDoCesto(cesto, produtos) {
  return produtos.reduce(
    (soma, p) => soma + (cesto[p.id] || 0) * Number(p.preco),
    0,
  )
}

// Devolve uma mensagem de erro, ou null se a encomenda pode seguir.
export function validarEncomenda(cesto, morada) {
  const itens = Object.values(cesto).filter(q => q > 0)
  if (itens.length === 0) return 'Escolhe pelo menos uma peça.'
  if (morada.trim().length < 5) return 'Indica a morada de entrega.'
  return null
}

// Converte o cesto { 1: 2, 3: 1 } no formato que a função
// criar_encomenda espera.
export function itensParaEnviar(cesto) {
  return Object.entries(cesto)
    .filter(([, q]) => q > 0)
    .map(([id, q]) => ({ produto_id: Number(id), quantidade: q }))
}
