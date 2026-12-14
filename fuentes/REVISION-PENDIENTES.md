# Revisión y pendientes — 722105_CF15 · Aplicación segura y precisa de agroinsumos

Lo que queda abierto y las decisiones que se tomaron solas, con su porqué, para que puedan
revertirse. Maquetado completo: portada, introducción, siete temas, síntesis y actividad.

---

## 1. Lo que falta por entregar

| Qué | Dónde | Estado |
|---|---|---|
| Identificador de YouTube del video de la **Introducción** | `src/views/Introduccion.vue` | marcador `vdPrCjWJSHo` |
| Identificador de YouTube del video del **6.4** | `src/views/Tema6.vue` | marcador `vdPrCjWJSHo` |
| `722105_CF15_CFA_DU.pdf` | `public/downloads/` | lo entrega el cliente; el menú «Descargar PDF» ya apunta ahí |
| URL de las referencias bibliográficas | `src/config/global.js` | el `_DI.docx` no trae ninguna; van sin enlace |

El `Sintesis.pdf` de `public/downloads/` **sí** es el del cliente (Adobe XD, 1,5 MB, título
«Síntesis: Aplicación segura y precisa de agroinsumos»): no se ha tocado.

---

## 2. El curso viene en DOS archivos `.xd`, cada uno con su PDF

`722105_CF15_01DW` trae la portada, la introducción, la síntesis y los temas 1-3;
`722105_CF15_02DW`, los temas 4-7. Las páginas se numeran dentro de cada PDF.

Las herramientas eligen la fuente con `XD_FUENTE=01DW` / `XD_FUENTE=02DW`; si hay varios `.xd`
y no se elige ninguno, abortan con la lista en vez de coger uno por orden alfabético.

---

## 3. El PDF está DESFASADO respecto del `.xd` en varios bloques

El `.xd` es posterior al PDF. Donde los dos difieren se maquetó **el `.xd` y el `_DI.docx`**,
que coinciden entre sí. Casos detectados:

1. **1.1, bloque de texto sobre foto** (pág. 3 del 01DW). El PDF repite ahí el párrafo de la
   Introducción («Finalmente, se evaluarán la uniformidad…»). El `.xd` y el DI traen
   «Por ejemplo, el amarillamiento de las hojas…», que es el que se maquetó.
2. **4.2, paso a paso** (pág. 1 del 02DW). El PDF lo dibuja a todo el ancho desde x=186; el
   `.xd` lo centra (columna de 588 px que arranca en 290) con la ilustración a la derecha. Se
   maquetó el del `.xd`.
3. **7.1, párrafo del ciclo PHVA**. El PDF le pone un icono a la izquierda y el `.xd` no.
4. **Pie de la Figura 6** (4.2). El PDF dice «Figura 4. Medición del pH del agua antes de
   preparar la mezcla», que es el pie de la Figura 4 del tema 3. Se usó el del DI:
   «Figura 6. Medición del caudal de una boquilla en una aspersora de barras».

---

## 4. Erratas de la fuente

| Dónde | Qué pasa | Qué se hizo |
|---|---|---|
| **1.5** | El título repite el de 1.4 («Vías de exposición, técnicas de manejo y protección personal») en el DI, en el `.xd` y en el PDF, aunque el contenido es el almacenamiento y la gestión de envases | se reproduce tal cual, en el menú y en la vista |
| **7.1, tarjeta «Actuar»** | El `.xd` y el PDF repiten ahí el texto de «Verificar» | se maquetó el del DI, que sí trae el texto propio |
| Tablas del `.xd` | Están dibujadas vacías, con un globo «Completar tabla con doc de instruccional» | el contenido de las 13 tablas sale del DI |

---

## 5. Dónde el `_DI.docx` pide un componente y el `.xd` dibuja otro

El instruccional nombra el componente en los comentarios de Word. Donde no coincide con el
diseño se maquetó **lo que dibuja el `.xd`**:

| Subtema | Pide el DI | Dibuja el XD | Se maquetó |
|---|---|---|---|
| 1.3 | Tarjetas | zigzag numerado con conectores | `PasosA` |
| 1.4 | Slider | tres tarjetas pegadas | `.tarjeta--container` |
| 1.6 | Pestañas | carrusel con contador 1/3 | `SlyderB` |
| 4.1 | Slider | cuatro tarjetas pegadas | `.tarjeta--container` |
| 4.6 | Pestañas | acordeón de tres ítems | `AcordionA` |
| 5.3 | Slider | columna de pasos numerados | `LineaTiempoD` |
| 6.3 | Slider | tres tarjetas pegadas | `.tarjeta--container` |
| 7.1 | Puntos calientes | cuatro tarjetas con borde y letra (P-H-V-A) | `.tarjeta--letra` |
| 7.5 | Pestañas | acordeón de tres ítems | `AcordionA` |

Coinciden 1.1 (tarjetas + línea de tiempo), 2.1, 2.2, 2.3, 2.5, 4.2, 5.2, 5.5, 6.6 y 7.3.

---

## 6. Decisiones que no vienen del diseño

- **Textos alternativos de las dos infografías** (2.3 y 5.2): el DI trae el `alt` de las doce
  figuras, pero no el de las infografías de puntos calientes. Se redactaron.
- **Imágenes de la actividad**: el `_AD.docx` no trae imágenes y el `.xd` no tiene mesa de
  trabajo de la actividad. Las diez se construyeron con las piezas de la ilustración del propio
  curso (arco de dos tonos, hoja, rayado y arco de puntos del `Grupo 1213185` del tema 4) y con
  los diez retratos de 360x506 que el diseñador dejó en el pasteboard de los dos `.xd`. Receta
  en `docs/piezas-actividad/gen_actividad_imgs.py`.
- **Retroalimentación de la actividad**: se le quitó el prefijo «¡Excelente trabajo!» porque el
  kit ya pinta su propia etiqueta «¡Correcto!/¡Incorrecto!» antes del mensaje. Es la única
  licencia sobre el texto del docx.
- **El banco es de 20 preguntas y el kit muestra 10**: por eso `barajarPreguntas` y
  `barajarRespuestas` van en `true`.

---

## 7. Comprobaciones hechas al cerrar

- `verificar_maqueta.py --estaticos`: ✅ los doce pasos, en las once vistas.
- `verificar_parrafos.py`: todos los párrafos rompen al ancho del `text.frame.width` del `.xd`,
  en las nueve pantallas con texto.
- `verificar_textos.py`: entre el 94 % y el 100 % de los textos de cada artboard están en su
  página; lo que falta son los rótulos del propio diseño («Manual de Componentes…», «Completar
  tabla con doc de instruccional»).
- `verificar_fotos.py`: cada máscara del artboard casa con el asset de su hueco en las once
  pantallas.
- `verificar_iconos.py`: los iconos de tarjeta correlacionan entre 0,93 y 0,99 contra el recorte
  del PDF en la posición de la que se exportaron.
- `verificar_colores.py`: sin descuadres de color salvo el `#FFA698`/`#F8EDD3` de la miniatura
  del video marcador (desaparece al poner el video definitivo).
- `verificar_visual.py`: 46 tiras diseño|web en `docs/`, que **no viajan al repo** (`docs/` está
  en el `.gitignore`).
