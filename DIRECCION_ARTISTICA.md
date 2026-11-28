# Dirección artística — Cumpleaños de Farix

## 1. Concepto visual y referencias estéticas

### Dirección: Fantasía equilibrada

El libro se percibe como un volumen ilustrado antiguo, cuidado a mano y querido por quien lo hizo: una pieza de fantasía cálida que invita a abrirse y recorrerla. Su lenguaje combina encuadernación de cuero, papel de pergamino, tinta legible y detalles botánicos. La magia aparece en pequeños destellos, cristales y motivos ornamentales; no en resplandores constantes, saturación intensa ni una atmósfera oscura.

Referencias descriptivas para orientar la implementación: libros de cuentos encuadernados en cuero; cuadernos de campo con láminas botánicas; papeles marfil impresos con tinta sepia; iniciales y marcos ornamentados de manuscritos ilustrados. Son referencias de materiales y composición, no instrucciones para copiar obras, personajes o ilustraciones existentes.

La experiencia mantiene una identidad de libro físico horizontal: en escritorio se ve un pliego con dos páginas enfrentadas; en teléfono se ve una página por vez, sin pedir que se rote el dispositivo. El marco y los motivos sugieren una página apaisada incluso en un viewport vertical. La lectura manda: el texto puede continuar verticalmente dentro de la página en móvil y nunca se achica hasta volverse difícil de leer.

## 2. Paleta cromática

Los colores indicados son la base del sistema. Los tonos claros sirven como superficies; la tinta oscura lleva el texto continuo. Los acentos se usan en dosis pequeñas o sobre superficies suficientemente contrastantes.

| Color | HEX | Función y uso |
|---|---|---|
| Pergamino | `#F2E4C8` | Fondo principal de las páginas; superficie cálida de lectura. |
| Marfil antiguo | `#E5D1A7` | Variación de página, reverso, tarjetas y paneles secundarios. |
| Oro envejecido | `#C6A36B` | Filetes, ornamentos, numeración y pequeños detalles; evitarlo como texto pequeño sobre pergamino. |
| Cuero marrón | `#704B35` | Cubierta, lomo, borde exterior y controles principales. |
| Azul suave | `#8297B8` | Acento de cielo, cristal o detalle de fantasía; en áreas acotadas. |
| Violeta tenue | `#A18AB8` | Acento secundario para flores, polvo mágico o detalles de página. |
| Verde natural | `#82966D` | Vegetación, hojas y elementos botánicos. |
| Tinta oscura | `#49382D` | Texto principal, contornos finos y títulos sobre superficies claras. |
| Luz cálida | `#D9B98A` | Resplandor localizado, iluminación suave y reflejos decorativos. |

### Combinaciones y contraste

- Texto corrido y títulos sobre pergamino o marfil: tinta oscura `#49382D`.
- Texto claro sobre cuero: pergamino `#F2E4C8`; reservar esta pareja para controles, etiquetas y títulos de cubierta.
- Oro envejecido, azul, violeta y verde: acentos decorativos, fondos de área amplia o estados acompañados por texto oscuro. No depender de ellos solos para transmitir estado ni usarlos como texto pequeño sobre pergamino.
- Luz cálida se mezcla con el fondo mediante áreas suaves y de baja opacidad, nunca detrás de bloques extensos de texto.
- En la implementación se comprobará el contraste de cada combinación real, incluidos foco, botones, estados deshabilitados y diálogo sobre ilustración, con el criterio de accesibilidad acordado para texto normal y grande. No se presupone que todos los acentos cumplen contraste como texto.

## 3. Tipografías y jerarquías

Propuesta de familias concretas, condicionada a verificar disponibilidad, licencia y carga durante la implementación:

1. **Títulos y encabezados:** `Cormorant Garamond`, preferentemente pesos 600–700. Su contraste de trazos y formas clásicas evocan títulos impresos y portadas de cuento. Para títulos pequeños o en fondos ilustrados, usar peso 700 y tinta oscura.
2. **Narración:** `Lora`, pesos 400–500. Diseñada para lectura prolongada en pantalla y con carácter editorial cálido. Cuerpo recomendado inicial: 18–20 px en móvil y 19–21 px en escritorio; interlineado aproximado de 1.55–1.7.
3. **Diálogos:** `Lora` 500, con cursiva solo para una frase breve o énfasis. El diálogo se presenta en globo o cartela de pergamino con el nombre del personaje claramente diferenciado; no usar una tipografía manuscrita para bloques largos.
4. **Elementos secundarios y controles:** `Atkinson Hyperlegible` 400–700 para contador, instrucciones y navegación. Fallback: `system-ui`, `Segoe UI`, sans-serif.

Fallbacks sugeridos: `Georgia`, serif para títulos y narración; `system-ui`, sans-serif para controles. Mantener el texto seleccionable y semántico; no rasterizar palabras en imágenes. Evitar fuentes de fantasía ornamentales para texto funcional.

