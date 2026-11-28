import { useLiveQuery } from 'dexie-react-hooks'
import { normalizarPesoCorporal } from '../../domain/perfil'
import type { BodyWeightEntry, Profile } from '../../domain/tipos'
import { db } from '../db'

/** Perfil guardado; null si aún no existe, undefined mientras carga. */
export function usePerfil(): Profile | null | undefined {
  return useLiveQuery(async () => (await db.perfil.get(1)) ?? null)
}

/** Guarda el perfil del formulario. `ultimaCopia` y `ejerciciosEnLb` no se editan ahí: se conservan los guardados. */
export async function guardarPerfil(perfil: Profile): Promise<void> {
  await db.transaction('rw', db.perfil, async () => {
    const actual = await db.perfil.get(1)
    await db.perfil.put({
      ...perfil,
      ultimaCopia: actual?.ultimaCopia,
      ejerciciosEnLb: actual?.ejerciciosEnLb,
      actualizado: new Date().toISOString(),
    })
  })
}

/** Cambia un ejercicio entre kg y lb. Sin perfil no hace nada (no se puede entrenar sin él). */
export async function alternarLb(ejercicioId: string): Promise<void> {
  await db.transaction('rw', db.perfil, async () => {
    const actual = await db.perfil.get(1)
    if (!actual) return
    const lista = actual.ejerciciosEnLb ?? []
    const ejerciciosEnLb = lista.includes(ejercicioId) ? lista.filter((id) => id !== ejercicioId) : [...lista, ejercicioId]
    await db.perfil.update(1, { ejerciciosEnLb })
  })
}

/** Último peso corporal registrado (o null). */
export function useUltimoPeso(): BodyWeightEntry | null | undefined {
  return useLiveQuery(async () => (await db.pesosCorporales.orderBy('fecha').last()) ?? null)
}

/** Registra el peso de hoy. Si ya había uno hoy, lo reemplaza. Devuelve false si no es válido. */
export async function registrarPeso(kg: number, ahora = new Date()): Promise<boolean> {
  const valor = normalizarPesoCorporal(kg)
  if (valor === null) return false
  const hoy = ahora.toISOString().slice(0, 10)
  await db.transaction('rw', db.pesosCorporales, async () => {
    const deHoy = await db.pesosCorporales.where('fecha').startsWith(hoy).first()
    if (deHoy?.id !== undefined) await db.pesosCorporales.update(deHoy.id, { kg: valor, fecha: ahora.toISOString() })
    else await db.pesosCorporales.add({ kg: valor, fecha: ahora.toISOString() })
  })
  return true
}

/** Todos los pesos corporales, del más antiguo al más reciente (para la gráfica). */
export function usePesosCorporales(): BodyWeightEntry[] | undefined {
  return useLiveQuery(() => db.pesosCorporales.orderBy('fecha').toArray())
}
