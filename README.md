# Kinetia

Rutinas de fuerza y control corporal para quienes practican baile urbano, generadas con inteligencia artificial y
siempre dentro de límites seguros.

**Proyecto de título individual** · Duoc UC, sede Maipú · 2026  
**Autora:** Karla Acuña Bravo

**Pruébala en la web:** https://kinetia.pages.dev (no necesita instalación ni cuenta).

## Qué es Kinetia

Quien baila urbano necesita fuerza y control, pero suele entrenar sin guía. Kinetia complementa el entrenamiento de
baile con rutinas para piernas, cadera, tobillos y core, adaptadas a cada persona:

1. **Lo que la persona cuenta:** un cuestionario breve sobre su nivel, sus estilos de baile, su experiencia y lo que
   prefiere evitar, además de su edad, peso y estatura.
2. **Lo que las reglas permiten:** un motor de reglas deja solo los ejercicios compatibles y fija límites de carga según
   la edad y el IMC.
3. **Lo que decide la IA:** Claude (Anthropic) elige un ejercicio por bloque entre esas opciones, ajusta la dosis (nunca
   la sube) y explica por qué.
4. **Lo que comprueba la app:** valida cada elección antes de mostrarla. Si la IA no responde o se equivoca, usa la
   rutina por reglas y avisa el motivo.

Después, una sesión guiada acompaña cada ejercicio con animaciones. La respuesta a «¿Cómo te fue?» ajusta la rutina
siguiente; con dos sesiones seguidas fáciles, completas y sin molestias, se avanza a una variante más exigente.

Kinetia no enseña pasos de baile, no evalúa la técnica y no ofrece diagnóstico ni rehabilitación.

## Lo que hice

Fui jefa de proyecto y desarrolladora: diseño de la app, motor de reglas, servicio de IA, base de datos local, pruebas
automáticas, evaluación de la IA, publicación web y APK para Android. Un preparador físico participó como consultor
experto.

## Arquitectura

```mermaid
flowchart LR
  APP["App Kinetia<br/>teléfono o navegador<br/>(reglas, sesión guiada)"]
  BD[("SQLite local<br/>perfil, cuestionario, sesiones")]
  IA["Servidor de IA<br/>Cloudflare Pages o PC"]
  CL["API de Claude<br/>(Anthropic)"]
  APP --- BD
  APP -- "POST /api/rutina<br/>(sin nombre)" --> IA
  IA -- "Messages API<br/>(esquema JSON cerrado)" --> CL
```

| Parte | Tecnología |
|---|---|
| Aplicación | React Native 0.86, Expo SDK 57, Expo Router y TypeScript |
| Datos | SQLite (`expo-sqlite`), solo en el dispositivo |
| Inteligencia artificial | Claude Sonnet 5.5 (`claude-sonnet-5-5`) con salida estructurada (esquema JSON con opciones cerradas) |
| Servidor de IA | JavaScript estándar, sin dependencias: Node.js 18+ o Cloudflare Pages |
| Publicación web | Cloudflare Pages, con Wrangler |
| App Android | APK compilado con EAS Build (Expo) |

La clave de la API vive solo en el servidor; la app nunca la conoce. El nombre de la persona nunca se envía a la IA.
Los diagramas de arquitectura, modelo de datos y UML están en [`docs/diagramas/`](docs/diagramas/).

## Resultados

- **Pruebas automáticas:** 82 de 82 correctas (unitarias, de integración, de seguridad y de fallas repetidas), más una
  prueba de rendimiento.
- **Evaluación de la IA con un preparador físico** (31 historias con su elección; 30 con una preferencia clara):
  - Claude Sonnet 5.5, el modelo actual, coincidió en 30 de 30 y eligió lo mismo en las 3 repeticiones de cada historia;
  - Claude Haiku 5.5, el modelo anterior, coincidió en 29 de 30 (en 18 de 30 antes de ajustar las instrucciones);
  - los árboles de decisión de la primera versión coincidían en 23 de 30;
  - el resultado tiene límites que se explican en la [evaluación](docs/Evaluacion_IA_preparador.md).
- **Tiempo de respuesta de la IA:** 10,9 segundos en promedio con Sonnet (9,8 con Haiku) en 20 consultas reales.
  Ninguna superó los 45 segundos que espera la app.
- **Costo de la IA:** unos 2 centavos de dólar por rutina con Sonnet.
- **Rutina por reglas:** se genera en 0,03 milisegundos en promedio.

## Cómo está organizado este repositorio

| Carpeta | Contenido |
|---|---|
| [`app/`](app/) | Código de la app (`src/`), del servidor de IA (`servidor/`), pruebas automáticas (`pruebas/`) y herramientas. Su [README](app/README.md) explica cómo abrirla. |
| [`docs/`](docs/) | Documento técnico y manual de usuario (PDF y Word), diagramas y evaluación de la IA. |

## Documentación

- **Documento técnico:** arquitectura, modelo de datos, diagramas UML, requisitos no funcionales, despliegue, pruebas,
  innovación, y límites y trabajo futuro. [PDF](docs/Kinetia_documento_tecnico_v1.0.pdf) ·
  [Word](docs/Kinetia_documento_tecnico_v1.0.docx)
- **Manual de usuario:** cada pantalla explicada con capturas. [PDF](docs/Kinetia_manual_usuario_v1.0.pdf) ·
  [Word](docs/Kinetia_manual_usuario_v1.0.docx)
- [Pruebas automáticas: qué revisan y cómo correrlas](app/pruebas/LEEME.md)
- [Comparación de Claude Haiku 5.5 y Sonnet 5.5 (resultados)](app/herramientas/resultado_comparacion_modelos.json)
- [Servidor de IA: cómo usarlo](app/servidor/LEEME.md)
- [Cómo publicar la versión web](app/herramientas/PUBLICAR_WEB.md)

## Cómo probarla

- **En la web:** https://kinetia.pages.dev, en un navegador actualizado (no en modo incógnito, porque puede borrar los
  datos).
- **En el PC con Android:** se necesitan dos ventanas, una para el servicio de IA (con clave o en modo de prueba, sin
  costo) y otra para Expo. El paso a paso está en el [README de la app](app/README.md).
- **En Android (APK):** se compila con EAS Build; los pasos están en el [README de la app](app/README.md). El APK no se
  publica en este repositorio.

## Estado

Kinetia es un prototipo académico. Las fichas, las dosis y los nombres de los ejercicios están en revisión con un
preparador físico; por eso la versión web funciona en modo demostración, con el aviso de prototipo. Los límites
conocidos y el trabajo futuro están en el documento técnico.

Las animaciones de los ejercicios se generaron con ChatGPT (OpenAI) y se revisaron cuadro a cuadro contra las fichas
técnicas ([detalle](app/evidencias/animaciones/LEEME.md)).
