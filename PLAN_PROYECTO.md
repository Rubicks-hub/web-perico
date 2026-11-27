# Plan del proyecto: libro interactivo de cumpleaños para Farix

## Alcance y estado de inspección

Este documento planifica la experiencia a partir del brief proporcionado y las modificaciones aprobadas por la usuaria. Se volvió a intentar inspeccionar el proyecto y leer los skills, pero la herramienta de ejecución de Windows volvió a fallar al iniciar (`setup refresh had errors`). Por tanto, no fue posible verificar la estructura actual ni leer estos archivos:

- `.agents/skills/frontend-app-builder/SKILL.md`
- `.agents/skills/farix-interactive-storybook/SKILL.md`

No se presupone ni inventa el contenido de esos skills. Antes de implementar, habrá que leerlos y contrastar este plan con sus indicaciones. La inspección inicial del directorio tampoco pudo confirmarse. Este documento se actualiza como `PLAN_PROYECTO.md` según lo solicitado.

## Concepto y experiencia

Un libro ilustrado de cinco páginas, con tapa cerrada al inicio, apertura explícita y navegación secuencial por toque o controles visibles. En escritorio se presenta abierto en formato horizontal, con dos páginas enfrentadas. En teléfonos se muestra una página por vez, conservando la estética horizontal del libro y sin pedir que se gire el dispositivo. La composición debe evitar texto pequeño y contenido recortado. Las páginas conservan apariencia de papel y profundidad, pero texto y controles siguen siendo legibles y utilizables sin depender de la animación.

La historia se organiza como: presentación de Farix; homenaje a su arte con el texto aprobado, que se conserva literalmente; escena interactiva de diez periquitos; felicitación por los veinte; despedida y cierre animado. Los cinco diálogos siguientes son los aprobados y deben incluirse exactamente:

1. **Filósofo:** “Lo único que debés temer es al paso del tiempo. Es malo... no te espera para que cumplas tus sueños”.
2. **Asustadizo:** “¡Vine a desearte un feliz cumple, pero ese perico me asustó! ¡Y feliz cumple!”.
3. **Artista:** “¡Oye! ¿Y cuándo vas a dibujarme? ¡Exijo un retrato! ¡Tengo un perfil precioso!”.
4. **Soñador:** “Nunca dejes de imaginar mundos nuevos. Quién sabe... quizás algún día alguien pueda vivir dentro de uno de tus dibujos”.
5. **Mensajero:** “¡Psst! Antes de irme... todos los periquitos queríamos decirte algo: que nunca te falten motivos para sonreír, sueños por cumplir y personas que quieran verte feliz. ¡Te queremos, Farix!”.

Los otros cinco diálogos quedan como propuestas pendientes de aprobación. La felicitación colectiva se muestra al descubrir los diez personajes.

### Texto aprobado de la página 2 — conservar literalmente

> Farix siempre ha tenido una forma especial de mirar el mundo.
>
> Donde otros ven una hoja en blanco, ella encuentra la posibilidad de dar vida al arte. Los lápices bailan al compás de su imaginación, construyendo algo visualmente hermoso.
>
> Ha creado personajes con historias profundas y mundos enteros donde algunos desearían vivir y otros preferirían no hacerlo. Mundos llenos de colores y fantasía, capaces de abordar temas delicados e importantes a través de una historia que todavía se está escribiendo.
>
> Y aunque aún quedan muchísimas cosas por descubrir, hay algo que nunca debería cambiar: esa curiosidad que la impulsa a crear.

## Arquitectura propuesta

Primero confirmar el stack y los archivos existentes, respetando los skills y evitando añadir dependencias hasta recibir autorización. La propuesta debe representar en escritorio un pliego horizontal de dos páginas enfrentadas, y en móvil una página por vez con proporción horizontal adaptable al ancho disponible, sin rotación obligatoria ni recortes. Si no hay una estructura preexistente que deba conservarse, una organización sencilla sería:

```text
src/
  app/                 # montaje, estado de navegación y ciclo del libro
  components/
    Book/              # tapa, lomo, páginas, controles
    Aviary/            # escena y periquitos interactivos
    Motion/            # transiciones y preferencias de movimiento
  content/
    story.ts           # textos y datos narrativos centralizados
    birds.ts           # diez personajes, diálogos y estado de aprobación
  styles/
    tokens.css
    base.css
    book.css
    aviary.css
  assets/
    illustrations/     # originales autorizados y optimizados
    textures/          # texturas con licencia comprobada
public/                # solo recursos que el stack requiera servir estáticamente
```

La estructura es una propuesta, no una instrucción para crearla ahora. Mantener contenido narrativo separado de presentación y comportamiento permite revisar diálogos y atribuciones sin buscar cadenas en componentes.

## Solución técnica para el libro

Representar el libro como un componente con índice de página actual y estados `closed`/`open`. Cada página es una superficie semántica independiente, con contenido legible en el orden del DOM. En escritorio, mostrar dos páginas enfrentadas en formato horizontal; en teléfonos, mostrar una página por vez y mantener la estética horizontal adaptando el área de lectura al viewport, sin exigir rotación. Ajustar tipografía, espaciado y altura al contenido para evitar texto pequeño y recortes; cuando sea necesario, permitir desplazamiento vertical natural dentro de la página.

Para el volteo, usar CSS 3D (`transform: rotateY(...)`, `transform-origin` en el lomo, `perspective`, `backface-visibility`) sobre páginas superpuestas. Animar una sola página activa por transición, con duración breve y curva suave. El cambio de índice debe sincronizarse con el final de la transición, evitando dobles avances durante la animación. Las páginas anterior/siguiente también tendrán controles explícitos; el gesto de deslizar será complementario, nunca el único medio.

La apertura y el cierre se modelan como transiciones de tapa con estado, y no como navegación de página. Para `prefers-reduced-motion: reduce`, sustituir el giro por un cambio inmediato o fundido corto. Si el navegador o el dispositivo presenta problemas con capas 3D, degradar a transición bidimensional sin bloquear el acceso al contenido.

## Diez periquitos e interacciones

Definir un arreglo de diez objetos con identificador estable, nombre/rol, diálogo, estado de aprobación y posición adaptable. La escena distribuye los personajes en zonas de la ilustración; al menos 35–40% del cuerpo de cada uno debe permanecer visible detrás de hojas, flores, ramas u otros elementos. Las zonas táctiles serán mayores que las ilustraciones visibles, sin solaparse de forma confusa, y las capas decorativas no cubrirán por completo objetivos ni foco accesible.

Cada periquito será un control activable por toque, clic, Enter y Espacio, con etiqueta accesible. Al descubrirlo, se muestra su diálogo en una burbuja o panel cercano que no quede fuera del viewport. El estado descubierto se refleja en un contador accesible («n de 10») y en una alternativa accesible para descubrirlos, como una lista de controles con sus nombres, que no dependa de acertar sobre ilustraciones parcialmente ocultas. Tras descubrir los diez, aparece la felicitación colectiva una sola vez. No depender solo del color, sonido o movimiento para comunicar descubrimiento.

Los cinco diálogos pendientes se señalan como borradores en los datos internos; no deben presentarse como aprobados. Los roles y textos aprobados ya mencionados se conservan sin alteraciones.

## Recursos gráficos necesarios

- Ilustraciones originales de Farix, solo si ella las proporciona o autoriza expresamente para este homenaje; no reutilizar ni imitar personajes u obras sin permiso.
- Ilustraciones originales encargadas o dibujadas específicamente para tapa, fondos de páginas y diez periquitos, si no hay material autorizado.
- Decoración de papel, lomo, sombras, flores, ramas y hojas mediante CSS y/o SVG manual.
- Texturas o fotografías solo después de comprobar licencia y procedencia. Mantener un registro de fuente, licencia, atribución requerida y ubicación de cada recurso.
- Variantes recortadas y optimizadas para móviles, con dimensiones explícitas y formatos modernos cuando la compatibilidad del proyecto lo permita.

No se usarán imágenes generadas por IA ni se descargarán recursos durante esta etapa.