### Escala y uso

- Título de página: móvil 28–36 px; escritorio 32–42 px, con ajuste fluido limitado para evitar saltos extremos.
- Subtítulo o nombre de personaje: 20–24 px.
- Narración: empezar en 18 px móvil y 19 px escritorio; aumentar si el viewport y la composición lo permiten. No bajar el cuerpo para encajar contenido; priorizar salto de línea y flujo vertical.
- Diálogo: 17–19 px móvil, con interlineado holgado y ancho de lectura moderado.
- Controles y contador: 16 px como referencia mínima, con área interactiva mayor que el glifo.
- Ancho de línea para prosa: aproximadamente 45–70 caracteres cuando la geometría lo permita.

No cargar pesos que no se usen. Si se decide alojar archivos tipográficos localmente, comprobar la licencia de redistribución y su peso; no descargar fuentes durante esta etapa. La opción final y el método de carga quedan sujetos a aprobación técnica.

## 4. Materiales y texturas

- **Papel:** base de pergamino mate, marfil cálido y variación tonal muy leve. La textura, si se crea, debe ser fina y de baja frecuencia; sin manchas fuertes, ruido visible ni líneas que atraviesen el texto.
- **Cubierta:** cuero marrón oscuro con borde, lomo y esquinas sugeridos por capas, trazos y sombras. No se afirma que exista una textura o ilustración de cuero disponible.
- **Bordes:** uno o dos filetes finos y una esquina ornamental discreta. Mantener margen interior suficiente para que la encuadernación no tape letras.
- **Páginas:** sensación de hoja física con leves diferencias de tono, borde y curvatura. La decoración no debe imitar desgaste que reduzca el contraste o parezca daño visual.
- **Texturas raster:** opcionales, pendientes de recurso y licencia; comprimir y mantenerlas pequeñas. CSS o SVG manual son preferibles para los detalles repetibles.

## 5. Ornamentación y recursos decorativos

Usar un vocabulario coherente de ilustración naturalista simplificada y trazos ornamentales finos:

- Flores, ramas y hojas en esquinas, márgenes o como separadores de sección.
- Cristales pequeños con contorno y una faceta de luz; solo como acento mágico.
- Estrellas puntuales y partículas escasas, situadas lejos de párrafos y controles.
- Filigrana y marcos basados en curvas o simetrías sencillas; no cerrar el contenido en una caja recargada.
- Inicial capitular opcional para una apertura de texto, siempre que no afecte el orden semántico ni el ancho de lectura.
- En la página 3, las hojas y flores pueden solapar visualmente a los periquitos, pero cada cuerpo debe conservar al menos 35–40 % visible y sus áreas táctiles no se reducen al dibujo expuesto.

La ornamentación se concentra en cubierta, esquinas, separadores y perímetros. Dejar el centro de lectura despejado. Evitar parpadeo, lluvia constante de partículas, destellos grandes, neón y adornos que se muevan sin acción del usuario.

## 6. Iluminación, sombras y profundidad

- Luz general suave desde arriba a la izquierda, como una lámpara cálida o luz de tarde.
- Sombras en capas: una sombra exterior difusa y moderada bajo el volumen del libro; sombra interior muy sutil junto al lomo; sombras de página separadas de los bordes ornamentales.
- La cubierta puede tener un relieve fino en filetes o emblema mediante contraste de tono y sombra corta, no con brillo metálico intenso.
- En el volteo, la sombra acompaña el movimiento de la hoja para reforzar espesor y dirección. Usar transformaciones y opacidad; evitar filtros pesados o grandes desenfoques animados.
- Las partículas luminosas son decorativas, pocas y estáticas o de movimiento casi imperceptible. Debe existir un equivalente sin animación y respetarse `prefers-reduced-motion`.
- Verificar contraste sobre cada sombra y fondo final; la sombra no puede hacer que el texto se funda con la página.

## 7. Tratamiento visual de las cinco páginas

La secuencia recorre misterio, inspiración, juego, celebración y despedida. Todas comparten papel, marco, numeración o marca editorial, tipografía, cuero y paleta; cambian el foco, el ritmo, la distribución y el acento cromático.

### Página 1 — El comienzo

Presentación de Farix como protagonista, con una composición de apertura y espacio negativo. Usar un motivo de umbral, libro o luz cálida que sugiera que algo comienza. El título tiene protagonismo; la decoración enmarca sin anticipar datos personales ni ilustraciones no autorizadas. Acentos de oro envejecido y azul suave, con pergamino y tinta oscura como base.

### Página 2 — Una artista de mundos infinitos

