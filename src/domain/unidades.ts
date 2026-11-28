// Utilidades de unidades. Convención de la app: pesos en kg con 1 decimal.

/** Redondea un peso en kg a 1 decimal (ej. 62.46 → 62.5). */
export function redondearKg(kg: number): number {
  return Math.round(kg * 10) / 10
}

// --- Libras (fase 12): algunas máquinas marcan lb. Se guarda siempre en kg; lb solo al mostrar y escribir ---
export const KG_POR_LB = 0.45359237
/** Las placas de las máquinas en libras suelen ir de 5 en 5. */
export const PASO_LB = 5

/** kg → lb redondeado a 0.5 (así 45.4 kg vuelve a mostrarse como 100 lb). */
export function kgALb(kg: number): number {
  return Math.round((kg / KG_POR_LB) * 2) / 2
}

/** lb → kg con 1 decimal, como se guarda. */
export function lbAKg(lb: number): number {
  return redondearKg(lb * KG_POR_LB)
}

/** Peso para mostrar: "45 kg" o "100 lb". */
export function textoPeso(kg: number, enLb = false): string {
  return enLb ? `${kgALb(kg)} lb` : `${kg} kg`
}
