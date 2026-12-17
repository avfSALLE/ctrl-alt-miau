# Ctrl+Alt+Miau

> *Reinicia el teu dia*

Web de un cibercafé con gatos. El local tiene zona de ordenadores y consolas, cubículos para trabajar y un patio sin pantallas (zona Offline), y en él viven seis gatos, siguiendo el modelo de los *neko café* japoneses.

Proyecto final (ENDTERM) del módulo M04-Lenguajes de Marcas, de ASIR, en LA Salle FP Online. Está hecho solo con HTML, CSS y JavaScript, sin librerías ni frameworks.

- **Repositorio:** https://github.com/avfSALLE/ctrl-alt-miau
- **Web publicada:** https://ctrl-alt-miau.vercel.app

---

## 1. Planificación

| Requisito | Respuesta |
|---|---|
| **Temática** | Web de negocio de un cibercafé con gatos: zona de ordenadores y consolas con gatos que viven en el local, siguiendo el modelo de los *neko café* japoneses. |
| **Objetivo** | Dar a conocer el local y sus gatos, permitir filtrar los gatos por la zona donde suelen estar, consultar tarifas y carta, y reservar un puesto mediante un formulario. |
| **Target** | Público principal: jóvenes y adultos de 16 a 45 años aficionados a los videojuegos. Público secundario: amantes de los gatos de cualquier edad (los menores de edad deben venir acompañados de sus padres, de su tutor legal o de un adulto autorizado por ellos). |
| **Alcance** | Local: Un único local físico que da servicio a su comarca. |
| **Nombre del sitio** | Ctrl+Alt+Miau. Eslogan: *Reinicia el teu dia*. |
| **Logo del sitio** | [`assets/logo.svg`](assets/logo.svg): las teclas [Ctrl] [Alt] [Miau] en pixel art, como en un teclado, con un gato en la última. El favicon ([`assets/favicon.svg`](assets/favicon.svg)) es solo la tecla del gato. |
| **Paleta de colores** | Paleta CGA, la de las BIOS de los PC antiguos (ver tabla de abajo). |
| **Nombre y URL API externa** | TheCatAPI: `https://api.thecatapi.com/v1/images/search` |
| **Tipografía principal** | VT323 (Google Fonts) para títulos, botones y menú. H1: 2.5rem (40px), H2: 2rem (32px), H3: 1.5rem (24px). |
| **Tipografía secundaria** | IBM Plex Sans (Google Fonts) para los textos. Párrafo: 1rem (16px). |
| **Idiomas** | Catalán (principal) y castellano (carpeta `/es/`). |
| **Repositorio GitHub** | https://github.com/avfSALLE/ctrl-alt-miau |
| **Despliegue Vercel** | https://ctrl-alt-miau.vercel.app |

### Paleta de colores

He elegido la paleta CGA porque es la de las pantallas de BIOS, y quería que la web pareciera la pantalla de configuración de un PC antiguo. No es de materialpalette.com, que el enunciado recomienda pero no obliga.

| Uso | Modo oscuro | Modo claro |
|---|---|---|
| Fondo | `#0000AA` | `#C0C0C0` |
| Barra superior | `#00AAAA` | `#00AAAA` |
| Menú | `#AAAAAA` | `#0000AA` |
| Paneles | `#AAAAAA` | `#E0E0E0` |
| Texto | `#FFFFFF` | `#202020` |
| Destacado / títulos | `#FFFF55` | `#AA0000` |
| Botones | `#AA0000` | `#AA0000` |
| Gato del logo | `#FF77A8` | `#C2185B` |

### Tipografías

VT323 imita la letra de las pantallas antiguas, pero en textos largos cansa la vista, así que solo la uso en títulos, botones y menú. Para los textos he elegido IBM Plex Sans, que se lee bien y es de la familia tipográfica de IBM, la marca de los primeros PC. Los tamaños de VT323 son algo más grandes de lo normal porque es una fuente que se ve pequeña.

---

## 2. Bocetos

He hecho los bocetos con draw.io: cuatro páginas, cada una en versión móvil y escritorio. Las notas amarillas numeradas indican las zonas de interacción y de feedback. El archivo editable está en [`assets/bocetos/bocetos.drawio`](assets/bocetos/bocetos.drawio).

### Inici

**Móvil**

<img src="assets/bocetos/inici-mobil.png" alt="Boceto móvil de Inici" width="450">

**Escritorio**

<img src="assets/bocetos/inici-escriptori.png" alt="Boceto escritorio de Inici" width="900">