Página editorial serena, dedicada a la narración aprobada, que debe conservarse literalmente. Organizar el texto en párrafos con ancho cómodo, interlineado generoso y un margen de encuadernación despejado. Se puede acompañar con motivos manuales de lápiz, hoja, estrella o marco botánico, sin copiar obras ni personajes de Farix. Acentos violeta y azul suave muy medidos. El texto tiene prioridad sobre la ilustración.

### Página 3 — Los periquitos viajeros

Escena de jardín ilustrado, luminosa y juguetona, con diez periquitos en distintos planos. Usar verde natural, marfil y pequeños acentos violeta/azul. Plantas y flores los esconden parcialmente, pero cada pájaro mantiene a la vista al menos el 35–40 % del cuerpo. Las zonas táctiles son mayores que las ilustraciones visibles, tienen separación clara y foco visible. Diálogos en cartelas de pergamino; contador y alternativa accesible quedan en un área estable que no compite con la escena. Al descubrir los diez se revela la felicitación colectiva.

### Página 4 — ¡Felices 20, Farix!

Momento de mayor luminosidad y expansión, sin abandonar la paleta apagada. Usar luz cálida, pequeños motivos de estrellas/flores y una jerarquía clara para el mensaje de cumpleaños. El oro aparece algo más que en otras páginas, pero se conserva la tinta oscura para lectura. Evitar saturación, confeti denso o destellos que oculten palabras.

### Página 5 — Y la historia continúa...

Cierre íntimo y nostálgico. Reducir cantidad de ornamentos y abrir espacio en torno al texto; la luz cálida puede retirarse suavemente hacia el borde o el lomo. Un motivo de camino, página que se cierra o estrella distante sugiere continuidad sin imponer una historia personal no aprobada. La tapa cierra con movimiento lento y claro, con alternativa reducida o inmediata.

## 8. Reglas de composición y espaciado

- Mantener una retícula base de 4 u 8 px para alinear títulos, texto, marcos y controles.
- Proteger el margen interior junto al lomo y el área segura alrededor del borde físico de página.
- Dejar respiración alrededor del título y entre párrafos. Separar funcionalmente el texto narrativo de la navegación.
- Dar a cada página un foco principal; limitar ornamentos competidores y no colocar detalles de alto contraste detrás de la prosa.
- No usar ilustraciones de fondo con detalle alto detrás de bloques de texto. Si una escena comparte página con texto, reservar una superficie de papel uniforme para lectura.
- En la página interactiva, distribuir los diez objetivos por zonas y comprobar que las áreas de toque no se superpongan ni queden debajo de controles de navegación.
- Los controles deben estar siempre en una zona predecible, con estados normal, foco, activo y deshabilitado que no dependan solo del color.
- Ningún elemento esencial debe quedar fuera del marco o exigir desplazamiento horizontal.

## 9. Adaptación a escritorio y móviles

### Escritorio

- Libro abierto apaisado con dos páginas enfrentadas y lomo central visible.
- Mantener proporción entre hojas y volumen exterior; limitar ancho máximo para conservar sensación de objeto y evitar líneas de texto demasiado largas.
- Reservar márgenes para controles fuera del área de lectura cuando la ventana lo permita.

### Teléfonos y ventanas estrechas

- Mostrar una página por vez, sin obligar a rotar el teléfono.
- Conservar señales de formato horizontal —borde, lomo sugerido, marcos y orientación de composición—, pero adaptar la hoja al ancho útil del viewport. No reducir toda la página a una miniatura apaisada.
- Usar una superficie flexible que pueda crecer en altura y permitir desplazamiento vertical normal si el texto lo requiere. No fijar una altura que corte el contenido ni disminuir la tipografía para que todo quepa de una vez.
- Mantener navegación y controles dentro de áreas seguras del viewport; contemplar barras del navegador y safe areas.
- Ajustar los motivos ilustrados de la escena y sus áreas de toque a cada ancho, conservando el mínimo visible de cada periquito y evitando recorte.
- No introducir `min-width` ni elementos posicionados que ensanchen la página. El documento completo debe funcionar sin desplazamiento horizontal.

### Tabletas y puntos de transición

La transición entre página individual y doble pliego se decide por espacio real disponible, no solo por una etiqueta de dispositivo. En anchos intermedios, preferir una página por vez hasta que ambas páginas mantengan texto legible y controles cómodos. Los puntos de corte definitivos se ajustarán al prototipo y se verificarán visualmente.

## 10. Reglas de coherencia visual

