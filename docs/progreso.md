# Progreso de GymCoach

## Estado actual: Fase 13 completada (2026-12-28) · v0.13.0
- **3 días = Empuje / Tirón / Pierna** (2026-12-28, pedido del usuario): plantillas `PUSH_3`, `PULL_3` y `PIERNA_3` con 7 huecos cada una (≈ 9 series de pecho, 12 de espalda y 9 de cuádriceps a 60 min). Cada grupo se entrena 1×/semana. 2 días sigue en Full Body A/B. Ya no hay días repetidos en los splits generados.
- **Orden de los ejercicios**: en todas las rutinas generadas van primero los compuestos, después los analíticos y el core al final. Se probó poner los analíticos primero (preagotamiento), pero se revirtió el mismo día: los estudios no muestran más músculo, el ejercicio que va primero gana más fuerza y, con los compuestos cansados, la progresión y el aviso de descarga (que miran su 1RM) leerían una falsa pérdida de fuerza. El recorte por tiempo no cambió. Solo afecta a rutinas nuevas: hay que regenerar en Rutina. Con test.
- 193 tests. Comprobado en la página publicada (rutina de 3 días en el orden correcto). En el navegador integrado el service worker no se registra (probable limitación del panel): **comprobar en el teléfono** que llega el aviso de versión nueva.

## Fase 12 (2026-12-20) · v0.12.0
- **Máquinas del gym del usuario** (2026-11-27): 19 ejercicios nuevos en `exercises.json` (62 en total), con fotos de free-exercise-db. Pecho: press inclinado en máquina, pec deck, press en polea. Espalda: remo en T, pullover en polea, jalón estrecho. Hombro: laterales en polea. Brazos: curl en polea, curl martillo en polea, tríceps con cuerda sobre la cabeza. Pierna: hack squat, curl femoral sentado, abductores (cuenta como glúteo), aductores (como cuádriceps), gemelos sentado, gemelos en prensa, patada de glúteo en polea, sentadilla en Smith. Core: silla romana (peso corporal, como dominadas). El generador no cambió: salen en «⇄ Cambiar» y «Añadir ejercicio».
- **Libras** (2026-11-27): `kgALb` (redondea a 0.5 lb), `lbAKg` (1 decimal) y `textoPeso` en `unidades.ts`, con tests (ida y vuelta exacta). `Profile.ejerciciosEnLb` (opcional, sin cambio de Dexie; `guardarPerfil` lo conserva) y `alternarLb` en `repos/perfil.ts`. Todo se guarda en kg. En lb, `sugerencia` sube +5 lb y baja −10 % redondeado a 5 lb con textos en lb, y `seriesCalentamiento` redondea a 5 lb (con tests). `empezarSesion` lee la lista del perfil y `cambiarEjercicioEnSesion` recibe `enLb`. UI: botón **kg | lb** en cada tarjeta de Entrenar (no en peso corporal ni por tiempo). Al cambiarlo se rehace el texto de la sugerencia (salvo en descarga). Progreso, historial y edición siguen en kg.
- **Ayuda del RPE**: «RPE ?» en la cabecera de las series abre `AyudaRpe` (10 = ninguna rep más … 6 = 4 o más, y el objetivo de hoy).
- **Técnica de los ejercicios**: los 62 ejercicios tienen ahora 5 pasos y 3–4 errores comunes, con texto propio (no copiado de ningún libro). Llegan solos a la app instalada vía `sincronizarBiblioteca`. `*.pdf` en `.gitignore` (el repo es público).
- **Selección para hipertrofia** (2026-12-20): el generador ahora usa las máquinas y prioriza los ejercicios que trabajan el músculo estirado o con tensión constante: hack squat, curl femoral sentado, pec deck, laterales en polea, jalón estrecho, tríceps sobre la cabeza y gemelos en prensa. Full Body B suma laterales (deltoides 2×/semana). Sin gym se cae a las mancuernas como antes. Solo afecta a rutinas nuevas: hay que regenerar en Rutina. Con test.
- 193 tests. **Falta probar en el teléfono** el botón kg | lb y la ayuda del RPE.

