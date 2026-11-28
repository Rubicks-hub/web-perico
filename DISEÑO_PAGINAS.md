# Diseño detallado de las cinco páginas

## Alcance y convenciones

Este documento define la composición y el comportamiento visual del libro para su futura implementación. No inicia el desarrollo ni afirma que los recursos descritos ya existan.

- **Dirección visual:** Fantasía equilibrada, según `DIRECCION_ARTISTICA.md`.
- **Paleta:** pergamino `#F2E4C8`, marfil `#E5D1A7`, oro envejecido `#C6A36B`, cuero `#704B35`, azul `#8297B8`, violeta `#A18AB8`, verde `#82966D`, tinta `#49382D` y luz cálida `#D9B98A`.
- **Tipografía propuesta:** Cormorant Garamond para encabezados, Lora para narración y diálogos, Atkinson Hyperlegible para controles. La selección final, licencias y forma de carga siguen pendientes de aprobación y verificación.
- **Contenido:** conservar literalmente los textos aprobados del plan. No inventar textos para P1, P4 ni P5. La felicitación colectiva aprobada y los cinco diálogos aprobados de P3 se incluyen literalmente; los otros cinco diálogos siguen pendientes.
- **Arte:** no usar imágenes generadas por IA. No dar por disponibles ilustraciones de Farix ni recursos de terceros sin comprobarlos y obtener autorización/licencia.

## Esquema del libro y navegación

La tapa exterior es un estado de presentación, no una sexta página narrativa. Al abrirla, el pliego de escritorio muestra la guarda interior decorativa a la izquierda y la Página 1 a la derecha. Las siguientes posiciones del pliego son Página 2 a la izquierda con Página 3 a la derecha, y Página 4 a la izquierda con Página 5 a la derecha. La guarda no lleva historia ni texto nuevo. En móvil solo se presenta una página narrativa por vez; la guarda aparece únicamente como parte de la apertura/cierre si cabe sin reducir el área de lectura.

```text
ESTADO INICIAL          PRIMER PLIEGO           SEGUNDO PLIEGO          TERCER PLIEGO
┌──────────────┐        ┌─────────┬─────────┐   ┌─────────┬─────────┐   ┌─────────┬─────────┐
│ Tapa cerrada │  abrir │ Guarda  │ PÁG. 1  │ → │ PÁG. 2  │ PÁG. 3  │ → │ PÁG. 4  │ PÁG. 5  │
└──────────────┘        └─────────┴─────────┘   └─────────┴─────────┘   └─────────┴─────────┘
```

En escritorio, el lomo divide dos hojas equilibradas; los botones anterior/siguiente quedan fuera de la caja de texto y siempre visibles. En teléfono, una hoja ocupa el ancho disponible y puede crecer verticalmente para alojar el contenido. No se exige rotación y no se encoge el texto para encajarlo. La navegación por botones es principal; teclado y gesto horizontal opcional son complementarios. Los gestos no deben impedir scroll vertical, zoom ni selección de texto. La página activa y su posición se anuncian de forma accesible.

Las transiciones de tapa y de hoja usarán el mismo eje de bisagra, perspectiva y sombras cálidas descritos en el plan. Se bloquean pulsaciones repetidas solo durante la transición breve y se mantiene una alternativa reducida/inmediata para `prefers-reduced-motion`. El contenido permanece comprensible sin animación.

## Página 1 — El comienzo

### 1. Objetivo narrativo

Presentar a Farix como protagonista e invitar al visitante a comenzar una historia especial. Debe suscitar curiosidad y sensación de regalo. El texto de presentación, más allá del título aprobado, todavía no está definido y no se redacta en esta especificación.

### 2. Composición general

La tapa cerrada abre la experiencia: cuero marrón, marco fino de oro envejecido y un emblema original sencillo —por definir o crear manualmente— centrado. El rótulo de la tapa puede llevar el título aprobado **«El comienzo»** como único texto narrativo; no añadir subtítulos ni dedicatorias no aprobadas. La apertura revela la Página 1 en la hoja derecha, con un encabezado de título y un espacio de presentación claramente reservado.

