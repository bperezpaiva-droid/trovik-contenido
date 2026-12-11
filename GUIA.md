# Trovik AI · contenido automático

Cómo funciona (sin el Mac y casi sin gastar uso de Claude):

1. **Domingo (Claude, tarea «Estrategia semanal Trovik»)**: lee las estadísticas en Metricool (marca trovik.ai, brandId 8760039),
   escribe `semanas/AAAA-MM-DD/guion.json` (fecha del lunes) y lo sube a este repositorio.
2. **GitHub Actions** (`.github/workflows/build.yml`, gratis): al subir un `guion.json` genera la voz de Trovik
   (Qwen3-TTS, voz clonada de `motor/voz-trovik-ref.wav`), monta los reels y los carruseles y los deja en
   `semanas/AAAA-MM-DD/out/` con `out/manifest.json` (enlaces públicos raw.githubusercontent.com).
3. **Claude (tarea «Programar semana Trovik»)**: lee `manifest.json` y programa cada publicación en Metricool.
4. **Metricool** publica solo en Instagram.

## guion.json

```json
{"semana": "2026-12-14",
 "reels": [ {"id": "r01", "fecha": "2026-12-14T13:04", "palabra": "SELLOS",
             "texto": "Texto de la publicación con su CTA (Comenta SELLOS…)", "hashtags": "#a #b #c #d #e",
             "portada": {"eyebrow": "BARBERÍAS", "titulo": "Si tuviera una *barbería*…", "icono": "users"},
             "escenas": [ {"tipo": "...", "voz": "frase hablada", "cap": "subtítulo con *clave*", "paso": 1, ...} ] } ],
 "carruseles": [ {"id": "c01", "fecha": "2026-12-15T17:34", "texto": "...", "hashtags": "...",
                  "slides": [ {"tipo": "portada|punto|lista|linea|cta", ...} ] } ] }
```

- Horas: reels a las 13:04 y 21:04 cada día; carruseles a las 17:34 cada dos días (lun, mié, vie, dom).
- Cada reel 5-8 escenas. `voz` = lo que se dice (natural, con comas; «Primero:», «Segundo:», «Y tercero:»).
  `cap` = subtítulo en pantalla, más corto, con UNA palabra clave entre asteriscos. `paso` (1-3) pone el número grande.
- Iconos válidos: chat, users, shield, bolt, check, x, clock, cal, doc, arrow, spark, euro, q.

### Tipos de escena (reels)
| tipo | parámetros |
|---|---|
| persona | set (cocina, oficina, clinica, barberia, taller, gimnasio, tienda, bar, inmobiliaria, aula, vacio), persona (chef, cocinera, abogado, abogada, fisio, dentista, barbero, peluquera, mecanico, entrenador, agente, camarero, tendera, gestor, profe, cliente), cara (stress, happy, neutral, wow), saluda (bool), notas [hasta 4 textos cortos], insignia (nº de mensajes), contador {etiqueta, valor, color: "verde"/"naranja"}, pie {icono, texto} |
| movil | dia, hora, avisos [{app, titulo, texto (≤28 caracteres), icono}] |
| chat | nombre, sub, mensajes [{de: "cliente"/"negocio", texto, opciones [..], elegida}] |
| agenda | titulo, filas [{hora, texto, nueva}] |
| semana | titulo (calendario que se llena) |
| lista | titulo, filas [{nombre, sub, etiqueta, alerta}] (CRM) |
| checklist | titulo, items [..] |
| documento | nombre, sello (bool), firma (bool), listo (texto) |
| subir | titulo, archivo, sub |
| sellos | negocio, total, llenos, premio, aviso |
| google | consulta, resultados [{nombre, nota, sub}], destacado |
| comparar | izq {titulo, items [3]}, der {titulo, items [3]} |
| grafica | titulo, valores [0-1], etiquetas |
| titular | eyebrow, texto (con *clave*), tam |
| sector | sector («Las barberías»), texto |
| tarjetas | eyebrow, titulo, items [{icono, titulo, texto}] (máx 3) |
| cta | palabra, respuesta (con \n), boton — SIEMPRE la última escena (o `logo`) |
| logo | texto, boton |

### Tipos de diapositiva (carruseles, estilo fijo)
portada {eyebrow, titulo, texto, iconos[4]} · punto {num, etiqueta, titulo, texto, icono} ·
lista {eyebrow, titulo, items[2-4], marca: check/x} · linea {eyebrow, titulo, buena, filas [[hora, texto]×4]} ·
cta {titulo, texto, boton}. 6-8 diapositivas.

## Variedad (obligatorio)
Alterna formatos: (1) «Si tuviera un…» con persona → pasos → «X sabes. Lo difícil es Y» → cta; (2) `sector` al
principio; (3) solo `titular`/`tarjetas`; (4) `comparar`. No repitas formato ni sector dos reels seguidos.
Servicios: agente de WhatsApp (AGENTE/MESA…), CRM y citas (AGENDA), asistente jurídico (ESCRITO, prueba 3 días),
y en prueba de demanda: SELLOS, SUSCRIPCIÓN, CONTENIDO, GOOGLE, QR.

## Reglas
Nunca el nombre de Brando ni cuentas personales suyas. No inventar clientes, testimonios ni cifras (las capturas
llevan «DATOS DE EJEMPLO»). No decir que hay varios clientes. Trovik no se vende como barato. Español de España.