## Fase 11 (2026-11-17) · v0.11.0
- **Pago del gym**: `GymPayment { fecha, monto? }` y **Dexie v5** con la tabla `pagos` ('++id, fecha'). `src/domain/pagos.ts` (con tests): `vencimiento` = mismo día del mes siguiente (31 ene → 28/29 feb), `estadoPago` (último pago, vencimiento y días que faltan; negativo = vencido), `fechaDePago` (no acepta fechas futuras) y `leerMonto`. El vencimiento cuenta desde la fecha del pago, no desde el vencimiento anterior. `repos/pagos.ts`. Tarjeta «💳 Pago del gym» en Perfil (`PagoGym.tsx`: «Pagué hoy» u otra fecha, monto opcional, borrar el último) y `AvisoPago` en el selector de día de Entrenar a ≤ 3 días o vencido. Copia de seguridad **v3** con `pagos`; v1 y v2 se importan con pagos vacíos.
- **Periodo del pago** (2026-11-17): `GymPayment.periodo` opcional (`semana` | `quincena` | `mes`; sin valor = mes, así los pagos anteriores siguen igual; no es índice, Dexie sigue en **v5**). Semana = +7 días y quincena = +15 días (no el 1 y el 16 de cada mes). En la tarjeta se elige con chips y por defecto queda el periodo del último pago. El respaldo valida el periodo.
- **«Toca mañana»**: `etiquetaSugerido` en `sesion.ts` (con test). Si la última sesión terminada empezó hoy (día local), el día sugerido en Entrenar dice «Toca mañana» en vez de «Toca hoy». No mira los días de descanso.
- Dexie **v5**. 186 tests. Workflow con acciones actualizadas (checkout/setup-node v7, upload-pages-artifact/deploy-pages v5).

## Fase 10 (2026-11-08) · v0.10.0
- **Limpieza**: fuera los `.gitkeep` sobrantes. `seriesPorGrupo` se movió a `src/domain/volumen.ts`, donde ahora sí se usa.
- **Volumen semanal**: `volumen.ts` (`seriesPorGrupo`, `seriesHechasSemana` desde el lunes, `volumenSemanal`, `rangoSemanal`; con tests). El grupo principal cuenta 1 serie y cada secundario 0.5. Rango: 10–16 en grupos grandes y 6–16 en bíceps, tríceps, gemelos y core. `src/ui/VolumenSemanal.tsx`: desplegable «📊 Volumen semanal» en Rutina (con estado y consejo) y chip «Volumen» en Progreso (hecho frente a planificado).
- **Por tiempo**: `src/domain/medida.ts` (`EJERCICIOS_POR_TIEMPO` = plancha; reemplaza a `NO_PRESCRIBIBLES`). En estos ejercicios **`reps` guarda segundos** (SetLog, repsMin/repsMax, sugerencias), así que no hubo cambio de esquema. Prescripción 3 × 20–45 s RPE 8 con 60 s de descanso; el editor va de 10 a 180 s en pasos de 5; al editar una sesión se aceptan hasta 600 s. Progresión: +5 s; con lastre al tope sube kg. No cuenta para el 1RM ni para el volumen; el récord es el mayor tiempo. La plancha es la 1.ª opción de `CORE`. UI: `CronometroSerie.tsx` (▶, avisa al llegar al objetivo y ⏹ guarda y marca la serie), columnas «Seg» y gráfica «Mejor tiempo».
- **Medidas**: `BodyMeasurement { fecha, cm: {cintura, cadera, pecho, brazo, muslo} }` y **Dexie v4** con la tabla `medidas` ('++id, fecha'). `medidas.ts` (con tests): validación de 10–250 cm y resumen con cambios. `repos/medidas.ts`: un registro por día local (se combina si mides dos veces). Progreso › «Cuerpo» (antes «Peso»): peso + `Medidas.tsx` (formulario, tarjetas, gráfica por zona y borrar el último). Copia de seguridad **v2** con `medidas`; las v1 se importan con medidas vacías.
- Dexie **v4**. 174 tests. Build: JS inicial ≈ 129 KB gzip; precache de 100 archivos (1.8 MB).

