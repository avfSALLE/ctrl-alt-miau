# Ctrl+Alt+Miau

> *Reinicia el teu dia*

Web de un cibercafé con gatos. El local tiene zona de ordenadores y consolas, cubículos para trabajar, y zona relax, en él viven seis gatos, siguiendo el modelo de los *neko café* japoneses.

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
| Barra superior | `#00AAAA` | `#0000AA` |
| Paneles | `#AAAAAA` | `#E0E0E0` |
| Texto | `#FFFFFF` | `#202020` |
| Destacado / títulos | `#FFFF55` | `#0000AA` |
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
│   ├── img/              Fotos de los gatos y del local
│   └── bocetos/          Bocetos en PNG y archivo draw.io
└── README.md
```

---

## 4. Funcionamiento de la web

*(Pendiente.)*

---

## 5. Validación y navegadores

*(Pendiente.)*

---

## 6. Declaración transparente de IA

*(Pendiente.)*
