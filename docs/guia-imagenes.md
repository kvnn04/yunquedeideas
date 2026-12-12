# Guía de imágenes

**Para quién es esta guía.** Para el taller que carga logos, dibujos, fotos o patrones en el simulador. Explica qué archivo conviene preparar para cada producto, qué medidas tiene la superficie real, cómo se comporta el motor de imágenes y qué pasa cuando publicás un enlace.

**La idea en una frase:** el simulador no “pega” una foto: interpreta la **silueta** del archivo, la adapta a la geometría del producto y, en los grabados, reemplaza el color por el tono de quemado o por el relieve del metal.

---

## 0. Resumen en 30 segundos

1. **SVG primero, PNG después.** Si el arte es plano (logo, texto, silueta), el SVG se ve nítido a cualquier tamaño. El PNG sirve para fotos, texturas y arte con muchos colores.
2. **Fondo transparente.** En los grabados por máscara (virola, termo, tabla, caja bolsa), el fondo blanco opaco se quema como un bloque rectangular. La transparencia es “no grabar”. En el cuerpo Imperial/Torpedo manda la luminancia: el fondo blanco (opaco o transparente) queda como cuero liso y solo se graba lo oscuro. En las bandas metálicas, el mismo criterio deja el metal liso.
3. **Alto contraste.** Formas sólidas, sin grises medios ni degradados suaves. El sistema normaliza el trazo; si queda “casi plano”, el relieve no se nota.
4. **Respetá la geometría.** La virola es un anillo, la tabla es apaisada, la banda es una tira larga, la caja bolsa es cuadrada. Un logo cuadrado en una banda se deforma.
5. **Lo que ves en el editor no es lo que ve el cliente.** Al publicar un enlace, las texturas se recomprimen a **≤300 KB** y se reescalan a **1024 / 768 / 512 px** de lado largo. Los detalles finos se pierden.

---

## 1. Formatos, límites y reglas comunes

### 1.1 Qué acepta cada flujo

| Dónde cargás | Formatos | Límite de entrada | Ráster interno |
|---|---|---|---|
| **Diseño principal** (mate, termo, caja de presentación, tabla, caja bolsa, banda Torpedo) | SVG, PNG, WebP | Sin tope explícito; el límite práctico es la memoria del navegador | **2048 × 2048** con contain-fit |
| **Cuerpo Imperial / Torpedo** | SVG, PNG | Sin tope explícito | Lado máximo **4096 px**, aspecto conservado, fondo blanco |
| **Banda Imperial** | SVG, PNG | Sin tope explícito | Lado máximo **4096 px**, aspecto conservado, **alfa conservado** |
| **Logo / avatar del taller** | PNG, JPG, SVG | **2 MB** | Salida principal **512 px / 150 KB**; thumb **144 × 144 / 40 KB** |

> **Ojo:** el `accept` del input es un filtro de la interfaz, no una validación dura. Un archivo con otra extensión puede intentar procesarse y fallar. Si podés, exportá siempre SVG, PNG o WebP.

### 1.2 Cómo “ve” el sistema tu archivo

- **En grabados láser por máscara** (virola, termo, tabla, caja bolsa en modo láser): el **alfa es la tinta**. El color se reemplaza por el tono de quemado. Lo que importa es la silueta, no si el trazo es negro, rojo o azul.
- **En la caja de presentación** (estampado sobre cartón): si elegís un tinte (Auto / Dorado / Blanco), el color también se reemplaza. Si querés conservar el color original, elegí **Original**.
- **En stickers** (caja bolsa en modo Sticker Color): se conserva el color. Es impresión, no grabado.
- **En el cuerpo Imperial / Torpedo**: el fondo transparente se convierte en **cuero liso**. Las zonas oscuras son la tinta del grabado. El archivo se dibuja sobre un lienzo blanco.
- **En las bandas metálicas**: el fondo transparente es **metal liso**. El sistema detecta si el trazo es claro u oscuro y ajusta la polaridad; aun así, evitá grises medios y degradados.

### 1.3 Resolución y peso

- El diseño principal se rasteriza a **2048 × 2048** (contain-fit centrado). Si subís una imagen más grande, se reduce; si subís una más chica, se agranda y pierde nitidez.
- En el **diseño principal**, los bitmaps con alfa reciben un **refuerzo de opacidad ×1.8** para que los trazos finos no desaparezcan. No es magia: una línea de 1 px sigue siendo una línea de 1 px. Los cuerpos Imperial/Torpedo y la banda Imperial usan otro rasterizador (conservan el alfa o lo aplanan a blanco) y no aplican ese refuerzo.
- **No hay un tope de peso para los diseños.** Un archivo de 40 MB puede trabar el navegador. Como referencia práctica, mantené los diseños por debajo de **10–20 MB** y el logo por debajo de **2 MB**.
- Para el logo sí hay topes reales: **2 MB de entrada**, **512 px / 150 KB de salida** y **144 × 144 / 40 KB** para el thumb.

---

## 2. Tabla resumen por producto

Las medidas son la **superficie física útil** (la zona donde se puede grabar o imprimir). La proporción es ancho ÷ alto de esa superficie. “Lienzo interno” es el ráster con el que trabaja el motor.

| Producto | Superficie útil | Proporción | Archivo recomendado | Lienzo interno | Modo |
|---|---|---|---|---|---|
| **Virola (Camionero e Imperial)** | Anillo entre Ø123 y Ø95 mm; anillo de **14 mm** | Radial (anillo) | SVG 2048 × 2048 con el centro vacío | 2048 × 2048 | Láser |
| **Termo Matero Media Manija** | **228,0 × 154,1 mm** | **1,48 : 1** | SVG/PNG 2048 × 1384 | 2048 × 1243 | Láser |
| **Termo Matero System** | **236,8 × 149,0 mm** | **1,59 : 1** | SVG/PNG 2048 × 1289 | 2048 × 1141 | Láser |
| **Botella Bowling** | **77,5 × 133,2 mm** | **0,58 : 1** (vertical) | SVG/PNG 1192 × 2048 | 2048 × 1114 | Láser |
| **Botella Deportiva** | **65,7 × 165,0 mm** | **0,40 : 1** (vertical) | SVG/PNG 815 × 2048 | 2048 × 1630 | Láser |
| **Mate Recto Térmico** | **59,5 × 55,4 mm** | **1,08 : 1** | SVG/PNG 2048 × 1905 | 2048 × 476 | Láser |
| **Mate Térmico de Acero** | **54,5 × 63,8 mm** | **0,85 : 1** | SVG/PNG 1750 × 2048 | 2048 × 599 | Láser |
| **Vaso Quencher** | **294,9 × 121,7 mm** | **2,42 : 1** | SVG/PNG 2048 × 846 | 2048 × 761 | Láser |
| **Imperial — cuerpo de cuero** | **399,8 × 93,8 mm** (cuero completo); zona de diseño **399,8 × 86,6 mm** | **≈ 4,6 : 1** | SVG/PNG 4096 × 886 (envolvente) o 2048 × 2048 (logo) | 4096 × 2048 | Grabado |
| **Imperial — banda metálica** | **372,9 × 17,6 mm** | **≈ 21 : 1** | SVG/PNG 4096 × 193 (tira) | 2048 × 1024 (franja 2048 × 256) | Relieve |
| **Torpedo — cuerpo de cuero** | **300,0 × 74,5 mm** (circunferencia máxima × alto) | **≈ 4,0 : 1** | SVG/PNG 4096 × 1017 (envolvente) o 2048 × 2048 (logo) | 4096 × 2048 | Grabado |
| **Torpedo — banda metálica** | **253,9 × 19,8 mm** | **≈ 12,8 : 1** | SVG/PNG 2048 × 160 (tira) | 2048 × 256 | Relieve |
| **Caja de Presentación** | Tapa **264 × 164 mm** | **1,61 : 1** | SVG/PNG/WebP 2048 × 1272 | 2048 × 1272 | Estampado |
| **Tabla de Asado** | Área interior **492 × 272 mm**; zona segura **467,4 × 258,4 mm** | **1,81 : 1** | SVG/PNG/WebP 2048 × 1132 | 2048 × 1132 | Láser |
| **Caja Bolsa 15 × 15 × 15** | Cara útil **134 × 134 mm** (cara total 150 × 150; margen 8 mm) | **1 : 1** | SVG/PNG/WebP 1024 × 1024 o 2048 × 2048 | 1024 × 1024 | Láser o sticker |
| **Caja Bolsa 21 × 21 × 12** | Cara útil **194 × 194 mm** (cara total 210 × 210; margen 8 mm) | **1 : 1** | SVG/PNG/WebP 1024 × 1024 o 2048 × 2048 | 1024 × 1024 | Láser o sticker |
| **Logo del taller** | — | **1 : 1** (recorte central del thumb) | PNG/JPG/SVG 512 × 512 o 1024 × 1024 | 512 px principal; 144 px thumb | Marca |