### 3. Distribución de elementos

```text
TAPA CERRADA                         PÁGINA 1 (hoja derecha del primer pliego)
┌────────────────────────┐           ┌────────────────────────────┐
│ filete + esquinas      │           │ folio/marca discreta       │
│                        │           │       EL COMIENZO          │
│       emblema          │           │   área de presentación     │
│       título           │           │   (texto pendiente)        │
│                        │           │ motivo de umbral/luz       │
│ indicación «Abrir»     │           │ controles del libro        │
└────────────────────────┘           └────────────────────────────┘
```

- En tapa: título centrado y área de toque/botón de apertura amplia, con foco visible.
- En Página 1: título en tercio superior; presentación en una columna central con ancho de lectura moderado; motivo visual en borde inferior o lateral, nunca debajo del texto.
- La hoja izquierda inicial es una guarda de pergamino con ornamentación tenue, sin texto nuevo.

### 4. Jerarquía visual

1. Título «El comienzo».
2. Texto de presentación cuando sea aprobado.
3. Indicación/acción de abrir o continuar.
4. Emblema y detalles de borde.

El botón debe leerse como una acción, no como parte del relato. La portada puede usar Cormorant Garamond 600–700; controles en Atkinson Hyperlegible.

### 5. Colores y materiales

Cubierta en cuero `#704B35`, detalles de oro envejecido `#C6A36B` y luz `#D9B98A`. Interior en pergamino `#F2E4C8` con tinta `#49382D`; azul `#8297B8` solo como pequeño acento de misterio. Textura de cuero/papel aún no disponible ni seleccionada.

### 6. Ornamentación e ilustración

Filetes dobles finos, esquinas botánicas discretas, una estrella pequeña o cristal lineal como emblema. Motivo de umbral/luz cálida puede sugerir el inicio, pero debe ser SVG manual, CSS o arte autorizado aún por determinar. No usar un personaje o símbolo tomado de las obras de Farix sin su autorización.

### 7. Interacciones

- Activación de apertura mediante botón grande y teclado; opcionalmente, clic/toque sobre la tapa completa sin quitar el botón explícito.
- Foco visible y nombre accesible equivalente a «Abrir el libro».
- La apertura no adelanta ni omite la página narrativa 1.
- Navegación a página siguiente con control visible después de abrir.

### 8. Animación

La tapa rota desde el lomo con perspectiva y una sombra tenue; termina revelando la guarda y la Página 1. Duración y curva se ajustarán al prototipo. En movimiento reducido, abrir mediante transición corta o cambio directo. No añadir partículas intensas; si se incluyen, que sean pocas, lentas y decorativas.

### 9. Adaptación móvil

Tapa centrada dentro del ancho útil, con márgenes seguros y botón cómodo al tacto. En orientación vertical, la tapa mantiene proporción de objeto horizontal mediante su marco, sin exigir que ocupe todo el alto. Al abrir, se muestra solo Página 1; la presentación fluye en altura y puede usar scroll vertical normal. No recortar el título ni reducir el cuerpo para imitar una miniatura de doble página.

### 10. Recursos pendientes

Diseño de cubierta, emblema, guarda decorativa, motivo de umbral/luz y texto de presentación de P1. Ninguno se da por existente. Cualquier ilustración de Farix requerirá que se proporcione y autorice expresamente.

### 11. Criterios de aceptación visual

- La tapa se reconoce como libro de cuero cálido, no como panel oscuro ominoso.
- «El comienzo» y la acción de apertura se distinguen con claridad.
- La apertura revela P1 sin saltar contenido y funciona sin animación.
- El área de texto reservada no queda ocupada por adornos.
- En móvil, no hay recorte ni scroll horizontal y el botón puede activarse cómodamente.

## Página 2 — Una artista de mundos infinitos

### 1. Objetivo narrativo

Homenajear la creatividad de Farix con el texto aprobado, íntegro y sin alteraciones. La lectura es el foco principal.

### 2. Texto aprobado

Debe copiarse exactamente desde `PLAN_PROYECTO.md`, respetando palabras, puntuación, tildes y orden. Para evitar duplicar una versión y crear divergencias, este documento define su composición, no una nueva copia del texto.