## Fase 9 (2026-11-08)
- **Cambiar fecha**: `cambiarFecha` y `fechaLocal` en `edicionSesion.ts` (con tests). Conserva la hora y la duración y no acepta días futuros; si hoy quedaría en el futuro, termina ahora. «📅 Cambiar fecha» en el detalle del historial (`cambiarFechaSesion`).
- **Sesión olvidada**: `sesionOlvidada` en `sesion.ts` (con tests). Queda terminada, sin `sugerencias`. Las series vienen con lo sugerido según el historial **anterior** a esa fecha y **sin marcar**. Duración 10–240 min y nunca termina después de ahora. «➕ Registrar sesión olvidada» en Historial (`SesionOlvidada.tsx`) pide día, fecha, hora y duración y después abre el detalle. Una sesión sin series hechas se abre directamente en modo edición.
- **Días de la rutina**: `agregarDia` (copia de otro, al final, máximo 7; mantiene el nombre, así que cambia junto a su original) y `quitarDia` (queda al menos 1) en `edicionRutina.ts` (con tests). «Añadir un día» al final de Rutina y «Quitar este día» en el modo edición de cada día. `siguienteDia` va en ciclo, así que sigue funcionando.
- **Mantenimiento**: `@types/node` 26. `npm audit`: 6 avisos (moderados/bajos) en `workbox-build` (dependencia de `vite-plugin-pwa`), que solo se usa al compilar y no llega a la app. El arreglo que propone baja a vite-plugin-pwa 1.1, así que no se aplicó. Se creó `CHANGELOG.md`.
- Dexie sigue en **v3**. Build: JS inicial ≈ 127 KB gzip.

## Fase 8 (2026-11-08)
- **Editar sesiones terminadas**: `src/domain/edicionSesion.ts` (`normalizarSerie`, `editarSerie`, `hayCambios`; con tests). En el detalle del historial, «✏️ Editar series»: borrador local con kg/reps/RPE/✓, + serie y ×. Se guarda todo junto (`editarSesionTerminada`). Récords y progresión se recalculan solos. `CampoNumero` pasó a `src/ui/`.
- **Calendario**: `src/domain/calendario.ts` (`mesCalendario` con semanas que empiezan en lunes y hora local, `rachaSemanas`; con tests). Chip «Calendario» en Progreso: mes con ◀ ▶, días entrenados en lima y, al tocar un día, sus sesiones. «🔥 N semanas seguidas»: la semana en curso no rompe la racha. La sección elegida se recuerda en `sessionStorage`.
- **Rutinas propias**: `src/domain/edicionRutina.ts` (con tests). Se puede editar series 1–6, reps 1–30, RPE 5–10 y descanso 30–300 s (pasos de 15), reordenar ↑↓, quitar (queda al menos 1) y añadir ejercicios (no la plancha ni repetidos), renombrar el día y la rutina. **Los cambios de ejercicios se aplican a todos los días con el mismo nombre**; renombrar un día lo separa de los demás. No se añaden ni quitan días. `Routine.personalizada` (opcional): el aviso al regenerar lo menciona. UI: «✏️ Editar día» en cada tarjeta (`EditorDia.tsx`) y ✏️ junto al nombre.
- Dexie sigue en **v3**. Build: JS inicial ≈ 126 KB gzip.

