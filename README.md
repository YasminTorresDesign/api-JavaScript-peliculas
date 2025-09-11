# 🎬 MovieApp - Buscador de Películas

Aplicación web desarrollada en **HTML, CSS y JavaScript** que se conecta con la API de [The Movie Database (TMDb)](https://www.themoviedb.org/) para mostrar las películas populares y permitir al usuario buscar títulos específicos.  
Incluye una interfaz moderna estilo Netflix con modales para ver detalles de cada película.

---

## ✨ Características
![Pantalla principal](img/principal.png)

- 🎥 **Películas populares** cargadas automáticamente desde la API.
- 🔍 **Buscador interactivo** que permite buscar por título (funciona con botón o tecla Enter).

![Modal de película](img/modal.png)

- 📑 **Modal con información detallada** de la película seleccionada:
  - Póster
  - Título
  - Descripción
  - Fecha de lanzamiento
  - Calificación
  - Tráiler (si está disponible)
- 🚫 **Manejo de errores**: si no se encuentra una película, se muestra un modal especial con animación de vibración.
- 🎨 **Diseño responsivo** con tarjetas animadas estilo Netflix.

---

## 🛠️ Tecnologías utilizadas

- **HTML5**  
- **CSS3** (Grid, Flexbox, animaciones)  
- **JavaScript (Vanilla)**  
- **API externa**: [TMDb API](https://developers.themoviedb.org/3)  

---

## 🚀 Instalación y uso

1. Clona este repositorio:
   ```bash
   git clone https://github.com/YasminTorresDesign/api-JavaScript-peliculas.git
2. Entra a la carpeta del proyecto:
    ```bash
    cd api-JavaScript-peliculas
3. Abre el archivo index.html en tu navegador favorito.
(no requiere servidor, solo conexión a internet para la API)

---

## 🔑 Configuración de la API

Este proyecto utiliza una API Key de TMDb.
En el archivo app.js asegúrate de reemplazar la variable con tu propia clave:

const API_KEY = "TU_API_KEY";

Puedes obtener tu clave gratuita en: https://www.themoviedb.org/settings/api

---

## 🌐 Despliegue

Este proyecto ha sido desplegado con **GitHub Pages**, una herramienta gratuita para alojar sitios web estáticos directamente desde un repositorio de GitHub.

🔗 Puedes ver el sitio en línea aquí:  
https://yasmintorresdesign.github.io/api-JavaScript-peliculas/

### 🚀 ¿Cómo lo desplegué?

1. Subí todo el proyecto a un repositorio de GitHub.
2. Entré a la pestaña **Settings** del repositorio.
3. En el menú lateral, seleccioné **Pages**.
4. En la sección **Source**, elegí la rama principal (por ejemplo, `main`) y la carpeta `/root` o `/docs`, según donde esté tu `index.html`.
5. Guardé los cambios y GitHub generó automáticamente el enlace del sitio.

### ✅ Recomendaciones

- Asegúrate de que tu archivo `index.html` esté en la raíz del repositorio o en la carpeta seleccionada en GitHub Pages.
- Si haces cambios en el código, solo tienes que hacer *push* a la rama y GitHub actualizará el sitio automáticamente.

---

## 🙌 Créditos

Datos e imágenes proporcionados por [The Movie Database (TMDb)](https://www.themoviedb.org/)


## 🤝 Contribuciones

Si deseas aportar al proyecto con ideas, mejoras o correcciones, ¡eres bienvenido/a! Puedes hacer un fork o enviarme tus sugerencias por mensaje.

## 📬 Contacto

Desarrollado por Yasmin Torres 💻.

Para más información o colaboraciones, puedes escribirme a:
📧 yatorres.73@gmail.com