### 3. Composición y distribución

En el pliego de escritorio, P2 queda a la izquierda y P3 a la derecha. P2 usa una columna editorial dentro de la hoja, con márgenes amplios y bloques de párrafo alineados a la izquierda. Título arriba; cuerpo debajo con separación uniforme. Un motivo lineal de lápiz/hoja puede ocupar una esquina exterior o margen inferior, no más de una franja menor de la superficie útil.

```text
┌───────────────────────────────┐
│ folio      UNA ARTISTA DE...  │
│                               │
│ párrafo 1                     │
│                               │
│ párrafo 2                     │
│                               │
│ párrafo 3                     │
│                               │
│ párrafo 4       motivo leve   │
└───────────────────────────────┘
```

No insertar ilustraciones entre frases ni reorganizar párrafos. Si el pliego disponible no admite el texto con cuerpo legible, la página crece verticalmente en móvil; en escritorio se revisará altura/ancho del libro antes de cambiar escala tipográfica.

### 4. Jerarquía visual

Título Cormorant Garamond 600–700; cuerpo Lora 400–500, alrededor de 18–20 px móvil y 19–21 px escritorio como punto inicial, con interlineado generoso según la dirección artística. No comprimir letras ni bajar el cuerpo para hacer caber la prosa. El texto debe seguir siendo seleccionable.

### 5. Colores y ornamentación

Pergamino `#F2E4C8`, tinta oscura `#49382D`; filete oro `#C6A36B` de poco peso. Violeta `#A18AB8` y azul `#8297B8` aparecen solo en acentos botánicos o artísticos. El fondo detrás de los párrafos permanece uniforme y de alto contraste.

Ilustración permitida: motivos abstractos originales de lápiz, hoja, página, flor o estrella. No representar ni imitar personajes, escenas u obras de Farix sin autorización. Recursos todavía pendientes.

### 6. Interacciones y animaciones

Solo controles de navegación anterior/siguiente y progreso del libro. Nada de animación decorativa que atraviese o tape la prosa. El cambio de página usa volteo físico coordinado con P1/P3; lectura y foco se conservan al terminar.

### 7. Adaptación móvil

Una sola hoja visible. Título y prosa forman una columna fluida, con ancho cercano al ancho útil menos márgenes cómodos. Los párrafos pueden continuar por scroll vertical; navegación se mantiene accesible sin tapar el texto. Motivo decorativo puede moverse al final de la prosa o desaparecer si compite por espacio. No existe desplazamiento horizontal.

### 8. Recursos pendientes

Motivo decorativo original/manual o arte autorizado; posible filete/ilustración de lápiz y elementos botánicos. Fuentes propuestas aún por verificar. El texto se toma del plan, sin reemplazos.

### 9. Criterios de aceptación visual

- Texto íntegro y literal, con cuatro bloques de párrafo en su orden original.
- Cuerpo cómodo de leer en móvil y escritorio; no se rasteriza.
- Título claramente separado y lomo/margen interior sin invadir letras.
- Ilustración decorativa subordinada y sin obras no autorizadas.

## Página 3 — Los periquitos viajeros

### 1. Objetivo narrativo

Invitar a explorar una bandada de diez personajes parcialmente escondidos, combinando naturaleza, humor y descubrimiento. Es la interacción principal del libro.

### 2. Composición general

Un árbol principal de copa amplia estructura la escena. El tronco nace cerca del tercio inferior; ramas gruesas se ramifican por la parte alta y laterales; flores y hojas crean planos de profundidad. La escena se compone como ilustración panorámica, pero sus zonas interactivas y elementos esenciales deben reacomodarse para móvil.

```text
ESCRITORIO (P2 izquierda, P3 derecha)          PÁGINA 3: ZONAS APROXIMADAS
┌──────────────────────┬──────────────────────┐   ┌──────────────────────┐
│ PÁGINA 2             │ contador: 0/10       │   │ A       B       C    │
│                      │ árbol y copa          │   │   D       E          │
│                      │  1   2   3   4   5   │   │ F   tronco   G       │
│                      │   6   7   8   9  10  │   │   H       I     J    │
│                      │ cartela / progreso    │   │ cartelas no tapan    │
└──────────────────────┴──────────────────────┘   │ controles              │
                                                  └──────────────────────┘
```

