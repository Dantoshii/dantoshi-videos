# Dantoshi: producción automática de videos bíblicos

Canal: **Dantoshi** (YouTube Shorts y TikTok). Idioma: español. Público: hispanohablante cristiano y curioso.
Preparar **2 videos diarios, de lunes a domingo, para las 10:00 y las 15:00 hora de Nicaragua (America/Managua, UTC-6)**, en YouTube y TikTok, por Buffer. **Modo con revisión:** los videos se dejan como **borradores** en Buffer; el dueño del canal los revisa y los aprueba él mismo. **Nunca publicar ni programar directamente.**

## Rutina diaria (la ejecuta la tarea programada)
1. `bash setup.sh` (instala lo necesario si falta).
2. Abrir `temas.json` y tomar los **2 primeros temas con estado "pendiente"**. Si quedan menos de 6 pendientes, investigar temas populares del nicho (WebSearch) y agregar 10 nuevos al final, sin repetir.
3. Para cada tema, escribir el plan en `planes/AAAA-MM-DD_a.json` (10:00) y `planes/AAAA-MM-DD_b.json` (15:00) con el formato de abajo.
4. `python pipeline/make_video.py planes/<archivo>.json` → produce `salida/<id>.mp4` y `salida/<id>_preview.jpg`. Revisar la vista previa (leer la imagen): si una escena sale negra, quemada o con texto cortado, corregir el plan y volver a generar.
5. Subir cada MP4 como archivo de un *release* de GitHub (`gh release create <id> salida/<id>.mp4 --title "<título>" --notes ""` en este repositorio) y usar el enlace de descarga directa `https://github.com/<dueño>/<repo>/releases/download/<id>/<id>.mp4`.
6. Con el conector de Buffer (organización "My organization"), crear las publicaciones **como borrador** (`saveToDraft: true`) con `mode: customScheduled` y `schedulingType: automatic`, para que el dueño solo tenga que aprobarlas:
   - YouTube (canal "Dantoshi"): `metadata.youtube = {type: "short", title: <título ≤ 100 caracteres con #Shorts>, categoryId: "27" (Educación), privacy: "public", madeForKids: false}`, `text` = descripción con hashtags.
   - TikTok (canal "d4ikiro"): `text` = descripción corta + 5-6 hashtags, `metadata.tiktok.title` = título.
   - `dueAt`: el mismo día a las `T10:00:00-06:00` y `T15:00:00-06:00`. Si esa hora ya pasó, usar el día siguiente.
   - El plan gratuito permite 10 publicaciones programadas a la vez: programar solo las del día.
7. Marcar los temas como `"publicado"` con la fecha en `temas.json`, añadir una línea a `registro.md` (fecha, hora, tema, enlaces), y hacer commit + push de `planes/`, `temas.json` y `registro.md` (no subir `salida/` ni `trabajo/`).
8. Si algo falla (render, Buffer, GitHub), anotarlo en `registro.md` y no dejar en Buffer un video defectuoso.
9. Terminar con un resumen breve: los 2 temas, los títulos, los enlaces de los videos y la indicación de que están como borradores en Buffer esperando aprobación.

## Reglas de contenido (lo que funciona en el canal)
- Datos del canal: lo bíblico rinde más que lo de misterio general; los temas **oscuros o polémicos** (Lucifer, "¿es pecado…?") tienen el doble de likes; el gran problema es que **casi no hay comentarios**.
- **Gancho en el segundo 0:** la frase más fuerte, sin saludo, con texto grande en pantalla (`overlay.hook`). En los primeros 5 segundos, un **bucle abierto** ("y lo que pasa al final, casi nadie lo sabe").
- **Versículos exactos** (Reina-Valera 1960) en tarjetas (`overlay.card`). No inventar citas. Si hay interpretaciones distintas, presentarlas con equilibrio.
- **Final con encuesta binaria por emoji** (`overlay.poll`): "comenta X si…, o Y si…". Nunca terminar solo con "¿tú qué crees?".
- Duración total **55 a 65 segundos** (unas 140-160 palabras de narración en 6-8 escenas). Sin silencios largos.
- Voz `em_alex` (Kokoro). **Sin música** y **sin ruidos de fondo continuos** (al dueño no le gustan); solo efectos puntuales (ya los pone `pipeline/sfx.py`).
- Escribir los números de capítulo y versículo **con palabras** en la narración ("Juan, capítulo dos"); en las tarjetas, con cifras.