> **Regla de oro para elegir el archivo:** en los grabados por máscara (virola, termo, tabla, caja bolsa) pensá en **tinta = alfa**; en los cuerpos Imperial/Torpedo y en las bandas metálicas, en **oscuridad = tinta** (el sistema normaliza el trazo). Si se imprime, pensá en **color = color**. Si dudás, SVG con fondo transparente es la apuesta más segura para todo lo que se graba.

---

## 3. Virola (Camionero e Imperial): un anillo, no un círculo

### 3.1 Geometría real

La virola es la pieza metálica de la boca del mate. En el **Camionero** y en el **Imperial**, el diseño principal se graba en la **corona** (la cara superior del anillo). El centro está hueco: ahí va la boca del mate. El **Torpedo no usa este panel**: su banda metálica se carga en la sección 6.2.

| Diámetro exterior | Diámetro interior | Ancho del anillo | Píxeles por mm | Resolución | Radio interior en el ráster | Ancho del anillo en el ráster |
|---:|---:|---:|---:|---:|---:|---:|
| **123 mm** (default) | **95 mm** | **14 mm** | 16,65 | 423 dpi | 791 px | 233 px |
| **180 mm** | **150 mm** | **15 mm** | 11,38 | 289 dpi | 853 px | 171 px |
| **70 mm** | **50 mm** | **10 mm** | 29,26 | 743 dpi | 731 px | 293 px |

Los sliders permiten **D_ext de 70 a 180 mm** y **D_int de 50 a 150 mm**. El ancho del anillo es siempre `(D_ext − D_int) / 2`; si el anillo queda muy angosto, el arte tiene menos superficie y conviene simplificarlo.

El ráster de trabajo es **2048 × 2048** y el borde del canvas es el diámetro exterior. El 100 % de escala deja la envolvente tocando el anillo exterior; el centro se descarta con una máscara anular.

```
        ╭──────────────────────╮
      ╭─┴──────────────────────┴─╮
     ╱     ┌────────────────┐     ╲
    │      │                │      │
    │      │   HUECO: NO    │      │   ← el centro se descarta
    │      │   SE GRABA     │      │
    │      └────────────────┘      │
     ╲      anillo grabable       ╱
      ╰─┬──────────────────────┬─╯
        ╰──────────────────────╯
        2048 px = Ø exterior
```

### 3.2 Qué subir

- **Ideal:** SVG de **2048 × 2048** con composición **radial**: los elementos distribuidos alrededor del anillo, el centro transparente.
- **Si es PNG:** 2048 × 2048, fondo transparente, arte ocupando el anillo. No pongas un rectángulo blanco de fondo: se grabaría toda la corona.
- **No subas un logo centrado y pequeño.** El centro se tapa con la máscara y el logo desaparece. Si querés un logo, ubicalo en la corona (arriba, abajo, izquierda o derecha) o repetilo alrededor.
- **Trazos:** a 423 dpi, una línea de 1 px se ve. Aun así, para grabar metal conviene **3–4 px mínimo** y formas sólidas.
- **Colores:** no importan. El sistema reemplaza el color por el tono de quemado. Lo que importa es la silueta y el alfa.

### 3.3 Controles que afectan el encuadre

| Control | Rango | Qué hace |
|---|---|---|
| Escala | **70–110 %**, paso 0,5 % | Agranda o achica el arte sobre el anillo. A 100 %, el borde del canvas coincide con el diámetro exterior. |
| Rotación | 0–360°, paso 0,5° | Gira el arte. El imán ayuda a alinear. |
| Espejo | Sí / No | Refleja horizontalmente. Útil para textos o motivos direccionales. |

> **Error frecuente:** cambiar el diámetro exterior después de cargar el diseño. El 100 % queda fijado al momento de la carga; si cambiás las medidas, el diseño **no se reescala solo**. Volvé a cargarlo o ajustá la escala.

---

## 4. Termo: el arte se envuelve alrededor del cilindro

### 4.1 Modelos y superficies

El termo se graba en el **arco libre** del cuerpo, es decir, el perímetro menos la franja que ocupa la manija. El diseño se envuelve alrededor del cilindro y se limita al arco libre. Estas son las superficies reales:

| Producto | Perímetro | Arco libre | Alto útil | Proporción | Tamaño al 100 % | Franja no grabable |
|---|---:|---:|---:|---:|---:|---:|
| **Termo Matero Media Manija** | 253,9 mm | **228,0 mm** (89,8 %) | **154,1 mm** | **1,48 : 1** | 218,9 × 147,9 mm | 36,7° |
| **Termo Matero System** | 267,5 mm | **236,8 mm** (88,5 %) | **149,0 mm** | **1,59 : 1** | 227,3 × 143,1 mm | 41,3° |
| **Botella Bowling** | 244,9 mm | **77,5 mm** (31,7 %) | **133,2 mm** | **0,58 : 1** | 74,4 × 127,9 mm | 246° |
| **Botella Deportiva** | 207,3 mm | **65,7 mm** (31,7 %) | **165,0 mm** | **0,40 : 1** | 63,0 × 158,4 mm | 246° |
| **Mate Recto Térmico** | 238,1 mm | **59,5 mm** (25 %) | **55,4 mm** | **1,08 : 1** | 57,1 × 53,1 mm | 270° |
| **Mate Térmico de Acero** | 218,2 mm | **54,5 mm** (25 %) | **63,8 mm** | **0,85 : 1** | 52,4 × 61,3 mm | 270° |
| **Vaso Quencher** | 327,7 mm | **294,9 mm** (90 %) | **121,7 mm** | **2,42 : 1** | 283,1 × 116,9 mm | 36° |

> El **100 %** del control de escala no cubre el 100 % de la superficie: el compositor deja un **4 % de margen** y usa como máximo el 96 % del arco y del alto. Por eso el “tamaño al 100 %” es un poco menor que la superficie útil (si el arte no tiene la proporción exacta de la ventana, una de las dos dimensiones queda aún más chica).

### 4.2 Qué significa el arco libre

