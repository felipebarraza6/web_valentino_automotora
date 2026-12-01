# Área de administración (Pages CMS)

El sitio usa **Pages CMS** para que el cliente pueda editar autos, fotos y textos sin tocar código. Pages CMS lee el archivo `.pages.yml` del repositorio y guarda cada cambio como un commit en GitHub. El workflow existente reconstruye y publica el sitio automáticamente.

## Qué se puede editar

Desde el panel del proyecto aparecen dos secciones:

- **Autos y empresa**
  - Datos de la empresa: nombre, dirección, teléfono, WhatsApp, correo, horarios, financiamiento y garantía.
  - Autos: marca, modelo, año, kilometraje, precio, transmisión, combustible, color, destacado, descripción y fotos.
  - Las fotos se suben a `public/images/cars/` y se guardan en el JSON como `/images/cars/archivo.webp`.
- **Textos del sitio**
  - Portada, sección de stock, tarjetas de acción, sección de confianza, contacto.
  - Página "Compramos tu auto": textos, puntos, formulario y mensaje de éxito.
  - Página "Crédito": textos, pasos, formulario y mensaje de éxito.
  - Ficha de auto y pie de página.
  - Títulos y descripciones SEO.

## Configuración inicial (una vez)

La configuración ya está versionada en `.pages.yml`. Solo falta conectar el repositorio:

1. Entrar a [app.pagescms.org](https://app.pagescms.org) e iniciar sesión con GitHub.
2. Instalar la GitHub App de Pages CMS en la cuenta dueña del repositorio (`felipebarraza6`).
3. Buscar y abrir el repositorio `web_valentino_automotora`.
4. Seleccionar la rama `master`.
5. Verificar que aparezcan las secciones **Autos y empresa** y **Textos del sitio**.
6. Abrir un auto existente para comprobar que los campos y las fotos se ven bien.

## Invitar al cliente

1. Dentro del proyecto, ir a **Collaborators**.
2. Elegir **Invite collaborator** e ingresar el correo del cliente.
3. Enviar la invitación.

El cliente **no necesita cuenta de GitHub**: recibe un correo, inicia sesión con ese mismo correo y puede editar el contenido que expone `.pages.yml`. El plan gratuito de Pages CMS incluye colaboradores.

## Cómo publica los cambios

1. El cliente edita y guarda en Pages CMS.
2. Pages CMS hace un commit a `master`.
3. GitHub Actions ejecuta `.github/workflows/deploy.yml`.
4. GitHub Pages publica la nueva versión (puede tardar uno o dos minutos).

### Publicación temporal en Cloudflare

Mientras la cuenta de GitHub tenga el problema de facturación, el sitio está publicado en:

- https://valentino-automotora.pages.dev

Ese deploy se hizo de forma manual desde la carpeta `dist`. Los cambios que se guarden en Pages CMS **no se publican solos** ahí: quedan en GitHub, pero Cloudflare no reconstruye hasta que se conecte el repositorio o se vuelva a subir el build. Cuando GitHub Actions vuelva a funcionar, GitHub Pages retomará la publicación automática.

## Recomendaciones

- Cambiar el **slug** de un auto cambia su URL. Si el auto ya fue compartido, conviene mantener el slug.
- Las fotos deben subirse desde el campo **Fotos** del auto para que queden asociadas correctamente.
- No editar `.github/` ni archivos de configuración desde el panel.
- Si una foto no aparece, revisar que la ruta guardada empiece con `/images/cars/`.
- Antes de cambios masivos, hacer una copia del repositorio o trabajar en una rama.

## Desarrollo local

El panel no se ejecuta dentro de la web. Para probar el sitio localmente sigue usando:

```bash
npm run dev
```
