# Prueba técnica: extracción de datos de facturas con LLM

Este proyecto es una aplicación Full Stack diseñada para automatizar la extracción de datos de facturas (PDF e imágenes) utilizando el LLM de Gemini. Combina un backend en Python con un frontend en react.

## 🚀 Tecnologías utilizadas

* **Backend:** FastAPI (Python)
* **IA:** Google Gemini 3 Flash (Generative AI)
* **Base de Datos:** SQLite con SQLAlchemy (ORM)
* **Frontend:** React (TypeScript) + Vite
* **UI Components:** Material UI (MUI)
* **Comunicación:** Axios

## 🛠️ Requisitos previos

* Python 3.10 o superior
* Node.js (v18+)
* Una API Key de Google AI Studio (Gemini API)

## 📂 Estructura del Proyecto

```plaintext
├── backend/            # API REST y lógica de IA
├── frontend/           # Interfaz de usuario en React
```
## ⚙️ Configuración del Sistema
### 1. Backend (FastAPI)
1. Ingresa a la carpeta del servidor:

    ```
    cd backend
    ```
2. Crea un entorno virtual e instala las dependencias:
    ```
    python -m venv .venv 
    .venv/bin/activate
    pip install -r requirements.txt
    ```
3.  Crea un archivo `.env` en la carpeta `backend` y añade la llave, se puede obtner en https://aistudio.google.com/app/api-keys:
    ```env
    GOOGLE_API_KEY=tu_api_key_aqui
    ```
4.  Inicia el servidor:
    ```bash
    fastapi dev main.py
    ```

### 2. Frontend (React)
1.  Ingresa a la carpeta del cliente:
    ```bash
    cd frontend
    ```
2.  Instala las dependencias:
    ```bash
    npm install
    ```
3.  Inicia la aplicación:
    ```bash
    npm run dev
    ```

## 📖 Funcionalidades

1.  **Carga de Documentos:** Soporta archivos PDF, PNG y JPG.
2.  **Extracción con IA:** Utiliza Gemini 3 Flash para identificar automáticamente la fecha de emisión y el valor total de la factura.
3.  **Persistencia:** Guarda los datos extraídos en una base de datos local para mantener un historial.
4.  **Gestión de Datos:** Permite visualizar el historial de extracciones y eliminar registros existentes.

## 📝 Notas de Implementación
*   Las fechas se almacenan en formato **(YYYY-MM-DD)** para garantizar el ordenamiento correcto en la base de datos.
*   Se implementó el manejo de **CORS** para permitir la comunicación segura entre los diferentes puertos locales de desarrollo.

---