En el diagrama, A–J son espacios de diseño, no nombres ni personajes nuevos. En escritorio se distribuyen sobre copa, ramas y tronco dentro de P3; no cruzan el lomo hacia P2. Contador arriba, escena en el centro, cartela contextual cerca del personaje activo y navegación abajo o fuera del área ilustrada.

### 3. Distribución aproximada de los diez personajes

Las posiciones son una propuesta compositiva por zonas, no arte final. Ajustar con las ilustraciones reales sin cambiar requisitos de visibilidad o aprobación.

| Zona | Área aproximada en P3 | Ocultamiento decorativo previsto | Diálogo/estado |
|---|---|---|---|
| A | Copa superior izquierda | Una hoja bajo el pecho; rostro y alas visibles | Personaje pendiente 1 |
| B | Rama superior centro-izquierda | Flores pequeñas a un costado | Filósofo — aprobado |
| C | Copa superior derecha | Una rama delante de parte baja del cuerpo | Artista — aprobado |
| D | Rama media izquierda | Hojas laterales, cara y torso visibles | Asustadizo — aprobado |
| E | Rama media derecha | Una flor por delante de parte inferior | Soñador — aprobado |
| F | Tronco, lado izquierdo | Borde de rama delante de cola | Personaje pendiente 2 |
| G | Tronco, lado derecho | Hojas laterales sin cubrir cara/pecho | Personaje pendiente 3 |
| H | Copa baja izquierda | Hojas por debajo, ojos y parte amplia del torso visibles | Personaje pendiente 4 |
| I | Copa baja centro-derecha | Pétalos detrás de un ala | Mensajero — aprobado |
| J | Rama baja derecha | Rama delante de parte de cola, rostro despejado | Personaje pendiente 5 |

La ilustración final determinará qué gesto o pose corresponde mejor a cada zona. En todos los casos, como mínimo el 40 % del cuerpo debe quedar visible. La vegetación puede solaparse con el dibujo, nunca ocultarlo por completo.

### 4. Objetivos y zonas táctiles

- Cada ave tiene una zona interactiva mayor que su silueta visible, con área mínima cómoda y foco claro. Las zonas se dibujan como regiones separadas y no superpuestas; si las ilustraciones quedan cerca, se ajustan centros o se usa una lista alternativa.
- Decoración no interactiva no intercepta eventos del objetivo. Orden de capas y foco deben mantener el personaje activable.
- Operable por toque, puntero, Enter y Espacio. No exigir hover, precisión sobre un ojo/pico ni doble toque.
- Un objetivo descubierto se marca visualmente de forma distinta además del color (por ejemplo, pequeño sello/check y estado textual accesible).
- Se puede volver a activar un personaje para releer su diálogo; el contador solo cambia en el primer descubrimiento.

### 5. Contador e indicador de progreso

Mostrar «Descubiertos: n de 10» en una cartela estable en la parte superior de P3. Puede añadirse una hilera de diez marcas pequeñas como progreso visual, cada una con alternativa accesible y estado textual. No depender únicamente de una barra o color. La actualización se anuncia discretamente a lectores de pantalla, evitando anuncios repetidos o ruidosos.

Alternativa accesible: lista de diez botones con nombres/descripciones cuando estén aprobados; para los cinco sin nombre aprobado, ofrecer referencias neutrales «Periquito pendiente 6–10» como etiquetas internas temporales o índice, sin convertirlas en nombres narrativos. La lista permite descubrir cada personaje sin localizarlo visualmente en el árbol. Los textos de diálogo se muestran al activar el botón correspondiente.

### 6. Cartelas y diálogos aprobados

La cartela usa superficie marfil/pergamino, borde fino y un pequeño indicador visual de quién habla. En escritorio se ubica al lado del ave activa, dentro de la hoja P3; en móvil se coloca en una franja debajo/encima de la escena según el espacio, nunca fuera del viewport ni cubriendo otros objetivos. Si no cabe, la cartela ocupa el flujo vertical y la escena sigue accesible.