## Fase 7 (2026-11-08)
- **Calentamiento**: `src/domain/calentamiento.ts` (con tests). Solo compuestos con carga: 40 % × 8, 60 % × 5 y 80 % × 3 del peso de la 1.ª serie, redondeado al incremento (`incrementoKg`). Con < 20 kg, 1 serie al 50 %. Desplegable «🔥 Calentamiento» en la tarjeta hasta marcar la primera serie; no se registra.
- **Notas**: `WorkoutSession.notasEjercicio` (opcional, sin índice: Dexie sigue en **v3**). `src/domain/notas.ts` (`conNotaEjercicio`, `ultimaNota`, con tests). En la tarjeta: «📝 Añadir nota» y «La última vez: …». Nota de la sesión en el resumen (`guardarNotaSesion`, sirve también en sesiones terminadas). Se ven en el detalle del historial.
- **Recordatorio de copia**: `Profile.ultimaCopia`, que se guarda al exportar y al importar. `guardarPerfil` la conserva (el formulario no la pisa). `necesitaCopia`/`textoUltimaCopia` en `respaldo.ts` (con tests): avisa si nunca hubo copia y hay ≥ 3 sesiones, o si la copia tiene 14+ días y hay sesiones posteriores. Aviso en el selector de día de Entrenar y «Última copia: …» en Tus datos.
- **Instalación**: `src/ui/instalacion.ts` (`detectarPlataforma` con tests; `beforeinstallprompt` se escucha desde `main.tsx`). Tarjeta «📲 Instala la app» en Perfil: botón en Android/Chrome y pasos para iOS; se oculta si ya está instalada. Meta tags `apple-mobile-web-app-*` y manifest con `id`, `scope` y `categories`. **Falta probarla en un teléfono real.**
- Build: JS inicial ≈ 124 KB gzip.

## Fase 6 (2026-11-08)
- **PWA** con `vite-plugin-pwa` (generateSW, `registerType: 'prompt'`): precache de todo (JS, incluido el chunk de Progreso, CSS, iconos y fotos; ~100 archivos, 1.8 MB). Manifest con `start_url: /#/entrenar`. Iconos generados (mancuerna lima) en `public/` (`pwa-192/512`, maskable, apple-touch-icon y favicon.svg). `src/ui/AvisoActualizacion.tsx` avisa de una versión nueva y no recarga sola, para no cortar una sesión.
- **Cambiar un ejercicio en la sesión** (máquina ocupada): `cambiarEjercicioEnSesion` en `sesion.ts` (con tests). Solo afecta a la sesión de hoy: conserva las series hechas del original (queda su tarjeta con esas series) y el nuevo hace las que faltan, con su prescripción y su sugerencia de peso. En descarga no vuelve a dividir las series. UI: botón "⇄ Cambiar" en cada tarjeta. `OpcionesCambio` pasó a `src/ui/` (se usa en Rutina y en Entrenar).
- **Copia de seguridad**: `src/domain/respaldo.ts` (formato v1, `validarRespaldo` con mensajes en español, con tests) y `src/data/repos/respaldo.ts` (exportar en una transacción; importar todo o nada, reemplaza y conserva los ids). Sección "Tus datos" en Perfil: antes de importar pide confirmación y descarga una copia de lo actual. La biblioteca no se exporta.
- Dexie sigue en **v3**. Build: JS inicial ≈ 122 KB gzip.

## Fase 5 (2026-11-08)
- Dominio: `src/domain/progresion.ts` (con tests):
  - `sugerencia` aplica la doble progresión. **Sube** si llegaste al tope del rango en todas las series con RPE ≤ 8. **Mantiene** el peso y pide +1 rep si estás dentro del rango. **Baja** un 10 % si quedaste bajo el mínimo en más de la mitad de las series en 2 sesiones seguidas. Un ejercicio **nuevo** empieza en 0 kg con RPE 6. En peso corporal sin lastre se progresa en reps.
  - `incrementoKg`: 2 kg con mancuernas, 2.5 kg en compuestos y 1 kg en accesorios de gym.
  - `estadoDescarga` se recomienda tras 6 semanas sin descarga o si el 1RM de un compuesto baja 2 sesiones seguidas. La descarga queda activa 7 días desde su primera sesión y se hace con la mitad de las series y el mismo peso.