## Palabras que TikTok penaliza (no usarlas ni en la voz ni en el texto)
| Evitar | Usar |
|---|---|
| matar, asesinar, asesinato | quitar la vida, derrotar, acabar con |
| suicidio, se suicidó | terminó su vida, decidió irse |
| muerte violenta, sangre, sangriento, degollar, cadáver | cayó, fue derrotado, dejó este mundo |
| armas, pistola, cuchillo (fuera del relato bíblico) | espada (bíblico está bien), arma → "instrumento" |
| sexo, sexual, violación, prostituta | relaciones, inmoralidad, "mujer de mala fama" |
| drogas, droga | sustancias |
| satánico, ritual satánico, invocar demonios | prácticas oscuras, ocultismo |
| demonio / diablo / Satanás / infierno | **sí se pueden usar** en contexto bíblico, sin imágenes gráficas |
- Nada de imágenes gráficas: la violencia se muestra con luz, choques y siluetas; nunca sangre ni heridas.

## Formato del plan (`planes/*.json`)
```json
{"id": "2026-12-04_a", "title": "¿…? Esto dice la Biblia 😳 #Shorts",
 "youtube_text": "descripción larga con versículos y hashtags",
 "tiktok_text": "descripción corta + 5-6 hashtags",
 "scenes": [
  {"text": "narración de la escena",
   "preset": "goblet", "params": {"toWine": true},
   "overlay": {"hook": {"l1": "¿TOMAR", "l2": "ES PECADO? 🍷", "color": "#ff3a4a"},
               "title": "Título corto (2-5 palabras)",
               "card": {"ref": "Juan 2:9", "text": "«…versículo…»", "at": 1.5},
               "pills": [{"text": "Dato corto", "at": 2, "bg": "#d8a441", "fg": "#120a05", "y": 1650}],
               "big": {"text": "0", "sub": "versículos sobre…", "at": 1.5},
               "poll": {"a": "🔥 Opción A", "b": "💀 Opción B", "at": 1.0, "footer": "Comenta y sígueme"}}}]}
```
- Escena 1: solo `hook` (+ una pill de bucle abierto). Escenas intermedias: `title` + `card` o `pills`. Última escena: `title` + `poll`.
- **No superponer:** la `card` ocupa aprox. y=1400-1720. Si una escena lleva `card` y `pills`, pon las pills en `y: 1820` (una sola) o no las uses. Revisa siempre la vista previa buscando textos encimados.

## Personajes (pedido del dueño: usarlos SIEMPRE)
Cada video debe dramatizar la historia con personajes 3D en al menos la mitad de las escenas, variando escenarios y planos.
`characters` {bg:"desert"|"night"|"temple"|"cave"|"sky"|"fire", cam:"wide"|"close"|"pan"|"orbit"|"low", focus:índice, fx:"smoke"|"fire"|"motes",
 cast:[{x, z, ry, look:{robe:"#hex", skin:"#hex", hair:"#hex", beard:true|false, head:"turban"|"hood"|"crown", halo, staff, ghost, scale}, action:"idle"|"talk"|"point"|"raise"|"pray"|"kneel"|"shock"|"heal"|"sad"|"angry", actionAt, before, walkTo:[x,z], walkAt, walkDur, appearAt}]}
- Ejemplo de reparto: Jesús {robe:"#e8e4d8", hair:"#4a2e1a", halo:true}; fariseo {robe:"#2a2a3a", head:"turban"}; rey {head:"crown"}; mujer {beard:false, head:"hood"}; difunto o aparición {ghost:true, hair:"#e8e8f0"}.

## Estilo cómic/manga (preferido por el dueño desde dic. 2026)
Añadir `"style": "comic"` en la raíz del plan: personajes con sombreado cel, ojos estilo anime y tinta, trama de puntos, viñetas con borde, cartelas amarillas (`title`), globos de diálogo (`pills`: fondo oscuro = globo de grito con picos), números grandes (`big`) y botones de encuesta de cómic.
Extras del overlay en este modo: `sfx: [{text:"¡CRASH!", at, x, y, size, color, rot, dur, burst}]` (onomatopeya con estallido + líneas de acción) y `speed: true` (líneas de acción toda la escena). Fuente: Bangers (OFL) en `pipeline/fonts/`.

## Escenas 3D disponibles (`preset` y `params`)
`ecg` (monitor cardíaco que se apaga) · `tattoo` · `bible` {left, right, lines[], cover:"#hex"} · `bible_flip` {pages[]} · `tablet` {title, lines[] (máx. 7 líneas cortas), red} · `altar_fire` · `law_grace` {scroll} · `temple` · `drop` {color:"gold"|"ink"} · `dark_vs_light` · `heart` · `hourglass` · `dust_spirit` · `crosses` · `clouds_orb` · `abyss` · `tomb_night` · `tomb_open` · `two_doors` {right:"red"} · `sprout` · `trumpet` · `holy_city` · `light_tunnel` {color:"red"} · `garden_tree` {flood} · `angels` {dark} · `goblet` {toWine} · `giant` · `chains` {color:"gold"} · `cave_candle` {appearAt} · `carved_text` {text, size} · `scroll_fire` {title, lines[]}
- Para escenas nuevas se puede añadir un preset en `pipeline/presets.js` y ejecutar `python pipeline/build_engine.py`.