```
   Vista desplegada del cuerpo (2048 px de ancho = perímetro completo)

   ┌──────────────────────────────────────────────────────────┐
   │        arco libre (donde se puede grabar)                │
   │   ┌────────────────────────────────────────────────┐     │
   │   │              diseño centrado                   │     │  alto útil
   │   └────────────────────────────────────────────────┘     │
   └──────────────────────────────────────────────────────────┘
        ▲                                                      ▲
        │ manija: franja bloqueada (no se graba)               │
        └──────────────────────────────────────────────────────┘
```

- En la **Media Manija** y el **System**, la manija bloquea solo ~10 % del perímetro: tenés casi toda la vuelta para composer.
- En **Bowling**, **Deportiva**, **Recto** y **Acero**, la manija (o el diseño del pico) deja una **ventana frontal angosta**: 114° o 90°. En Bowling y Deportiva el arte debe ser **vertical**; en Recto y Acero, **casi cuadrado o vertical**. Un logo apaisado no entra: se achica hasta quedar diminuto.
- En el **Quencher**, la manija bloquea solo 36°: es el termo con más superficie continua.

### 4.3 Qué subir

- **Ideal:** SVG o PNG con la proporción de la tabla, fondo transparente, arte **centrado** y con márgenes transparentes.
- **El sistema recorta los márgenes transparentes** antes de colocar el diseño (`trimThermoAsset`). Si dejás mucho aire alrededor, no se desperdicia en el producto, pero sí se desperdicia resolución en el ráster: recortá el arte antes de subirlo.
- **Resolución:** el lienzo del termo mide **2048 px de ancho para el perímetro completo**. El diseño al 100 % en la ventana de Bowling/Deportiva ocupa ≈ **623 px** de ancho (8,4 / 9,9 px/mm ≈ 212 / 251 dpi), aunque el archivo recomendado sea 1192 × 2048 u 815 × 2048: el motor lo ajusta a esa ventana. No cargues archivos gigantes esperando más detalle del que permite el lienzo.
- **Orientación:** el arte se lee derecho desde el frente. La rotación mueve el diseño alrededor del cilindro, no lo inclina. En los modelos con ventana angosta, la rotación se limita para no invadir la manija.
- **Espejo:** disponible en termo. No lo uses salvo que el arte lo necesite; un texto espejado se lee mal.
- **Grabado invertido (negativo):** convierte el arte en un bloque quemado con el dibujo calado. Es útil para placas o fondos sólidos; para un trazo normal, dejalo apagado.

> **Error frecuente:** subir un logo cuadrado para un termo vertical. El sistema lo va a encajar en la ventana, pero va a quedar chico y con mucho aire. Prepará el arte con la proporción de la tabla (por ejemplo, 0,58:1 para Bowling).

---

## 5. Imperial: cuerpo de cuero y banda metálica

El Imperial tiene **dos cargas separadas**: el **cuerpo de cuero** y la **banda metálica**. No son intercambiables. El cuerpo usa la imagen como tinta sobre cuero; la banda usa la imagen como relieve sobre metal. La **virola** se graba desde el panel “Diseño” (sección 3).

Las variantes **Imperial con base metálica** (con redonditos o base en cruz) comparten el mismo cuerpo y la misma banda: los archivos y las medidas de esta sección aplican igual.

> **Sesión:** el cuerpo y la banda Imperial se cargan en la sesión del editor y **no se restauran** al reabrir el proyecto. Guardá los archivos originales: si volvés a abrir, hay que subirlos otra vez. El enlace ya publicado sí conserva las texturas.

### 5.1 Cuerpo de cuero

#### Geometría y textura

- Cuero completo: **399,8 mm** de circunferencia máxima × **93,8 mm** de alto.
- Zona de diseño de la envolvente: **399,8 × 86,6 mm** (alto visible del cuero, entre la banda y la base).
- Proporción física: **≈ 4,6 : 1**.
- Textura interna: **4096 × 2048** (2:1). En modo envolvente, el arte se dibuja a **4096 × 1890** y se repite a izquierda/derecha para cerrar la costura.

> **Importante:** el cuerpo es curvo y la textura se envuelve 360°. La proporción de referencia (**≈ 4,6:1**) se mide en la panza, la zona de mayor circunferencia; hacia la banda y la base el cuerpo se angosta. El compositor **estira el archivo para llenar toda el área**: si subís una imagen 2:1, el arte se estira a lo ancho y los círculos se ven achatados. Para que un círculo se vea círculo, prepará la envolvente con la proporción física (**4,6:1**, por ejemplo **4096 × 886**).

#### Modos

| Modo | Cómo funciona | Archivo ideal |
|---|---|---|
| **Envolvente 360°** (`wrap360`) | El arte se estira a todo el ancho y se repite para cerrar la costura trasera. El contenido importante va al centro; los bordes son la costura. | SVG/PNG **4,6:1**, arte oscuro sobre blanco/transparente, bordes que puedan repetirse. |
| **Logo** (`logo`) | El logo se coloca centrado, conserva su aspecto y usa un alto fijo. | SVG/PNG **cuadrado**, logo oscuro con margen, fondo transparente o blanco. |
| **Mosaico** (`mosaico`) | El arte se convierte en un tile que se repite en toda la superficie. | SVG/PNG cuadrado o patrón que tilea bien; el modo es manual. |

Al cargar, el sistema elige automáticamente **envolvente** si el ancho es **≥ 1,5 × el alto**; si no, elige **logo**. Podés cambiarlo después en el select.

```
   Envolvente 360° (vista desplegada)

   costura trasera          frente           costura trasera
   ┌─────────────────────────────────────────────────────┐
   │ borde │          contenido importante         │ borde │
   │       │              (centro)                  │       │
   └─────────────────────────────────────────────────────┘
     u = 0                    u = 0,5                    u = 1
     4096 px = 360° de circunferencia (≈ 400 mm)
```

#### Controles

| Control | Rango | Qué hace |
|---|---|---|
| Profundidad de grabado | 0,008–0,045 | Hundimiento del grabado en el cuero. |
| Suavizado de unión trasera | 0–35 % | Solo en envolvente; mezcla los bordes de la costura. |
| Posición horizontal | −180° a +180° | Mueve el arte alrededor del cuerpo. |
| Posición vertical | −60 % a +60 % | Sube o baja el arte. |
| Escala | 30–180 %, paso 5 | Agranda o achica. |
| Rotación | −180° a +180° | Gira el arte. |
| Espejo | Sí / No | Refleja horizontalmente. |
| Acabado | Bajorrelieve oscuro / Grabado claro | Cambia la lectura del relieve. |

#### Qué subir

- **Envolvente:** SVG/PNG 4096 × 886 (4,6:1). Arte **oscuro sobre fondo transparente o blanco**. El fondo transparente se convierte en cuero liso; las líneas oscuras son la tinta. Dejá el contenido principal en el centro y evitá texto pequeño cerca de la costura.
- **Logo:** SVG/PNG 2048 × 2048, logo centrado con margen. El fondo transparente queda como cuero liso (no se graba): no hace falta dibujar un fondo.
- **Mosaico:** un tile cuadrado de 1024–2048 px que repita bien. Si el tile tiene bordes visibles, el patrón se nota.
- **Evitá:** fotos con muchos detalles, degradados suaves, transparencias finas y textos de menos de 3–4 px. La textura se reduce y el relieve se aplana.

> **Error frecuente:** subir una imagen 2:1 porque “es la medida de la textura”. La textura es 2:1, pero el cuerpo es 4,6:1. La imagen se va a ver estirada a lo ancho y los círculos se van a ver achatados. Preparala a 4,6:1.