- `sesion.ts`: `nuevaSesion(rutina, dia, historial, { ejercicios, descarga, ahora })` guarda `sugerencias` y `descarga` en la sesión. Las sesiones de descarga no cuentan para la progresión.
- `generador.ts`: `opcionesDeCambio` (alternativas, después otros ejercicios del mismo grupo, con tu equipo y sin repetir en el día) y `cambiarEjercicio` (cambia en todos los días con el mismo nombre y conserva las series).
- Datos: Dexie sigue en **v3** (solo campos opcionales que no son índices). Nuevo: `actualizarRutina`. `empezarSesion` recibe el parámetro `descarga`.
- Interfaz:
  - Entrenar: línea de sugerencia por ejercicio (colores según el tipo), aviso de descarga con interruptor en el selector de día y banner durante la sesión.
  - Rutina: botón "Cambiar" en cada ejercicio.
- Build: JS inicial ≈ 119 KB gzip.

## Fase 4 (2026-11-08)
- Dominio: `src/domain/progreso.ts` (con tests): `historialEjercicio` (1RM, volumen y mejor serie por sesión), `recordsPorEjercicio` (mayor 1RM y mejor kg × reps; en peso corporal, más reps), `recordsNuevos` (la primera vez que se hace un ejercicio no cuenta; igualar tampoco), `ejerciciosRealizados`, `sesionesEnDias`.
- Datos: sin cambio de esquema (Dexie sigue en **v3**). Hooks nuevos: `useSesionesTerminadas`, `useSesion`, `borrarSesion` y `usePesosCorporales`.
- Pantalla Progreso (`src/features/progreso/`), cargada con `lazy()`: resumen (sesiones en 7 y 30 días, ejercicios con récord) y 3 secciones: Historial (detalle en `#/progreso/<id>`, se puede borrar), Ejercicios (selector, chips 1RM/Volumen/Reps, récords, últimas 5 sesiones) y Peso.
- `GraficaLinea.tsx`: Recharts con una sola serie por gráfica (sin doble eje). Para peso corporal sin lastre solo se muestran reps.
- Resumen de Entrenar: tarjeta "🏆 ¡Nuevo récord!".
- Build: JS inicial ≈ 117 KB gzip; chunk de Progreso (Recharts) ≈ 108 KB gzip, se descarga solo al abrir la pestaña.

## Fase 3 (2026-11-08)
- Dominio: `src/domain/fuerza.ts` (Epley 1–12 reps, volumen, mejor 1RM) y `src/domain/sesion.ts` (día que toca, series iniciales con kg/reps de la última vez, agregar/quitar serie, temporizador, resumen). Con tests.
- `WorkoutSession` ahora guarda `estado` (en_curso | terminada), `diaIndice`, `fin`, `descansoHasta` y una copia del plan del día (`ejercicios`).
- Dexie **versión 3**: tabla `sesiones` ('++id, fecha, estado'). La sesión en curso se guarda en cada cambio con `modificarSesion` (transacción sobre lo último guardado: evita pisar cambios).
- Pantalla Entrenar (`src/features/entrenar/`): selector de día ("Toca hoy"), tarjetas con kg/reps/RPE/✓, + serie / quitar, barra de descanso fija (±15 s, saltar, vibración + pitido; el audio se prepara al tocar ✓ por las reglas del navegador), pantalla encendida (Wake Lock) y resumen final.
- Peso corporal: el campo kg es el lastre extra (0 = sin lastre), así que no suma volumen.
- Build: JS ≈ 115 KB gzip.

