import { describe, expect, it } from 'vitest'
import { kgALb, lbAKg, redondearKg, textoPeso } from '../unidades'

describe('redondearKg', () => {
  it('redondea a 1 decimal', () => {
    expect(redondearKg(62.46)).toBe(62.5)
    expect(redondearKg(62.44)).toBe(62.4)
  })

  it('deja igual los enteros', () => {
    expect(redondearKg(80)).toBe(80)
  })
})

describe('libras', () => {
  it('convierte ida y vuelta sin perder el número de la máquina', () => {
    for (const lb of [5, 10, 45, 100, 105, 150, 220, 2.5]) expect(kgALb(lbAKg(lb))).toBe(lb)
  })

  it('guarda en kg con 1 decimal', () => {
    expect(lbAKg(100)).toBe(45.4)
    expect(kgALb(20)).toBe(44)
  })

  it('muestra el peso en la unidad elegida', () => {
    expect(textoPeso(45.4)).toBe('45.4 kg')
    expect(textoPeso(45.4, true)).toBe('100 lb')
  })
})