### 5.2 Banda metálica

#### Geometría y textura

- Banda exterior: **372,9 mm** de circunferencia × **17,6 mm** de alto.
- Proporción física: **≈ 21 : 1**.
- Lienzo de trabajo del relieve: **2048 × 512** (4:1).
- Textura final: **2048 × 1024**; la franja exterior ocupa **2048 × 256** (8:1).
- Relieve: **2048 × 512**.

> **Importante:** el compositor **estira el archivo para llenar la tira de trabajo**. La franja de textura es 8:1 y el metal físico es 21:1: si subís una tira 8:1, el motivo se estira a lo ancho (**≈ 2,6 veces**) en la banda. Para que conserve la proporción, prepará la tira a **21:1** y dejá el resto transparente.

#### El alfa es metal liso

- **Fondo transparente** = metal liso, sin grabar.
- **Trazo** = zona hundida (o en relieve, según la polaridad).
- El sistema normaliza la imagen a **trazo claro sobre fondo negro opaco**. Si el archivo tiene alfa, decide la polaridad con la luminancia media de los píxeles opacos; si no tiene alfa, decide con el brillo del marco/esquinas.
- Si menos del **1 %** de los píxeles se separa del fondo dominante, la UI avisa: *“La imagen quedó casi plana al normalizarla: el relieve no se va a notar…”*. Simplificá a formas sólidas, **recortá el canvas al motivo** y eliminá el fondo. Un logo diminuto en un canvas enorme puede disparar el aviso aunque el trazo sea nítido.

#### Repetición: no es “repetir el logo”, es “comprimir el arte en N tiles”

La tira se divide en **N** partes iguales y en **cada parte se dibuja el arte completo**, comprimido horizontalmente. No es un recorte: es un “squeeze” por tile.

```
   repeat = 1
   ┌──────────────────────────────────────────────────────┐
   │                 ARTE COMPLETO                        │
   └──────────────────────────────────────────────────────┘

   repeat = 4
   ┌──────────┬──────────┬──────────┬──────────┐
   │  ARTE    │  ARTE    │  ARTE    │  ARTE    │  ← cada copia se comprime
   └──────────┴──────────┴──────────┴──────────┘
```

- Para **un motivo único**, usá **repeat 1** y una tira 21:1 con el motivo en el centro y transparente alrededor.
- Para un **patrón continuo**, usá repeat > 1 solo si aceptás la compresión horizontal. Si querés copias sin deformar, prepará el arte con la proporción de **cada repetición**: `(372,9 / N) : 17,6`. Por ejemplo, para 4 repeticiones: 93,2 × 17,6 mm ≈ **5,3:1**.
- Para un patrón que recorre toda la banda, una tira 21:1 con el motivo repetido a lo largo es más predecible que el control de repetición.

#### Controles

| Control | Rango | Qué hace |
|---|---|---|
| Repetición horizontal | 1–8 | Divide la tira en N tiles y dibuja el arte completo en cada uno. |
| Profundidad de relieve | 0,005–0,045 | Se interpreta como mm visuales: **0,125–1,125 mm**. |
| Acabado | Cincelado / Relieve | Cambia el AO y la rugosidad del fondo; no pinta el metal. |
| Polaridad | Bajo relieve / Alto relieve | Invierte el hundimiento. |
| Espejo | Sí / No | Refleja el arte. |

#### Qué subir

- **Ideal:** SVG/PNG **4096 × 193** (21:1) con fondo transparente y silueta de alto contraste. El motivo en el centro; el resto transparente.
- **Para un patrón:** tira 21:1 con el patrón repetido a lo largo, o repeat > 1 con la proporción de cada tile.
- **Para un logo único:** no subas un cuadrado. El sistema lo dibuja en una tira de trabajo 4:1 y el metal lo estira a 21:1. Prepará una tira 21:1 con el logo en el centro.
- **Evitá:** grises medios, degradados suaves, líneas de 1 px y textos pequeños. Un fondo opaco uniforme funciona (el sistema lo invierte), pero el fondo transparente es más predecible.
- **Resolución:** la textura final tiene 2048 px de ancho para 372,9 mm → **5,5 px/mm ≈ 140 dpi**. Es una de las superficies con menos resolución del catálogo: los detalles finos no sobreviven. Simplificá.

---

## 6. Torpedo: cuerpo de cuero y banda cónica

Las variantes **Torpedo con base metálica** comparten el mismo cuerpo y la misma banda cónica: los archivos y las medidas de esta sección aplican igual.

> **Sesión:** el cuerpo Torpedo también es de sesión: guardá el archivo original y volvé a cargarlo si reabrís el proyecto. El enlace publicado conserva la textura.

### 6.1 Cuerpo de cuero

- Superficie: **300,0 mm de circunferencia máxima × 74,5 mm de alto**.
- Proporción física: **≈ 4,0 : 1** en la panza (el cuerpo se angosta hacia la base y el hombro).
- Textura interna: **4096 × 2048** (2:1). La envolvente usa todo el alto del mapa.
- Modos y controles: **idénticos al cuerpo Imperial** (envolvente, logo, mosaico; profundidad, blend, offsets, escala, rotación, espejo, acabado).
- Auto-selección: envolvente si **ancho ≥ 1,5 × alto**; si no, logo.

```
   Envolvente 360° del Torpedo (vista desplegada)

   costura trasera          frente           costura trasera
   ┌─────────────────────────────────────────────────────┐
   │ borde │          contenido importante         │ borde │
   └─────────────────────────────────────────────────────┘
     4096 px = 360° de circunferencia (≈ 300 mm en la panza)
```

**Qué subir:**

- **Envolvente:** SVG/PNG **4096 × 1017** (4,0:1), arte oscuro sobre transparente/blanco, contenido al centro, costura en los bordes.
- **Logo:** SVG/PNG 2048 × 2048, logo centrado con margen.
- **Mosaico:** tile cuadrado 1024–2048 px.

> **Ojo:** igual que en el Imperial, la textura es 2:1 pero el cuerpo es ≈ 4,0:1 en la panza. Una imagen 2:1 se estira a lo ancho y los círculos se ven achatados. Preparala a **4,0:1** (por ejemplo, 4096 × 1017).

### 6.2 Banda metálica

#### No tiene carga propia

La banda del Torpedo **no tiene un input de archivo**. Usa el **diseño principal** del panel “Diseño” (el mismo panel que en el Camionero y el Imperial graba la virola; en el Torpedo, ese panel graba la banda). De ese panel toma **rotación, escala y espejo**; del estado Torpedo solo toma la **polaridad** (invertir).

#### Geometría y textura

- Banda: **253,9 mm** de circunferencia × **19,8 mm** de alto inclinado.
- Proporción física: **≈ 12,8 : 1**.
- Tira canónica: **2048 × 256** (8:1).
- Relieve: **2048 × 512**.
- Profundidad: **fija, 0,5 mm**.
- Escala: **70–110 %**, paso 0,5 %. El 100 % cubre el ancho y el alto de la banda; por encima de 100 % se recortan arriba/abajo.

> **Importante:** el compositor lleva el rectángulo de alfa del arte a la tira de trabajo 8:1 y el cono físico es 12,8:1. Si subís una tira 8:1, el motivo se estira a lo ancho (**≈ 1,6 veces**) en el producto. Para que conserve la proporción, prepará la tira a **12,8:1** (por ejemplo, 2048 × 160).

#### Cómo se recupera el arte

