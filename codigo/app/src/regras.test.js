import { describe, expect, test } from 'vitest'
import {
  dinheiro,
  itensParaEnviar,
  totalDoCesto,
  validarEncomenda,
} from './regras'

const produtos = [
  { id: 1, preco: '45.00' },
  { id: 2, preco: '60.00' },
]

describe('regras do cesto', () => {
  test('total soma preço × quantidade', () => {
    expect(totalDoCesto({ 1: 2, 2: 1 }, produtos)).toBe(150)
  })
  test('cesto vazio é recusado', () => {
    expect(validarEncomenda({}, 'Rua das Flores 12')).toBe(
      'Escolhe pelo menos uma peça.',
    )
  })
  test('morada curta é recusada', () => {
    expect(validarEncomenda({ 1: 1 }, 'Rua')).toBe(
      'Indica a morada de entrega.',
    )
  })
  test('encomenda válida passa', () => {
    expect(validarEncomenda({ 1: 1 }, 'Rua das Flores 12')).toBeNull()
  })
  test('itens no formato da função', () => {
    expect(itensParaEnviar({ 1: 2, 2: 0 })).toEqual([
      { produto_id: 1, quantidade: 2 },
    ])
  })
  test('o dinheiro aparece com duas casas decimais', () => {
    expect(dinheiro(45)).toMatch(/45,00/)
  })
})