## Fase 2 (2026-11-08)
- Generador en `src/domain/generador.ts` (con tests): split por días (2–3 Full Body A/B, 4 Torso/Pierna, 5 Empuje/Tirón/Pierna + Torso/Pierna; 6 se limita a 5).
- Plantillas de días con "huecos" = listas de ejercicios por preferencia; se elige el primero con el equipo del perfil, sin repetir en el día y, si se puede, en la semana. La plancha no entra (se mide en segundos).
- Compuestos 3×6–10 RPE 7, 150 s; accesorios 3×10–15 RPE 8, 75 s (2 series con 5 días). Tiempo: 5 min de calentamiento + 2.5 min/serie + cardio; `ajustarATiempo` recorta accesorios y después compuestos.
- Pérdida de grasa: `cardioMin` (10–20) en cada día. Volumen probado: 9–16 series/semana en pecho, espalda y cuádriceps.
- Dexie **versión 2**: tabla `rutinas` ('++id, creada'). Cada generación agrega una rutina nueva; la actual es la más reciente (`useRutinaActual`).
- Pantalla Rutina (`src/features/rutina/`): generar/regenerar, aviso si el perfil cambió, tarjetas por día y enlace a la ficha de cada ejercicio.
- Build: JS ≈ 112 KB gzip.

## Fase 1 (2026-11-08)
- Tipos de dominio en `src/domain/tipos.ts` (incluye `Routine`, `WorkoutSession`, `SetLog` para fases 2–3).
- `src/domain/biblioteca.ts` (filtros, alternativas, validación) y `src/domain/perfil.ts` (límites, valores por defecto), con tests.
- `src/data/exercises.json`: 43 ejercicios; un test valida su integridad (ids, alternativas, 3–5 pasos).
- Dexie **versión 1** (`src/data/db.ts`): `perfil`, `pesosCorporales`, `ejercicios`. La biblioteca base se copia con `bulkPut` al iniciar (`sincronizarBiblioteca`).
- Pantalla Perfil (objetivo, días, minutos, equipo, peso corporal) y biblioteca dentro de Perfil: `#/ejercicios` y `#/ejercicios/<id>`.
- Fichas con animación: 2 fotos (inicio/final) alternadas, de free-exercise-db (dominio público), en `public/ejercicios/` (~1.2 MB WebP). Campo `fotos` en el JSON; `pike_pushup` no tiene fotos. Botón de búsqueda en YouTube.
- Rutas con parámetro: `useRuta()` devuelve `{ ruta, param }`.
- Build: JS ≈ 109 KB gzip (Dexie + JSON).

## Fase 0 (2026-11-08)
- Proyecto Vite 8 + React 19 + TypeScript (estricto) + Tailwind 4 + Vitest 5.
- Lint con **oxlint** (viene por defecto en Vite; reemplaza a ESLint). Regla `no-explicit-any` activada.
- Navegación propia por hash (`#/rutina`, `#/perfil`…) en `src/ui/useRuta.ts`, sin librería de rutas.
- Barra inferior con 4 pestañas: Rutina, Entrenar, Progreso, Perfil (pantallas provisionales en `src/App.tsx`).
- Primer test de dominio: `redondearKg` (`src/domain/unidades.ts`).
- Build: JS inicial ≈ 69 KB gzip.

## Siguiente
Por definir. Pendiente: probar en el teléfono el botón kg | lb, la ayuda del RPE y una rutina regenerada (Empuje / Tirón / Pierna con 3 días); la instalación en iOS; el cronómetro de la plancha y el formulario de medidas. Revisar `npm audit` cuando salga una versión nueva de vite-plugin-pwa/workbox.

## Notas
- **Publicada en https://vegaguinaga.github.io/gymcoach/** (GitHub Pages, repo público). `.github/workflows/deploy.yml` corre los tests y el build con `BASE_PATH=/gymcoach/` en cada push a `main` y despliega. En local la base sigue siendo `/`.
- Node se instaló con nvm: en shells no interactivos hay que cargar `~/.nvm/nvm.sh` antes de `npm`.
