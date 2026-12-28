# Cambios de GymCoach

Formato: fecha, Agregado / Cambiado / Corregido. Versiones con [semver](https://semver.org/lang/es/); 0.x = fase de desarrollo.

## [0.13.0] - 2026-12-28
### Cambiado
- Rutinas de 3 días: ahora son Empuje / Tirón / Pierna (antes Full Body A/B/A), con 7 ejercicios por día. 2 días sigue en Full Body.
- Orden de los ejercicios en las rutinas generadas: primero los compuestos, después los analíticos y el core al final.
- Aplica al regenerar la rutina.

## [0.12.0] - 2026-12-20
### Agregado
- 19 máquinas del gym en la biblioteca (pec deck, hack squat, curl femoral sentado, laterales en polea, etc.), con fotos.
- Registrar en libras por ejercicio: botón kg | lb en cada tarjeta de Entrenar. Todo se sigue guardando en kg.
- Ayuda del RPE: «RPE ?» explica qué significa cada número.
### Cambiado
- Técnica más completa en los 62 ejercicios: 5 pasos y 3–4 errores comunes.
- Rutinas para ganar músculo: el generador usa las máquinas y prioriza ejercicios con el músculo estirado (curl femoral sentado, tríceps sobre la cabeza, laterales en polea). Full Body B suma laterales. Aplica al regenerar la rutina.

## [0.11.0] - 2026-11-17
### Agregado
- Pago del gym en Perfil: registras el pago (hoy u otra fecha, monto opcional) y ves cuándo vence y cuántos días faltan. Aviso en Entrenar 3 días antes o si ya venció.
- El pago puede ser por semana, quincena o mes.
### Cambiado
- Copia de seguridad v3: incluye los pagos. Las copias v1 y v2 se siguen pudiendo importar.
### Corregido
- Después de entrenar, el día siguiente ya no dice «Toca hoy», sino «Toca mañana».

## [0.10.0] - 2026-11-08
### Agregado
- Volumen semanal por grupo muscular: en Rutina (planificado, con aviso si queda corto o alto) y en Progreso (hecho esta semana frente a lo planificado).
- Ejercicios por tiempo: la plancha entra en la rutina (3 × 20–45 s), con cronómetro en la sesión y progresión de 5 en 5 s.
- Medidas corporales (cintura, cadera, pecho, brazo y muslo) en Progreso › Cuerpo, con gráfica y cambio desde el inicio.
### Cambiado
- La sección «Peso» de Progreso ahora se llama «Cuerpo» (peso y medidas).
- Copia de seguridad v2: incluye las medidas. Las copias v1 se siguen pudiendo importar.
- Base de datos v4 (tabla nueva `medidas`, sin migración de datos).
### Quitado
- `.gitkeep` sobrantes; `seriesPorGrupo` pasó del generador a `volumen.ts`.

## [0.9.0] - 2026-11-08
### Agregado
- Cambiar la fecha de una sesión terminada desde el historial.
- Registrar una sesión olvidada: día de la rutina, fecha, hora y duración; las series se completan después.
- Añadir días a la rutina (copia de otro día) y quitarlos.
### Cambiado
- `@types/node` 26.

## [0.8.0] - 2026-11-08
### Agregado
- Editar las series de una sesión terminada, calendario con racha semanal y edición manual de la rutina.

## Fases 0–7 - 2026-11-08
- Ver `docs/progreso.md`.