Incluir exactamente estos diálogos, sin cambios:

1. **Filósofo:** “Lo único que debés temer es al paso del tiempo. Es malo... no te espera para que cumplas tus sueños”.
2. **Asustadizo:** “¡Vine a desearte un feliz cumple, pero ese perico me asustó! ¡Y feliz cumple!”.
3. **Artista:** “¡Oye! ¿Y cuándo vas a dibujarme? ¡Exijo un retrato! ¡Tengo un perfil precioso!”.
4. **Soñador:** “Nunca dejes de imaginar mundos nuevos. Quién sabe... quizás algún día alguien pueda vivir dentro de uno de tus dibujos”.
5. **Mensajero:** “¡Psst! Antes de irme... todos los periquitos queríamos decirte algo: que nunca te falten motivos para sonreír, sueños por cumplir y personas que quieran verte feliz. ¡Te queremos, Farix!”.

Los diálogos restantes de las zonas A/F/G/H/J siguen pendientes de aprobación. No mostrar textos de marcador como si fueran diálogos.

### 7. Comportamiento al tocar

Primer toque/activación: el ave realiza un movimiento breve (un salto, aleteo corto o giro de cabeza que se definirá según el arte), queda marcada como descubierta, incrementa el contador una vez y muestra su cartela. Mantener la duración corta y sin desplazar otras zonas. Si una animación distrae o la preferencia reduce movimiento, revelar el estado sin movimiento. Las cartelas no se cierran automáticamente antes de que puedan leerse; al activar otra ave, se actualizan a su diálogo sin borrar descubrimientos.

Al llegar a diez, aparece una felicitación colectiva en una cartela o banda de celebración dentro de la escena. Se muestra exactamente así:

> ¡LO LOGRASTE! ¡Encontraste a todos! Bueno, algunos nos escondimos porque no queríamos trabajar demasiado... Pero vinimos todos a desearte un cumpleaños maravilloso. ¡FELICES 20, FARIX!

Debe aparecer una sola vez al completar los diez descubrimientos y permanecer accesible en el orden de lectura. El diálogo ya aprobado del Mensajero puede volver a leerse en su propia cartela, sin sustituir silenciosamente la felicitación colectiva.

El estado de descubrimiento de cada periquito se conserva al navegar entre páginas y también al cerrar y volver a abrir el libro durante la misma sesión. Volver a abrir el libro no reinicia el contador ni borra los personajes descubiertos; una sesión nueva puede comenzar sin progreso previo.

### 8. Color, tipografía y ornamentación

Verde natural `#82966D`, pergamino `#F2E4C8` y marfil `#E5D1A7` dominan. Azul y violeta distinguen flores/cristales; cuero y tinta definen tronco, contornos y texto. No asignar colores como identidad definitiva de cada periquito hasta tener arte autorizado. Cartelas con tinta oscura y Lora; controles/contador en Atkinson Hyperlegible.

### 9. Adaptación móvil

- P3 es una sola página, con árbol reencuadrado a la anchura disponible; no comprimir la escena panorámica hasta que las aves sean pequeñas.
- Reubicar aves en una composición apilada o dos columnas escalonadas; mantener la zona de toque separada y como mínimo 40 % del cuerpo visible en cada breakpoint.
- Preferir más altura y scroll vertical antes que ocultar personajes, hacer zonas diminutas o introducir scroll horizontal.
- Colocar contador, alternativa de lista y cartela en flujo estable; mantener navegación al alcance sin tapar aves.
- Verificar paisaje y retrato sin pedir al usuario cambiar orientación.

### 10. Recursos pendientes

Ilustración original/autorizada del árbol, diez aves y elementos botánicos; diseños de cartelas y marcas de progreso. Los cinco diálogos y posiblemente nombres/roles de las otras aves requieren aprobación. Ningún arte se considera disponible.

### 11. Criterios de aceptación visual

