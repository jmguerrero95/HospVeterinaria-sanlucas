# Hospital Veterinario San Lucas — Plantilla Marca Blanca (White-Label)

Sitio web estático de portafolio para hospital veterinario 24 horas. Diseñado tomando como referencia patrones visuales reales de hospitales veterinarios modernos (**Bond Vet**, **AniCura** y **Kivet**): paleta luminosa de **blanco clínico, azul cielo suave, azul marino de confianza (`#0E3A5D`), verde azulado médico (`#0D8A8A`) y acento coral (`#F26430`)**, emblema vectorial inequívocamente veterinario (cruz médica + huella) y tipografía `Outfit` + `Plus Jakarta Sans`.

Construido con **HTML5, CSS3 y JavaScript puro** (sin Node, sin bundlers, sin frameworks y sin base de datos), listo para subir a cualquier hosting compartido estándar.

## Características principales

- **Identidad completa de marca blanca:** emblema veterinario vectorial (`logo-mark.svg`, `logo-full.svg`), favicons SVG/PNG, `apple-touch-icon.png` y `site.webmanifest`.
- **Estructura pensada para hospital veterinario real:**
  - Barra superior con estado abierto/cerrado en vivo y teléfono de urgencias 24/7.
  - Hero moderno con marco fotográfico en arco, próxima cita disponible dinámica e indicadores de confianza.
  - **Áreas separadas para Perros y Gatos (*Cat Friendly*)** con acceso directo a reserva prefiltrada por especie.
  - **Banner destacado de Urgencias 24/7** con llamada directa y triaje.
  - **8 especialidades filtrables** con tarifas de referencia y modal de protocolo/preparación.
  - **Unidad de Odontología Veterinaria** (flujo en 4 pasos) + **3 casos clínicos** (*Milo*, *Nala* y *Rex*).
  - **Recorrido del hospital y tecnología** en 4 pestañas.
  - **Equipo médico** (4 especialistas con cédula), **Planes de salud** (*Mensual/Anual*), **Reseñas filtrables**, **Guías educativas con lector modal**, **FAQ** y **Contacto** con mapa OpenStreetMap (sin API key).
- **Herramientas interactivas exclusivas:**
  - **Triaje rápido de urgencias 24/7** (perro / gato) con prioridad roja, ámbar o verde y aviso prellenado por WhatsApp.
  - **Calendario preventivo personalizado** listo para imprimir o guardar en PDF (`@media print`).
  - **Agendador de citas en 3 pasos** con folio `SLV-XXXX`, descarga de evento `.ics` y confirmación por WhatsApp.
- **100 % responsivo:** desktop, tablet y móvil con menú lateral deslizable y barra de acción fija inferior (`Urgencias` | `WhatsApp` | `Agendar cita`).

## Cómo personalizarla para otro cliente (Marca Blanca)

1. **Datos, textos, teléfonos, precios y equipo:** edita [js/clinic-config.js](js/clinic-config.js).
2. **Colores, tipografía y radios:** modifica las variables CSS en [css/tokens.css](css/tokens.css).
3. **Logotipo y favicon:** sustituye los archivos en `assets/brand/`.
4. **Fotografías:** reemplaza las imágenes en `assets/img/` conservando los nombres o actualizando las rutas en `js/clinic-config.js`.
5. **Mapa:** actualiza las coordenadas en el `<iframe>` de OpenStreetMap dentro de [index.html](index.html).

## Despliegue en hosting normal

Sube todo el contenido de la carpeta a la raíz pública de tu servidor (`public_html/`, `www/` o `htdocs/`). No requiere compilación ni backend.

> **Nota sobre formularios:** El formulario de contacto y el agendador funcionan en el navegador y generan enlaces prellenados para WhatsApp y archivos `.ics`. Para recibir correos desde el servidor, conecta `#contactForm` a un script PHP (`mail()`/PHPMailer) o Formspree.

## Créditos de fotografía

Las imágenes locales en `assets/img/` provienen de **Pexels** bajo la licencia gratuita de Pexels.
