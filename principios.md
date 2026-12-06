# Principios para el desarrollo web

Estas reglas son obligatorias en cada cambio, por pequeño que sea. Si una regla entra en conflicto con una instrucción puntual del usuario, avisa del conflicto antes de actuar.

---

## 1. Antes de escribir código

- **Revisa lo que ya existe.** Busca en el proyecto si hay un componente, estilo, función o utilidad que ya resuelva lo que vas a implementar. Reutiliza y extiende antes de crear.
- **Evita la redundancia.** Si otra parte del código ya hace lo mismo, no lo dupliques. Unifica o reutiliza.
- **Entiende el alcance.** Modifica solo lo necesario para la tarea. No refactorices ni cambies cosas no relacionadas sin pedirlo.
- **Verifica los estándares.** Todo lo que implementes debe cumplir con los estándares web vigentes (W3C, WHATWG, WCAG).

## 2. Calidad del código

- **Nada innecesario.** No agregues código, dependencias, estilos, comentarios obvios ni elementos que no cumplan una función real.
- **Código moderno.** No uses tecnologías obsoletas cuando existe una alternativa moderna y soportada. Por ejemplo:
  - CSS Grid y Flexbox en lugar de `float` o tablas para maquetar.
  - Variables CSS (`--var`) en lugar de valores repetidos.
  - `const`/`let`, módulos ES, `async/await`, `fetch`, optional chaining.
  - `clamp()`, `min()`, `max()`, `aspect-ratio`, `gap`, `:has()` y container queries cuando aporten.
- **HTML semántico.** Usa `header`, `nav`, `main`, `section`, `article`, `footer`, `button`, `a`, etc. según corresponda. No uses `div` ni `span` donde exista una etiqueta semántica adecuada.
- **Sin estilos en línea** ni `!important`, salvo que no haya otra opción.
- **Nombres claros y consistentes** para clases, variables y funciones. Sigue la convención que ya use el proyecto.
- **Dependencias mínimas.** No agregues una librería para algo que se resuelve con unas pocas líneas de código nativo.

## 3. Responsive (siempre)