El diseño principal se rasteriza a **2048 × 2048** con contain-fit. La banda busca el **rectángulo de alfa** que ocupa la imagen dentro de ese cuadrado y lo lleva a la tira 2048 × 256. El rectángulo es **ajustado al contenido**: el aire transparente no se conserva. Por eso:

- Si subís una **tira apaisada que ocupa todo el ancho y el alto**, el rectángulo la recupera tal cual y no se desperdicia resolución.
- Si subís un **logo cuadrado**, el rectángulo es cuadrado y el sistema lo estira a 8:1 (y después a 12,8:1): se deforma.
- Si querés un **motivo único con metal liso alrededor**, no dejes el aire transparente: el rectángulo se ajusta al motivo y lo estira a toda la banda. Usá una tira 12,8:1 con **fondo negro opaco** (el negro se lee como metal sin grabar) y el motivo claro en el centro.
- Si el arte tiene **aire transparente alrededor**, el rectángulo lo recorta; lo que importa es la proporción del **contenido**, no la del canvas.

#### Controles

| Control | Dónde | Qué hace |
|---|---|---|
| Rotación | Panel “Diseño” | Mueve la tira alrededor del cono; no la inclina. |
| Escala | Panel “Diseño” | 100 % = tira completa; >100 % recorta arriba/abajo. |
| Espejo | Panel “Diseño” | Refleja la tira. |
| Polaridad | Panel Torpedo | Invierte bajo/alto relieve. |

#### Qué subir

- **Ideal:** **2048 × 160** (12,8:1) o **1024 × 80**, con el arte ocupando **todo el ancho y alto** de la tira. Las zonas sin trazo quedan como metal liso (transparente o negro).
- **Para un motivo único:** usá **fondo negro opaco** en toda la tira 12,8:1 y el motivo claro en el centro; el negro se lee como metal sin grabar y conserva el aire. Si usás fondo transparente, el sistema recorta el aire y el motivo se estira a toda la banda.
- **Para un patrón continuo:** repetilo a lo largo de la tira y hacé que el borde izquierdo continúe en el derecho; la tira da la vuelta completa y la costura no debe notarse.
- **No subas un logo cuadrado.** Es el error más común en esta banda.
- **Resolución:** 2048 px para 253,9 mm → **8,1 px/mm ≈ 205 dpi**. Mejor que la banda Imperial, pero sigue siendo una superficie chica: evitá líneas de 1 px.

---

## 7. Caja de Presentación: estampado sobre la tapa

### 7.1 Geometría

- Caja: **260 × 160 × 118 mm**.
- Tapa: **264 × 164 mm** (la cara superior completa es imprimible).
- Proporción: **1,61 : 1**.
- Textura interna: **2048 × 1272**.
- Escala: **20–100 %**, default **85 %**.
- Rotación: **libre** (0–360°, paso 0,5°) con presets de 0°, 90°, 180° y 270°.
- Tinte: **Auto / Dorado / Blanco / Original**.

```
   Tapa 264 × 164 mm (1,61 : 1)

   ┌───────────────────────────────────────────┐
   │                                           │
   │              estampado                    │
   │                                           │
   └───────────────────────────────────────────┘
     2048 px de ancho = 264 mm
```

### 7.2 Qué subir

- **Ideal:** SVG/PNG/WebP **2048 × 1272** (o 1024 × 636), arte centrado, con fondo transparente si querés que se vea el cartón.
- **Para un sello de un color:** SVG con silueta sólida y tinte **Auto**, **Dorado** o **Blanco**. El color del archivo se reemplaza.
- **Para full color:** un archivo con color real (PNG/WebP, o SVG si tiene color) y tinte **Original**. El tinte es lo que decide: con Auto/Dorado/Blanco el color se reemplaza; con Original se conserva.
- **Evitá:** arte que llegue al borde absoluto de la tapa. El sistema recorta el margen transparente y, si el arte tiene la proporción de la tapa, el 100 % la ocupa completa: para dejar aire, bajá la escala (el default 85 % ya deja margen) o incluí un fondo opaco que forme parte del diseño. La tapa tiene esquinas y el estampado no debe “caer” por el canto.
- **Resolución:** 2048 px para 264 mm → **7,8 px/mm ≈ 197 dpi**. Para un estampado de cartón es suficiente; para textos muy finos, no.

> **Error frecuente:** subir un PNG en color y dejar el tinte en Auto. El sistema lo convierte a un solo color. Si querés el color original, elegí **Original**.

---

## 8. Tabla de Asado: arte apaisado y zona segura

### 8.1 Geometría

- Tabla: **580 × 360 × 35 mm**.
- Área interior: **492 × 272 mm**.
- Margen de seguridad: **2,5 % por lado** → zona efectiva **467,4 × 258,4 mm**.
- Proporción: **1,81 : 1**.
- Textura interna: **2048 × 1132**.
- Escala: **10–100 %**, default **45 %**.
- Rotación: **libre** (0–360°, paso 0,5°) con presets de 0°, 90°, 180° y 270°; **no hay espejo**.
- Quemado: **35–100 %**, default **85 %**.
- Madera: algarrobo, quebracho, nogal, roble y eucalipto (cada una con su tono de quemado).

```
   Tabla 492 × 272 mm (1,81 : 1)

   ┌─────────────────────────────────────────────┐
   │  2,5 % de margen (zona segura)              │
   │    ┌───────────────────────────────────┐    │
   │    │        zona de grabado            │    │
   │    └───────────────────────────────────┘    │
   └─────────────────────────────────────────────┘
     2048 px de ancho = 492 mm
```

### 8.2 Qué subir

- **Ideal:** SVG/PNG/WebP **2048 × 1132** (1,81:1), fondo transparente, arte apaisado y centrado.
- **Para un logo:** si es cuadrado, el sistema lo encaja en el alto y deja mucho margen a los lados. Para una tabla, conviene un arte apaisado o un logo acompañado de texto.
- **Texto:** la tabla es grande y la textura tiene **4,2 px/mm ≈ 106 dpi**. Es la resolución más baja de las texturas del editor (el enlace todavía baja más). Los textos finos se van a ver débiles; usá tipografías gruesas y cuerpos grandes.
- **Fondo:** transparente. Un fondo blanco opaco se quema como un rectángulo.
- **Rotación:** útil para acomodar el arte al grano de la madera. No hay espejo.

> **Error frecuente:** subir un logo cuadrado de 500 px. En una tabla de 49 cm de ancho, ese logo se ve diminuto y borroso. Subí al menos 2048 px de ancho y componé con la proporción de la tabla.

---

## 9. Caja Bolsa (MateBox): láser o sticker

### 9.1 Geometría

| Modelo | Cara total | Margen | Área útil | Textura | Resolución útil |
|---|---:|---:|---:|---:|---:|
| **15 × 15 × 15 cm** | 150 × 150 mm | 8 mm | **134 × 134 mm** | 1024 × 1024 | 173 dpi |
| **21 × 21 × 12 cm** | 210 × 210 mm | 8 mm | **194 × 194 mm** | 1024 × 1024 | 124 dpi |

- Escala: **12–100 %**, default **50 %**.
- Posición: X / Y.
- Rotación: **no tiene**; el arte se mueve con X/Y. Si necesitás otra orientación, girá el archivo antes de subirlo.
- Modos: **Grabado Láser** o **Sticker Color**.
- Quemado: **35–100 %**, default **85 %**.