1. Pergamino, tinta oscura, cuero y filete ornamental son el núcleo común de las cinco páginas.
2. Las variaciones de página se expresan con composición, ritmo y acentos, no cambiando completamente de paleta o lenguaje tipográfico.
3. Usar oro como detalle, no como superficie brillante dominante.
4. Mantener trazos, radios, grosores de borde y sombras dentro de una misma escala visual.
5. Reservar el mayor contraste para contenido, controles y foco; la decoración queda subordinada.
6. Preservar exactamente el texto aprobado y los cinco diálogos aprobados en sus versiones autorizadas. Los otros cinco diálogos no se presentan como definitivos.
7. No inventar recuerdos, atributos personales, obras disponibles ni datos biográficos sobre Farix.
8. No usar imágenes generadas por IA. No imitar obras ni personajes existentes de Farix sin autorización.
9. Usar recursos externos solo con licencia compatible verificada y atribución registrada.
10. Respetar movimiento reducido, navegación accesible y lectura aun cuando las animaciones estén desactivadas.

## 11. Recomendaciones para futura implementación

Estas son pautas de diseño, no archivos de código ni autorización para iniciar el desarrollo.

- **HTML:** estructurar cada página con regiones y encabezados semánticos; conservar el texto como contenido seleccionable. Navegación, contador y botones deben ser controles nativos con etiquetas claras.
- **CSS:** definir tokens para paleta, tipografía, márgenes, bordes y sombras; usar propiedades fluidas con límites y media queries para pliego de escritorio frente a página individual móvil. Mantener `overflow-x` libre de desbordamientos, sin ocultar errores de layout de forma indiscriminada.
- **JavaScript:** limitar comportamiento a estado de libro, navegación, periquitos descubiertos y diálogos; no hacer depender el diseño visual del script para que el texto siga siendo accesible.
- **SVG manual:** utilizarlo para filetes, emblemas y pequeños motivos botánicos/cristales cuando resulte adecuado; incluir alternativas accesibles según su función y mantener los trazos ligeros.
- **Animación:** priorizar `transform` y opacidad; respetar `prefers-reduced-motion`; asegurar botones anterior/siguiente y teclado además del gesto táctil. Las animaciones no deben bloquear texto ni foco.
- **Rendimiento:** evitar filtros animados, texturas enormes y demasiadas capas simultáneas. Dimensionar imágenes y declarar proporciones para reducir saltos de layout.
- **Verificación posterior:** inspeccionar visualmente móvil vertical, móvil horizontal, tableta y escritorio; comprobar legibilidad, recorte, zonas táctiles, foco, contraste, teclado y movimiento reducido.
- **Dependencias y fuentes:** seguir la tecnología inicial aprobada (HTML5, CSS3, JavaScript nativo y SVG). No añadir paquetes ni descargar fuentes/recursos sin autorización.

## 12. Inventario de recursos gráficos pendientes

No se ha comprobado que ninguno de los recursos siguientes exista ni esté disponible. Este inventario identifica necesidades; no afirma disponibilidad y no implica descarga o creación en esta etapa.

| Recurso pendiente | Uso previsto | Fuente preferida / comprobaciones |
|---|---|---|
| Diseño de cubierta y lomo | Apertura, marco del libro y cierre | Motivo manual original en CSS/SVG o ilustración provista y autorizada por Farix. |
| Motivo principal de página 1 | Presentación y misterio | Crear de forma original o solicitar material autorizado; no inventar recuerdos. |
| Acompañamiento visual de página 2 | Homenaje al arte y creatividad | Motivos decorativos originales/manuales; texto permanece protagonista. |
| Diez ilustraciones de periquitos | Interacción de página 3 | Crear/obtener ilustraciones originales autorizadas; verificar que cada cuerpo permita mostrar al menos 35–40 %. |
| Jardín y elementos botánicos | Escena de página 3 y separadores | SVG manual, CSS o recursos con licencia comprobada. |
| Motivos de celebración de página 4 | Estrellas, flores y detalles de luz | SVG/CSS manual o recurso externo licenciado y atribuido. |
| Motivo de cierre de página 5 | Despedida y cierre emotivo | Diseño manual original o ilustración autorizada. |
| Textura de papel y cuero | Superficies y cubierta | CSS/SVG manual primero; si se usa imagen, origen, licencia, atribución y peso por documentar. |
| Familias tipográficas propuestas | Títulos, narración y controles | Confirmar licencia, disponibilidad, subconjuntos/idiomas, pesos requeridos y método de carga. No descargadas ni verificadas aún. |
| Registro de atribuciones | Trazabilidad de cualquier recurso externo | Anotar autor, URL/fuente, licencia, atribución requerida, archivo y fecha de verificación. |

## Aspectos que requieren aprobación

- Selección final y método de carga de `Cormorant Garamond`, `Lora` y `Atkinson Hyperlegible`, sujeto a revisión de licencias y rendimiento.
- Si la cubierta y los motivos se crearán manualmente en CSS/SVG o se solicitarán ilustraciones originales autorizadas.
- Cualquier uso de obras originales de Farix y el alcance de autorización correspondiente.
- Texturas o recursos externos, una vez identificados, con licencia y atribución comprobadas.
- Mensajes narrativos o diálogos aún pendientes no se incorporan como finales sin aprobación específica.