- Hay exactamente diez espacios/personajes interactivos, cada uno identificable y nunca totalmente oculto.
- Cada ave conserva como mínimo 40 % del cuerpo visible y cada zona táctil es mayor, separada y operable por teclado/tacto.
- Contador llega a 10/10; hay lista alternativa accesible; la felicitación colectiva solo aparece al completar los diez.
- Los cinco diálogos se presentan exactamente como arriba; los cinco restantes no se inventan.
- Cartelas caben en escritorio y móvil, no cubren controles y mantienen texto legible.
- Ningún elemento importante se recorta o provoca desbordamiento horizontal.

## Página 4 — ¡Felices 20, Farix!

### 1. Objetivo narrativo

Celebrar los veinte años con calidez y luz. El mensaje emotivo sobre tiempo, sueños y nuevas aventuras está descrito como intención, pero su redacción exacta no aparece aprobada en los documentos consultados. No se añade texto nuevo en esta especificación.

### 2. Composición general y distribución

En escritorio, P4 ocupa la hoja izquierda del tercer pliego. El título aprobado «¡Felices 20, Farix!» se coloca en el tercio superior y tiene la mayor escala. Debajo queda un área de mensaje central, actualmente pendiente de texto; el número 20 puede funcionar como motivo gráfico no textual dominante, con flores/estrellas pequeñas que guían la mirada hacia el centro. Dejar el área del mensaje sobre pergamino limpio.

```text
┌─────────────────────────────┐
│       folio / filete         │
│      ¡FELICES 20, FARIX!     │
│                             │
│   área del mensaje emotivo  │
│       (pendiente)            │
│  flores/estrellas discretas │
│      navegación             │
└─────────────────────────────┘
```

### 3. Jerarquía, color y tipografía

1. Título de cumpleaños.
2. Mensaje aprobado cuando exista.
3. Motivo visual del 20 y pequeños adornos.
4. Controles.

Cormorant Garamond 600–700 para el título, Lora para el mensaje y Atkinson Hyperlegible para navegación. Pergamino y tinta mantienen lectura; luz cálida y oro envejecido adquieren algo más de presencia que en otras páginas, siempre como filetes/reflejos, no como texto de bajo contraste. Azul/violeta/verde sirven para pequeños detalles florales.

### 4. Ilustraciones y ornamentos

Composición radial ligera o corona abierta de flores/estrellas alrededor del motivo principal, con mucho aire. Evitar globos, confeti abundante o recursos visuales genéricos que rompan la identidad de libro. Usar solo elementos manuales/originales autorizados; no se presume que estén disponibles.

### 5. Interacciones y animación

Sin interacción narrativa adicional definida. La navegación continúa hacia P5. Un brillo corto en el filete o el motivo puede acompañar la entrada, solo como opción posterior y con alternativa sin movimiento. No usar destellos detrás del mensaje.

### 6. Adaptación móvil

Una página a la vez, título centrado o alineado a margen con ancho suficiente. El mensaje se coloca debajo en flujo vertical; decoración se reduce y se mueve al perímetro. El motivo 20 no debe empujar el cuerpo a tamaño pequeño. Permitir scroll vertical si el mensaje aprobado lo requiere, sin scroll horizontal.

### 7. Recursos pendientes

Mensaje final aprobado, diseño gráfico del motivo 20, flores/estrellas y posibles detalles de ilustración. Sin texto adicional hasta aprobación.

### 8. Criterios de aceptación visual

- Título legible y celebratorio sin estética saturada.
- El mensaje aprobado, cuando se suministre, tiene superficie limpia y lectura prioritaria.
- El oro es decorativo y no debilita el contraste.
- La página respira y no parece una repetición de P1 o P2.

## Página 5 — Y la historia continúa...

### 1. Objetivo narrativo

Cerrar con una despedida sentimental que sugiera continuidad y esperanza. El texto final no consta como aprobado; no se inventa ni se coloca una frase de cierre en la página.

### 2. Composición y distribución

En escritorio, P5 ocupa la hoja derecha del último pliego y la enfrenta a P4. Título aprobado «Y la historia continúa...» cerca del tercio superior, con mucho espacio negativo alrededor. Un área central o inferior queda reservada al mensaje final pendiente. Un sendero de estrellas, una página que se repliega o una luz tenue hacia el lomo puede funcionar como motivo visual, sin construir un recuerdo o destino personal.