```
   Cara 150 × 150 mm (15 cm)

   ┌───────────────────────────────┐
   │ 8 mm ┌───────────────────┐    │
   │      │   área útil       │    │
   │      │   134 × 134 mm    │    │
   │      └───────────────────┘    │
   └───────────────────────────────┘
```

### 9.2 Los dos modos

| Modo | Qué hace | Archivo ideal |
|---|---|---|
| **Grabado Láser** | Reemplaza el color por el tinte de quemado, calcula la fuerza con la luminancia inversa y erosiona con la fibra del cartón. | SVG con fondo transparente, silueta/sólidos oscuros. |
| **Sticker Color** | Conserva el color del archivo; el control de intensidad regula la opacidad del sticker (el alfa del archivo se respeta). | PNG/WebP full color, fondo transparente si no querés un rectángulo impreso. |

**Al cargar:**

- **PNG/WebP** entran automáticamente en **Sticker Color**.
- **SVG** conserva el modo que estuviera seleccionado.

> **Error frecuente:** subir un PNG esperando un grabado láser. El modo cambia a sticker; si querías láser, volvé a seleccionarlo. Para láser, lo más predecible es SVG.

### 9.3 Qué subir

- **Láser:** SVG **1024 × 1024** o **2048 × 2048**, fondo transparente, arte centrado, formas sólidas. El sistema encaja el arte en el área útil de 134² (15 cm) o 194² (21 cm) y deja el marco de 8 mm sobre la cara: no hace falta dibujarlo.
- **Sticker:** PNG/WebP **1024 × 1024** o más, color sRGB, fondo transparente si querés que el cartón se vea. Si querés un sticker rectangular, podés incluir fondo.
- **Evitá:** imágenes de menos de 1024 px (la textura final es 1024), textos pequeños y detalles finos.
- **La caja de 21 cm tiene la misma textura de 1024 px que la de 15 cm**, así que su resolución útil es menor (124 dpi). Para la de 21, simplificá aún más.

---

## 10. Logo / avatar del taller

### 10.1 Límites reales

| Etapa | Límite |
|---|---|
| Entrada | **2 MB**; PNG, JPG o SVG |
| Salida principal | **512 px** de lado máximo y **150 KB** |
| Thumb | **144 × 144 px** y **40 KB** |
| Recorte del thumb | **Cuadrado central** |

El sistema prueba la escalera de tamaños **512 → 448 → 384 → 320 → 256 px** y calidades **0.9 → 0.78 → 0.66 → 0.55** hasta entrar en las cotas. Si no entra, muestra: *“La imagen es muy grande (máximo 512 px y 150 KB)…”*.

### 10.2 Qué subir

- **Ideal:** PNG cuadrado de **512 × 512** o **1024 × 1024**, fondo transparente, logo centrado con margen de seguridad.
- **El thumb recorta el centro cuadrado.** No pongas texto pegado a los bordes: en el thumb se corta.
- **SVG:** asegurate de que tenga `width` y `height` definidos. Un SVG sin tamaño puede fallar con *“No pudimos leer el tamaño del SVG”*.
- **Evitá:** archivos de más de 2 MB, logos con detalles muy finos (la compresión a 150 KB los degrada) y fondos oscuros que se confundan con la UI.
- **Plan:** el logo subido se muestra en la ficha, el PDF y el enlace público **solo en plan PRO**. En FREE se usan el nombre o las iniciales.

> **Ojo:** el mensaje “máximo 512 px y 150 KB” se refiere a la **salida**. La entrada puede ser mayor, hasta 2 MB.

---

## 11. Cómo elegir el modo (y no equivocarse)

| Lo que querés hacer | Modo | Archivo | Dónde |
|---|---|---|---|
| Grabar una silueta en metal, cuero o madera | Láser / relieve | SVG transparente, alto contraste | Virola, termo, tabla, banda, caja bolsa |
| Imprimir a color sobre cartón | Sticker | PNG/WebP full color | Caja bolsa |
| Estampar un sello de un color en la caja | Tinte Auto/Dorado/Blanco | SVG/PNG de silueta | Caja de presentación |
| Conservar el color en la caja | Tinte Original | PNG/WebP full color | Caja de presentación |
| Envolver 360° el cuerpo | Envolvente | Tira 4,6:1 (Imperial) o 4,0:1 (Torpedo) | Imperial / Torpedo |
| Poner un logo central | Logo | Cuadrado 1:1 | Imperial / Torpedo |
| Repetir un patrón | Mosaico / repeat | Tile cuadrado o tira con la proporción del tile | Imperial / Torpedo / banda |
| Grabar una banda metálica | Relieve | Tira 21:1 (Imperial) o 12,8:1 (Torpedo) | Banda Imperial / Torpedo |
| Poner el logo del taller | Logo | PNG 512², ≤2 MB | Perfil |

### 11.1 La regla del 1,5:1

En Imperial y Torpedo, al cargar el **cuerpo**, el sistema elige:

- **Envolvente** si `ancho ≥ 1,5 × alto`.
- **Logo** si no.

Esto es solo una **selección inicial**. Si el arte es 1,4:1 pero querés envolvente, cambialo a mano. Si es 3:1 pero querés logo, también.

### 11.2 La regla del alfa

- **Grabado por máscara** (virola, termo, tabla, caja bolsa): alfa = tinta. Si el fondo es opaco, se graba el fondo.
- **Banda metálica:** el fondo transparente es metal liso. Con fondo opaco, el sistema usa el brillo del marco para decidir la polaridad; un fondo uniforme puede funcionar, pero es más frágil.
- **Sticker:** alfa = transparencia de impresión. Si el fondo es opaco, se imprime el rectángulo.
- **Cuerpo Imperial/Torpedo:** el fondo transparente se aplana a blanco (cuero liso). Manda la **luminancia**: las zonas oscuras se graban; un fondo oscuro opaco también se graba.

---

## 12. Del editor al cliente: publicación y exportación

### 12.1 Publicar un enlace

Al publicar, el sistema **congela** las texturas y las recompone. No viaja el archivo original tal cual.

| Concepto | Límite |
|---|---|
| Textura principal | **300 KB** |
| Cuerpo Imperial / Torpedo | **300 KB** |
| Banda Imperial | **300 KB** |
| Original del proyecto | **1024 × 1024** y **≤10 MB** |
| Escalera de la textura | **1024 → 768 → 512 px** de lado largo |
| Cuerpos Imperial/Torpedo y banda Imperial | **1024 → 768 → 512 px** de lado largo; PNG y, si no entra, JPEG 0.92 |

La textura se prueba primero a 1024 px; si supera 300 KB, baja a 768 y después a 512. Se queda con la primera que entra. Si ninguna entra, el publish falla con *“El diseño es demasiado denso (300 KB max): simplificá el vector.”*.

**Qué implica para tu imagen:**

- Un SVG impecable puede terminar viéndose como una textura de **1024 px**. El texto muy fino y los degradados complejos se pierden.
- Si el diseño es denso, el publish falla. Simplificá trazados, evitá fotografías/texturas ruidosas y usá formas planas de alto contraste.
- El **original de 1024²** se guarda para restaurar el proyecto; **no es lo que ve el cliente**.
- La banda Torpedo no sube otra imagen: solo se congela la configuración de polaridad. La textura principal del enlace es la que usa el visor.

**Resolución aproximada de la textura pública (1024 px de lado largo):**