### Gats

**Móvil**

<img src="assets/bocetos/gats-mobil.png" alt="Boceto móvil de Gats" width="450">

**Escritorio**

<img src="assets/bocetos/gats-escriptori.png" alt="Boceto escritorio de Gats" width="900">

### Tarifes

**Móvil**

<img src="assets/bocetos/tarifes-mobil.png" alt="Boceto móvil de Tarifes" width="450">

**Escritorio**

<img src="assets/bocetos/tarifes-escriptori.png" alt="Boceto escritorio de Tarifes" width="900">

### Reserves

**Móvil**

<img src="assets/bocetos/reserves-mobil.png" alt="Boceto móvil de Reserves" width="450">

**Escritorio**

<img src="assets/bocetos/reserves-escriptori.png" alt="Boceto escritorio de Reserves" width="900">

---

## 3. Estructura del proyecto

```
/
├── index.html            Inici
├── gats.html             Els nostres gats (buscador y filtro)
├── tarifes.html          Tarifas y carta
├── reserves.html         Formulario de reserva
├── es/                   Versión en castellano (mismas páginas)
├── css/
│   ├── reset.css         Reset de estilos del navegador
│   └── styles.css        Estilos de la web
├── js/
│   └── main.js           Interacción (menú, modo oscuro, filtro, API, formulario)
├── assets/
│   ├── logo.svg          Logo (teclas Ctrl Alt Miau)
│   ├── favicon.svg       Icono de la pestaña (tecla del gato)
│   ├── img/              Fotos de los gatos y dibujos del local (de día y de noche)
│   ├── video/            Vídeo de la portada y su imagen de espera
│   └── bocetos/          Bocetos en PNG y archivo draw.io
├── capturas/             Capturas del README
└── README.md
```

---

## 4. Funcionamiento de la web

La web tiene cuatro páginas (Inici, Gats, Tarifes y Reserves) en catalán, y las mismas cuatro en castellano dentro de la carpeta `/es/`. El botón **ES / CA** de la cabecera cambia de idioma en la misma página. Todo el JavaScript está en un solo archivo, [`js/main.js`](js/main.js), que sirve para los dos idiomas: los ids son iguales y los textos se eligen según el atributo `lang` de la página.

### Diseño responsive

El diseño es *mobile-first*, con un solo punto de corte a 768px. En el móvil el contenido va en una columna y el menú se esconde detrás del botón **Menú**. En el escritorio el menú son pestañas como las de una BIOS, la página activa se ve invertida, las fichas de los gatos van en tres columnas y Tarifes y Reserves tienen una columna lateral.

<img src="capturas/funcionamiento-menu-movil.png" alt="La web en el móvil con el menú abierto" width="300">

### Modo claro y modo oscuro

El botón **Mode clar / Mode fosc** añade o quita la clase `modo-claro` al `body`, que cambia las variables de color de `:root`. La elección se guarda en el navegador (`localStorage`), así que no se pierde al cambiar de página. En la portada también cambia el dibujo del local: de noche en modo oscuro y de día en modo claro.

<img src="capturas/funcionamiento-modo-claro.png" alt="La portada en modo claro" width="900">

### Gato al azar (API)

En la portada, la sección **Coneix un mixet** pide una foto a TheCatAPI con `fetch`, `async/await` y `try/catch`. Mientras carga sale el texto *Carregant* con un cursor que parpadea, y si falla sale un mensaje de error en rojo: *el teu mixet és en un altre castell*. El botón **Un altre mixet** pide otra foto.

<img src="capturas/funcionamiento-api.png" alt="Una foto de un gato cargada desde la API" width="900">

### Buscador y filtro de gatos

En la página **Gats**, el buscador filtra las fichas por el nombre mientras se escribe, y los botones de zona (Tots, Gaming, Dev Lab, Offline) filtran por la zona preferida de cada gato. Las dos cosas se combinan. Un contador indica cuántos gatos se ven y, si no queda ninguno, aparece un aviso.

<img src="capturas/funcionamiento-filtro.png" alt="El filtro de gatos con la zona Dev Lab seleccionada" width="900">

### Paneles plegables

En **Tarifes**, los precios y las promociones se ven siempre, y los detalles están plegados: el equipo de cada zona y la carta de bebidas y snacks. Cada botón abre y cierra el bloque que tiene debajo, y la flecha cambia de ▼ a ▲. Un mismo trozo de código sirve para los dos botones.

<img src="capturas/funcionamiento-carta.png" alt="La carta de bebidas y snacks abierta" width="900">