```text
┌─────────────────────────────┐
│       folio discreto        │
│ Y LA HISTORIA CONTINÚA...   │
│                             │
│   mensaje final pendiente   │
│                             │
│      luz / estrella         │
│   control «Cerrar libro»    │
└─────────────────────────────┘
```

### 3. Jerarquía, color y tipografía

Título en Cormorant Garamond 600–700, mensaje futuro en Lora y control en Atkinson Hyperlegible. Pergamino, tinta y cuero dominan; oro envejecido y luz cálida aparecen en menor cantidad que en P4. Reducir ornamentos para que el final se sienta íntimo.

### 4. Elementos visuales

Una línea de estrellas pequeñas, una rama fina o un pliegue de página dirige la mirada hacia el borde/lomo. No asumir ilustración o textura disponible. Mantener alto contraste detrás del eventual mensaje.

### 5. Interacción y cierre

El control «Cerrar libro» inicia una animación de cierre solo tras una acción explícita. Al terminar, el libro vuelve a la tapa cerrada y puede abrirse otra vez. No cerrar automáticamente antes de que el visitante termine de leer. El foco vuelve a un punto lógico después del cierre. Con movimiento reducido, realizar el cambio de estado con una transición breve o sin animación.

### 6. Adaptación móvil

Mostrar P5 sola, con área amplia para título y eventual mensaje; scroll vertical permitido. El control de cierre queda después del contenido y antes de navegación secundaria, con área táctil cómoda. No tapar texto ni obligar a girar el teléfono.

### 7. Recursos pendientes

Texto final aprobado, motivo de continuidad/cierre y posible arte autorizado. No se considera existente ningún recurso.

### 8. Criterios de aceptación visual

- La despedida transmite calma y esperanza solo mediante composición; no añade contenido narrativo no aprobado.
- El título se lee con claridad y el mensaje queda pendiente hasta su aprobación.
- Cierre explícito, reversible al reabrir y compatible con movimiento reducido.
- Espacio negativo y ornamentos sutiles distinguen P5 de la celebración de P4.

## Recursos globales pendientes

| Recurso | Páginas | Estado |
|---|---|---|
| Cubierta, lomo y emblema original | Tapa/P1 | Por crear manualmente o solicitar con autorización; no comprobado. |
| Guarda interior | Apertura | Motivo decorativo sin texto; pendiente de creación. |
| Arte decorativo de presentación | P1 | Pendiente; texto de presentación no aprobado. |
| Motivos de lápiz/hoja | P2 | Pendientes; no deben imitar obras de Farix. |
| Árbol, flores y ramas | P3 | Pendientes de crear/adquirir con licencia compatible. |
| Diez ilustraciones de periquitos | P3 | Pendientes; confirmar arte y poses que permitan al menos 40 % del cuerpo visible. |
| Cartelas, contador y progreso | P3 | Diseño funcional pendiente de implementación; no son recursos existentes. |
| Felicitación colectiva | P3 | Texto aprobado e incorporado literalmente en la sección de comportamiento de P3. |
| Motivo 20 y celebración | P4 | Pendientes de diseño/creación. |
| Motivo de cierre | P5 | Pendiente de diseño/creación. |
| Textura papel/cuero | Global | Preferir CSS/SVG manual; textura raster y licencia sin definir. |
| Tipografías propuestas | Global | Familias por aprobar; licencia, disponibilidad y método por verificar. |

## Decisiones todavía pendientes

- Texto de presentación de Página 1, mensaje de Página 4 y texto final de Página 5.
- Diálogos y nombres/roles narrativos de los otros cinco periquitos.
- Autorización y disponibilidad de cualquier ilustración original de Farix.
- Creación manual frente a encargo de arte y cualquier textura externa, con su licencia/atribución.
- Aprobación final, licencias y carga local/remota de las tres familias tipográficas propuestas.
- Detalle definitivo de las proporciones de página, tiempos de animación y puntos de quiebre, que requieren prototipo visual posterior.