| Producto | Ancho físico | Resolución a 1024 px |
|---|---:|---:|
| Virola Ø123 | 123 mm | ≈ 211 dpi |
| Termo Media Manija | 253,9 mm | ≈ 102 dpi |
| Imperial cuerpo | 399,8 mm | ≈ 65 dpi |
| Imperial banda | 372,9 mm | ≈ 70 dpi |
| Torpedo cuerpo | 300,0 mm | ≈ 87 dpi |
| Torpedo banda | 253,9 mm | ≈ 102 dpi |
| Caja de presentación | 264 mm | ≈ 99 dpi |
| Tabla de asado | 492 mm | ≈ 53 dpi |
| Caja bolsa 15 | 150 mm | ≈ 173 dpi |
| Caja bolsa 21 | 210 mm | ≈ 124 dpi |

> Las cajas bolsa se componen a **1024 px** en el editor: si la textura del enlace entra en 300 KB a 1024, conservan esa resolución; si baja a 768 o 512, también pierden. Las demás superficies bajan siempre (la tabla, de 106 a 53 dpi; el Imperial, de 260 a 65 dpi).

> Para el resto de los termos, la resolución pública es la mitad de la del editor de la sección 14.3 (el enlace usa 1024 px en lugar de 2048).

> La tabla calcula el **peor caso**: un arte que ocupa todo el ancho de la superficie. Si tu arte es más chico (un logo o una ventana vertical), esos mismos 1024 px se concentran en menos milímetros y la resolución efectiva sobre el motivo sube. Lo que manda es el **lado útil del arte en píxeles**, no el lado del canvas.

> Si el cliente va a ver el enlace en un teléfono, 53 dpi en la tabla alcanzan para una lectura general, pero no para un texto chico. Si el texto es parte del diseño, agrandalo.

### 12.2 Ficha, Foto HD y PDF

- No hay carga: se rasteriza la escena 3D con el diseño ya cargado.
- La ficha se renderiza a **2160 px** como mínimo (1080 CSS × 2).
- Foto HD: primera pasada a **2560 px**; reintento a **2160 px**.
- PDF: es un A4 con el mismo PNG de la ficha.
- Cota del archivo final: **5 MB**. Si el PNG supera 5 MB, se reintenta con JPEG 0.8 / 0.6 / 0.45.
- Si el render falla: *“No pudo generarse el archivo; probá de nuevo.”*

**Qué implica:** el diseño debe verse bien a 2160 px. Un arte con líneas de 1 px o detalles minúsculos no se va a leer en la ficha aunque se vea bien en el editor. La textura de la ficha sigue siendo la del editor (2048 px o 1024 px según el producto); el render no inventa detalle.

---

## 13. Problemas frecuentes y cómo resolverlos

| Mensaje / síntoma | Dónde aparece | Causa probable | Solución |
|---|---|---|---|
| *“No se pudo interpretar "archivo". Reintentá el archivo.”* | Diseño, Imperial, Torpedo | Archivo corrupto, SVG inválido o formato no soportado | Reexportar como SVG/PNG; probar otro archivo |
| *“La imagen quedó casi plana al normalizarla…”* | Bandas Imperial/Torpedo | Bajo contraste después de normalizar, o motivo muy chico en un canvas grande | Usar formas sólidas, recortar al motivo, eliminar fondo y degradados |
| *“Formato no soportado: aceptamos PNG, JPG o SVG.”* | Logo | MIME no permitido | Convertir a PNG/JPG/SVG |
| *“La imagen supera 2 MB — reducila…”* | Logo | Entrada > 2 MB | Reducir/comprimir |
| *“La imagen es muy grande (máximo 512 px y 150 KB)…”* | Logo | No entra en la cota de salida | Logo más simple, menos colores/detalle |
| *“El diseño es demasiado denso (300 KB max)…”* | Publicar enlace | La textura principal no baja de 300 KB | Simplificar el vector |
| *“No se pudo congelar el archivo original (cota 10 MB)…”* | Publicar enlace | Original > 10 MB | Simplificar |
| *“El diseño del cuerpo es demasiado denso…”* / *“El diseño de la banda es demasiado denso…”* | Publicar enlace | Diseño Imperial/Torpedo > 300 KB | Simplificar la imagen |
| *“No pudo generarse el archivo; probá de nuevo.”* | Ficha / Foto HD / PDF | Fallo de render o export | Reintentar; simplificar si persiste |
| *“No se pudo publicar el enlace (intenta de nuevo).”* | Publicar | Error genérico | Reintentar; revisar los avisos específicos |

### 13.1 Los cinco errores más caros

1. **Logo centrado en la virola.** El centro está hueco: el logo desaparece. Componé para el anillo.
2. **Logo cuadrado en la banda Torpedo.** El sistema lo estira a 8:1 (y después a 12,8:1). Subí una tira.
3. **PNG en la caja bolsa esperando láser.** El PNG entra en Sticker Color. Si querés láser, elegí SVG o cambiá el modo a mano.
4. **Fondo blanco opaco en un grabado por máscara** (virola, termo, tabla, caja bolsa). Se quema todo el rectángulo. Usá transparencia.
5. **Líneas de 1 px y textos chicos.** A 1024 px de enlace o 2048 px de tabla, no se leen. Usá trazos gruesos y cuerpos grandes.

---

## 14. Anexo técnico interno

Esta sección es para quien mantiene el pipeline. Los números salen del código; si cambia un compositor, actualizá esta tabla.

### 14.1 Entradas y rasterizado

| Flujo | Archivo | Ráster | Comportamiento |
|---|---|---|---|
| Diseño principal | `components/studio/design-card.tsx` | `lib/design-raster.ts` | Canvas **2048²**; SVG con `preserveAspectRatio="xMidYMid meet"`; bitmap contain-fit centrado; alfa > 0 reforzado **×1.8** (máx. 255) |
| Cuerpo Imperial | `components/studio/imperial-design-card.tsx` | `lib/imperial-design.ts` | Lado máximo **4096 px**, aspecto conservado, fondo **blanco**; el alfa se aplana |
| Banda Imperial | `components/studio/imperial-design-card.tsx` | `lib/imperial-design.ts` | Lado máximo **4096 px**, aspecto conservado, **alfa conservado** |
| Cuerpo Torpedo | `components/studio/torpedo-design-card.tsx` | `lib/torpedo-design.ts` | Delega en el rasterizador Imperial; fondo blanco |
| Logo | `components/profile/profile-panel.tsx` | `lib/encode-logo.ts` | Entrada **≤2 MB**; main **512 px / 150 KB**; thumb **144² / 40 KB**; thumb = recorte cuadrado central |

### 14.2 Compositores y medidas