### Inventario de recursos pendientes

- Ilustración autorizada para portada y tapa, o diseño decorativo manual equivalente.
- Fondos/ilustraciones de las páginas 1, 2, 4 y 5, por confirmar con Farix.
- Diez ilustraciones de periquitos con variantes o poses que permitan ocultar parcialmente cada cuerpo conservando visible al menos 35–40%.
- Elementos de escena: flores, hojas, ramas y decoración, preferentemente SVG manual o CSS.
- Texturas de papel y cubierta; decidir si se crean con CSS/SVG o se seleccionan luego con licencia verificada.
- Registro de procedencia, licencia, atribución necesaria, formato, dimensiones y peso de cada recurso que se apruebe.

## Riesgos y mitigaciones en teléfonos

- **Texto largo y páginas estrechas:** diseñar tipografía y espaciado a partir de viewport móvil; permitir desplazamiento vertical dentro de la página si hace falta, sin desbordamiento horizontal.
- **Capas 3D y rendimiento:** limitar páginas transformadas simultáneamente, evitar filtros costosos y probar en dispositivos de gama media; proporcionar transición alternativa.
- **Gestos conflictivos:** no capturar todos los deslizamientos; permitir scroll vertical normal y activar el giro solo ante gesto horizontal claro. Añadir botones anterior/siguiente.
- **Toques superpuestos en la pajarera:** dimensionar áreas de toque, separar objetivos, controlar orden de capas y ofrecer alternativa en lista.
- **Orientación y tamaños variables:** usar dimensiones fluidas, límites de ancho/alto y revisar móvil en vertical y horizontal; no fijar la escena a una proporción que recorte contenido esencial.
- **Accesibilidad:** foco visible, orden de teclado, nombres accesibles, contraste suficiente, anuncios de cambios de página y opción de movimiento reducido.
- **Carga de ilustraciones:** optimizar peso y dimensiones, declarar tamaños para evitar saltos de diseño y cargar recursos no inmediatos de forma diferida cuando sea apropiado.
- **Contenido aún no aprobado:** separar claramente textos aprobados y propuestas, especialmente los cinco diálogos restantes y las tres definiciones previas referidas pero no adjuntas.

## Orden de implementación propuesto

1. Inspeccionar archivos existentes y leer ambos skills; adaptar el plan al stack, convenciones y recursos encontrados.
2. Confirmar qué ilustraciones están autorizadas, reunir atribuciones y cerrar los diálogos pendientes de aprobación.
3. Definir el modelo de contenido de páginas y periquitos, los estados y el recorrido accesible.
4. Construir estructura visual estática mobile-first: tapa, páginas, controles y escena de la pajarera.
5. Implementar navegación y estados de apertura, página, descubrimiento y cierre.
6. Añadir animaciones 3D, gestos opcionales y alternativa de movimiento reducido.
7. Integrar y optimizar recursos gráficos autorizados; añadir registro de licencias y atribuciones.
8. Revisar experiencia con tamaños móviles y escritorio, teclado, lector de pantalla y navegadores modernos; corregir desbordamientos, zonas táctiles y rendimiento.

## Decisiones para aprobación

- La navegación principal será secuencial, con botones visibles y gesto horizontal opcional.
- En escritorio se mostrará el libro abierto con dos páginas enfrentadas; en móvil, una página por vez con estética horizontal y sin rotación obligatoria.
- La animación se implementará con CSS 3D y tendrá alternativa accesible de movimiento reducido.
- Los diez periquitos tendrán posiciones adaptables, al menos 35–40% del cuerpo visible, zonas táctiles más grandes que sus ilustraciones, contador y alternativa accesible. Al descubrir los diez aparecerá la felicitación colectiva.
- Se incluirán exactamente los cinco diálogos aprobados enumerados en este documento; los otros cinco seguirán pendientes.
- Queda pendiente el inventario y selección de recursos gráficos autorizados; no se descargarán imágenes ni se utilizará generación por IA.
- La implementación queda pendiente de inspeccionar los skills, confirmar el stack y resolver los diálogos y recursos que no aparecen en el brief.