### Formulario de reserva

El formulario usa la validación del navegador (campos obligatorios, correo, longitud del nombre, hora mínima y máxima), y los campos se ponen en rojo o en verde mientras se escribe. Al enviarlo, el JavaScript comprueba además el día y la hora: no deja reservar en lunes ni en fechas pasadas, y cada día solo dentro de su horario, hasta una hora antes de cerrar. Si todo está bien, sale el mensaje *Assoliment desbloquejat: reserva enviada!*

<img src="capturas/funcionamiento-formulario.png" alt="El mensaje de reserva enviada" width="900">

### Teclas de la BIOS

Como en una BIOS, la web se puede manejar con el teclado:

| Tecla | Acción |
|---|---|
| **F10** | Ir a Reserves |
| **ESC** | Ir a Inici |
| **← / →** | Ir a la pestaña anterior o siguiente del menú |
| **Tab** | Pasar de un enlace o campo al siguiente (con un recuadro de color) |

Las flechas no cambian de página si se está escribiendo en el buscador o en el formulario.


---

## 5. Validación y navegadores

### Validación W3C

He validado las páginas con el [validador de HTML del W3C](https://validator.w3.org) y las hojas de estilo con el [validador de CSS](https://jigsaw.w3.org/css-validator), subiendo los archivos.

| Archivo | Resultado |
|---|---|
| `index.html` | Sin errores ni avisos |
| `gats.html` | Sin errores ni avisos |
| `tarifes.html` | Sin errores ni avisos |
| `reserves.html` | Sin errores ni avisos |
| Páginas de `/es/` | Sin errores ni avisos |
| `css/reset.css` | Sin errores |
| `css/styles.css` | Sin errores, 17 avisos |

Los 17 avisos de `styles.css` son todos el mismo: el validador no comprueba las variables CSS porque su valor se resuelve en el navegador. Son informativos y no hay que corregir nada.

<details>
<summary>Capturas de la validación</summary>

<img src="capturas/w3c-index.png" alt="Validación de index.html" width="900">
<img src="capturas/w3c-gats.png" alt="Validación de gats.html" width="900">
<img src="capturas/w3c-tarifes.png" alt="Validación de tarifes.html" width="900">
<img src="capturas/w3c-reserves.png" alt="Validación de reserves.html" width="900">
<img src="capturas/w3c-reset-css.png" alt="Validación de reset.css" width="900">
<img src="capturas/w3c-styles-css.png" alt="Validación de styles.css" width="900">
<img src="capturas/w3c-styles-css-avisos.png" alt="Avisos de styles.css" width="900">

</details>

### Navegadores

He probado la web publicada en Vercel en **Firefox** y en **LibreWolf**. LibreWolf es una versión de Firefox, así que los dos usan el mismo motor (Gecko). El diseño responsive lo he probado con el modo de diseño adaptable de Firefox (Ctrl+Shift+M).

**Firefox**

<img src="capturas/navegador-firefox.png" alt="La web en Firefox" width="900">

**LibreWolf**

<img src="capturas/navegador-librewolf.png" alt="La web en LibreWolf" width="900">


---

## 6. Declaración transparente de IA

Durante todo el proyecto he utilizado la inteligencia artificial como herramienta de apoyo, principalmente para consultar dudas, valorar posibles soluciones y superar dificultades que han surgido durante el desarrollo.
La planificación y las decisiones principales han sido responsabilidad mía. He definido la temática, el nombre, el eslogan, el público objetivo, el estilo visual (inspirado en las BIOS y con toques de pixel art), la distribución del local, los gatos, los precios, los horarios, las promociones, etc.
En el apartado técnico, la IA me ha ayudado a realizar ajustes en el CSS e implementar algunas mejoras y funcionalidades en el JavaScript. También la he utilizado para traducir la web al castellano y generar el logotipo y las ilustraciones en pixel art, siempre siguiendo las ideas y la línea estética que había establecido previamente.
Por último, he gestionado personalmente el repositorio de GitHub, los commits, el despliegue en Vercel, la validación mediante W3C y las pruebas en diferentes navegadores.

---

## 7. Créditos

- **Fotos de los gatos y vídeo de la portada:** cedidos por amigos, con su permiso.
- **Foto del gato al azar:** [TheCatAPI](https://thecatapi.com).
- **Tipografías:** [VT323](https://fonts.google.com/specimen/VT323) e [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), de Google Fonts.
- **Logo, favicon y dibujos del local:** hechos para este proyecto, tal como se explica en la declaración de IA.