- Todo cambio debe funcionar bien en móvil, tablet y escritorio. Piensa en el diseño responsivo desde el inicio, no como un añadido posterior.
- Enfoque **mobile-first**: estilos base para móvil y `min-width` para pantallas mayores.
- Usa unidades relativas (`rem`, `em`, `%`, `vw`, `clamp()`) en lugar de valores fijos en píxeles cuando sea posible.
- Incluye siempre `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Evita el scroll horizontal en cualquier tamaño de pantalla.
- Áreas táctiles de al menos 44×44 px en botones y enlaces.
- Imágenes y videos fluidos (`max-width: 100%`, `height: auto`).
- Respeta `prefers-reduced-motion` y `prefers-color-scheme` cuando aplique.

## 4. Rendimiento

- Mantén la web rápida y ligera. Cada byte adicional debe justificarse.
- Optimiza imágenes: formatos modernos (WebP o AVIF), dimensiones correctas, `width` y `height` definidos para evitar saltos de diseño (CLS).
- Aplica `loading="lazy"` a imágenes y iframes que no estén en la primera pantalla.
- Carga los scripts con `defer` o `type="module"`. Evita bloquear el renderizado.
- Prefiere CSS sobre JavaScript para animaciones y efectos. Anima solo `transform` y `opacity`.
- Evita fuentes, iconos o librerías completas cuando solo se usa una parte.
- Elimina CSS y JS sin usar.
- Objetivo: buenos resultados en Core Web Vitals (LCP, INP, CLS).

## 5. Accesibilidad

- Contraste de color suficiente (WCAG AA como mínimo).
- Todas las imágenes informativas con `alt` descriptivo. Las decorativas con `alt=""`.
- Todo elemento interactivo debe ser accesible con teclado y tener un estado `:focus-visible` claro. Nunca quites el `outline` sin ofrecer un reemplazo.
- Usa los atributos ARIA solo cuando el HTML semántico no sea suficiente.
- Jerarquía de encabezados lógica: un solo `h1` por página, sin saltar niveles.
- Los formularios deben tener `label` asociado a cada campo.
- Define el atributo `lang` en `<html>`.

## 6. SEO y metadatos

- `<title>` único y descriptivo, y `meta description` por página.
- Etiquetas Open Graph para compartir en redes.
- URLs limpias y enlaces con texto descriptivo (nunca "haz clic aquí").
- Datos estructurados (JSON-LD) cuando aporten valor.

## 7. Seguridad

- No expongas claves, tokens ni datos sensibles en el código del cliente.
- Valida y sanea toda entrada del usuario.
- Usa HTTPS y añade `rel="noopener noreferrer"` en enlaces externos con `target="_blank"`.
- Evita `innerHTML` con contenido no confiable.

## 8. Compatibilidad

- Usa funciones modernas, pero verifica su soporte en navegadores actuales (caniuse) antes de depender de ellas.
- Aplica mejora progresiva: la web debe seguir siendo usable si algo no es compatible.

---

## Diseño

### Tipografía
- **Usa la fuente Inter** como tipografía principal en todo el sitio.
- Cárgala de forma eficiente: solo los pesos necesarios (por ejemplo 400, 500, 600, 700), `font-display: swap` y, si es posible, alojada localmente o como fuente variable.
- Define una pila de respaldo: `font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;`
- Usa una escala tipográfica consistente y un interlineado cómodo (1.5 a 1.7 para texto de lectura).

### Títulos y textos
- **No pongas mini títulos, etiquetas o "burbujas" encima de un título principal** (por ejemplo, una pastilla pequeña con texto como "Nuestros servicios" sobre el título de la sección). El título debe hablar por sí solo.
- Cada sección tiene un solo título claro. Sin subtítulos decorativos redundantes.
- Textos concisos. Elimina el relleno y las frases que no aporten información.

### Botones y enlaces
- **No agregues flechas (→, ↗, ›) a todos los botones o enlaces** que llevan a otra parte. Usa íconos solo cuando aclaren algo de verdad.
- Los botones deben tener texto claro y orientado a la acción ("Solicitar cotización", no "Click aquí").
- Mantén una jerarquía clara: un botón primario por vista y los demás como secundarios.
- Estados visibles: `hover`, `focus-visible`, `active` y `disabled`.

### Consistencia visual
- Define un sistema de diseño con variables CSS: colores, espaciados, radios de borde, sombras y tamaños de fuente. No uses valores sueltos.
- Paleta de colores limitada y coherente. Máximo un color de acento principal.
- Espaciado basado en una escala (por ejemplo 4/8 px) y mucho espacio en blanco.
- Los mismos componentes deben verse y comportarse igual en todo el sitio.
- Evita la sobrecarga visual: sin sombras, degradados, bordes o animaciones excesivas.
- Las animaciones deben ser sutiles, breves (150 a 300 ms) y con propósito.
- Íconos de un solo estilo y familia (preferiblemente SVG en línea o sprite).

### Imágenes
- Solo imágenes que aporten valor. Nada de fotos genéricas de relleno.
- Mantén proporciones consistentes (`aspect-ratio`) entre imágenes del mismo tipo.

---

## Antes de entregar cualquier cambio

Verifica esta lista:

- [ ] ¿Cumple con los estándares web y el HTML es válido y semántico?
- [ ] ¿Reutilicé lo existente y evité duplicar código?
- [ ] ¿Eliminé todo lo que sobra?
- [ ] ¿Funciona en móvil, tablet y escritorio?
- [ ] ¿Usa código moderno en vez de obsoleto?
- [ ] ¿Es accesible con teclado y tiene buen contraste?
- [ ] ¿No empeora el rendimiento?
- [ ] ¿Respeta las reglas de diseño (Inter, sin mini títulos, sin flechas innecesarias)?
- [ ] ¿Probé que no rompí nada que ya funcionaba?