| Producto | Compositor | Lienzo / textura | Medidas físicas | Notas |
|---|---|---|---|---|
| Virola | `lib/compose-engraving.ts` | 2048² (editor/Ficha) | Ø_ext / Ø_int; anillo `(ext−int)/2` | Dibujo full-canvas; máscara anular; escala 70–110 %; orden escala → espejo → rotación |
| Termo | `lib/compose-thermo-engraving.ts` | 2048 × `round(2048·alto/perímetro)` | Perímetro, arco libre, alto útil | `thermoDesignSizeMm` usa 96 % del arco y del alto; `trimThermoAsset` recorta el alfa; rotación limitada al arco libre |
| Imperial cuerpo | `lib/imperial-design.ts` | **4096 × 2048** | 399,8 × 93,8 mm; diseño 399,8 × 86,6 mm | Envolvente dibuja 4096 × 1890 (92,3 % del alto); fondo blanco; máscara estricta; blend 0–35 %; `u=0,5` al frente |
| Imperial banda | `lib/imperial-band-engraving.ts` | **2048 × 1024** (franja **2048 × 256**) | 372,9 × 17,6 mm | Trabajo **2048 × 512**; relieve **2048 × 512**; franja `v=0,5…0,75`; repeat 1–8; profundidad 0,125–1,125 mm |
| Torpedo cuerpo | `lib/torpedo-design.ts` | **4096 × 2048** | 300,0 × 74,5 mm (circunferencia máxima × alto) | Envolvente usa todo el alto; mismos modos/controles que Imperial |
| Torpedo banda | `lib/torpedo-band-engraving.ts` | **2048 × 256** | 253,9 × 19,8 mm | Recupera el rectángulo de alfa del ráster 2048²; relieve 2048 × 512; profundidad fija 0,5 mm; solo polaridad |
| Caja de presentación | `lib/compose-box-print.ts` | **2048 × 1272** | Tapa 264 × 164 mm | Escala 20–100 %; rotación libre 0–360° (presets 0/90/180/270); tinte Auto/Dorado/Blanco/Original |
| Tabla | `lib/compose-board-print.ts` | **2048 × 1132** | Interior 492 × 272 mm; zona 467,4 × 258,4 mm | Margen 2,5 % por lado; escala 10–100 %; quemado 35–100 %; sin espejo |
| Caja bolsa 15 | `lib/compose-matebox-print.ts` | **1024 × 1024** | Cara 150²; área 134² | Margen 8 mm; escala 12–100 %; láser/sticker |
| Caja bolsa 21 | `lib/compose-matebox-print.ts` | **1024 × 1024** | Cara 210²; área 194² | Mismo margen y textura; menor resolución útil |
| Logo | `lib/encode-logo.ts` | Main 512 px; thumb 144² | — | Entrada ≤2 MB; salida ≤150 KB / ≤40 KB |

### 14.3 Resolución por producto (textura del editor)

| Producto | Píxeles por mm | DPI aproximada | Cuello de botella |
|---|---:|---:|---|
| Virola Ø123 | 16,65 | 423 | Anillo de 233 px |
| Virola Ø180 | 11,38 | 289 | Anillo de 171 px |
| Virola Ø70 | 29,26 | 743 | Anillo de 293 px |
| Termo Media Manija | 8,07 | 205 | Arco de 228 mm |
| Termo System | 7,66 | 194 | Arco de 236,8 mm |
| Bowling | 8,36 | 212 | Ventana de 77,5 mm |
| Deportiva | 9,88 | 251 | Ventana de 65,7 mm |
| Recto | 8,60 | 219 | Ventana de 59,5 mm |
| Acero | 9,39 | 238 | Ventana de 54,5 mm |
| Quencher | 6,25 | 159 | Perímetro de 327,7 mm |
| Imperial cuerpo | 10,24 (H) / 21,8 (V) | 260 / 554 | Textura 4096 × 2048 |
| Imperial banda | 5,49 | 140 | Textura 2048 px |
| Torpedo cuerpo | 13,65 (H) / 27,48 (V) | 347 / 698 | Textura 4096 × 2048 |
| Torpedo banda | 8,07 | 205 | Tira 2048 px |
| Caja de presentación | 7,76 | 197 | Tapa 264 mm |
| Tabla | 4,16 | 106 | Área 492 mm |
| Caja bolsa 15 | 6,83 | 173 | Textura 1024 px |
| Caja bolsa 21 | 4,88 | 124 | Textura 1024 px |
| Logo | — | 512 px de lado | Salida 150 KB |

### 14.4 Publicación de enlaces

Archivo: `lib/links/asset-encode.ts` y `app/api/links/route.ts`.

- Textura principal: **300 KB**.
- Cuerpos Imperial/Torpedo: **300 KB**.
- Banda Imperial: **300 KB**.
- Original del proyecto: **PNG 1024²**, **≤10 MB**.
- Escalera: **1024 / 768 / 512 px** de lado largo; se queda con el primer PNG que entra.
- Cuerpos Imperial/Torpedo y banda Imperial: **1024 / 768 / 512** de lado largo; PNG y, si no entra, JPEG 0.92 con fondo blanco (cuerpo) o negro (banda).
- La banda Torpedo no sube imagen: solo se congela `invert`.
- Errores: `El diseño es demasiado denso…`, `No se pudo congelar el archivo original…`, `El diseño del cuerpo es demasiado denso…` / `El diseño de la banda es demasiado denso…`.

### 14.5 Exportación

- Ficha: **2160 px** mínimos; PNG ≤ **5 MB**.
- Foto HD: **2560 px** en la primera pasada; **2160 px** en el reintento.
- PDF: A4 (595,28 × 841,89 pt) con el mismo PNG de la ficha.
- Si el PNG supera 5 MB: JPEG 0.8 / 0.6 / 0.45.
- La ficha re-proyecta el grabado a **2048 px** (`ENGRAVING_HD_PX`).

### 14.6 Observaciones de mantenimiento

1. **Avisos de escala ocultos.** `SHOW_SCALE_HELP = false` en `components/studio/design-card.tsx` desactiva el banner de desborde y los textos de ayuda. El chequeo existe, pero el usuario no ve la advertencia.
2. **Sin tope de peso en el diseño principal.** Un archivo enorme puede trabar el navegador. El logo sí tiene 2 MB.
3. **`accept` no valida.** Un archivo con otra extensión puede intentar procesarse y fallar.
4. **Caja bolsa auto-sticker.** PNG/WebP cambian el modo a sticker; si se quería láser, hay que volver a seleccionarlo.
5. **Repeat de banda Imperial comprime.** `repeat > 1` no recorta el arte: lo comprime horizontalmente en cada tile.
6. **Banda Torpedo estira a 8:1.** Un logo cuadrado se deforma; hay que subir una tira.
7. **Assets de sesión.** Los diseños no se serializan en `projects.state`. Al publicar, el original principal se guarda en `designs/{userId}/{projectId}.{ext}` y se restaura al reabrir; los cuerpos Imperial/Torpedo y la banda Imperial son de sesión y no se restauran desde el proyecto (aunque el enlace publicado los conserve).
8. **Logo solo PRO.** En FREE, el logo subido no se muestra en ficha/PDF/link público; se usan nombre o iniciales.
9. **Pérdida de detalle al publicar.** El enlace usa 1024 px y 300 KB; la ficha usa 2160 px y 5 MB. El archivo fuente puede ser mucho mejor que lo que ve el cliente final.

---

## 15. Checklist final antes de subir

- [ ] El arte está en **SVG** (o PNG/WebP si es full color).
- [ ] El fondo es **transparente** (salvo sticker o caja con color).
- [ ] El arte tiene **alto contraste** y formas sólidas.
- [ ] La proporción coincide con la tabla del producto.
- [ ] El contenido importante está **lejos de los bordes** y de la costura.
- [ ] Los textos tienen **cuerpo grande** y trazos de **3–4 px** como mínimo.
- [ ] El archivo pesa menos de **10–20 MB** (logo: menos de **2 MB**).
- [ ] Probé el modo correcto: **láser / sticker / envolvente / logo / mosaico**.
- [ ] Si voy a publicar, simplifiqué el vector para que entre en **300 KB**.
- [ ] Si voy a exportar, revisé la ficha a **2160 px** y el archivo final de **5 MB**.

---

*Última actualización: diciembre 2026. Los valores de esta guía salen de los compositores y del catálogo del repositorio; si cambia una medida o un límite, actualizá la sección correspondiente y la tabla resumen.*
