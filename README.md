# Sistema de Registro - Seminario de Inteligencia Artificial

Sistema completo de registro de estudiantes para un seminario de IA, desarrollado con React, FastAPI y MySQL.

## Características

### Campos del Formulario
- **Nombre y Apellido** (requerido)
- **Profesión** (requerido)
- **Correo Electrónico** (requerido, validado)
- **Teléfono** (requerido)
- **Institución/Empresa** (opcional)
- **Nivel de Experiencia en IA** (requerido): Principiante, Intermedio, Avanzado, Experto
- **Motivación** (opcional): Campo de texto para describir el interés en el seminario

### Funcionalidades CRUD
- ✅ **Crear**: Registro de nuevos estudiantes
- ✅ **Leer**: Visualización de lista de estudiantes registrados
- ✅ **Actualizar**: Edición de información de estudiantes existentes
- ✅ **Eliminar**: Eliminación de registros con confirmación

### Características Adicionales
- Validación de formularios en tiempo real
- Interfaz responsiva con Material-UI
- Manejo de errores y notificaciones
- Vista detallada de cada estudiante
- Confirmación antes de eliminar registros

## Stack Tecnológico

### Backend
- **FastAPI**: Framework web moderno y rápido  https://fastapi.tiangolo.com
- **SQLAlchemy**: ORM para manejo de base de datos https://www.sqlalchemy.org/
- **PyMySQL**: Conector para MySQL
- **Pydantic**: Validación de datos y serialización

### Frontend
- **React**: Biblioteca para interfaces de usuario https://react.dev/
- **Material-UI**: Componentes de interfaz siguiendo Material Design
- **Axios**: Cliente HTTP para comunicación con la API

### Base de Datos
- **MySQL**: Sistema de gestión de base de datos relacional

## Instalación y Configuración

### Prerrequisitos
- Python 3.8+
- Node.js 16+
- MySQL 8.0+

### Configuración del Backend

1. **Instalar dependencias de Python:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Configurar base de datos MySQL:**
   - Crear base de datos: `ai_seminar_db`
   - Actualizar credenciales en `.env`

3. **Configurar variables de entorno:**
   ```bash
   # Editar .env
   DATABASE_URL=mysql+pymysql://usuario:contraseña@localhost:3306/ai_seminar_db
   SECRET_KEY=tu-clave-secreta-aqui
   ```

4. **Ejecutar el servidor FastAPI:**
   ```bash
   python main.py
   ```
   El servidor estará disponible en: http://localhost:8000

### Configuración del Frontend

1. **Navegar al directorio frontend:**
   ```bash
   cd frontend
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar la aplicación React:**
   ```bash
   npm start
   ```
   La aplicación estará disponible en: http://localhost:3000

## Estructura del Proyecto

```
demo-ferchin/
├── main.py                 # Aplicación principal FastAPI
├── database.py            # Configuración de base de datos y modelos SQLAlchemy
├── models.py              # Modelos Pydantic para validación
├── requirements.txt       # Dependencias Python
├── .env                   # Variables de entorno
├── README.md             # Este archivo
└── frontend/
    ├── package.json      # Dependencias Node.js
    ├── public/
    │   └── index.html    # HTML principal
    └── src/
        ├── index.js      # Punto de entrada React
        ├── App.js        # Componente principal
        ├── components/
        │   ├── StudentForm.js    # Formulario de registro/edición
        │   └── StudentList.js    # Lista de estudiantes
        └── services/
            └── api.js    # Configuración de API con Axios
```

## API Endpoints

- `GET /` - Información de la API
- `POST /students/` - Crear nuevo estudiante
- `GET /students/` - Obtener lista de estudiantes
- `GET /students/{id}` - Obtener estudiante específico
- `PUT /students/{id}` - Actualizar estudiante
- `DELETE /students/{id}` - Eliminar estudiante

## Uso de la Aplicación

1. **Registro de Estudiantes:**
   - Acceder a la pestaña "Registro"
   - Completar el formulario con la información requerida
   - Hacer clic en "Registrarse"

2. **Gestión de Estudiantes:**
   - Acceder a la pestaña "Lista de Estudiantes"
   - Ver todos los estudiantes registrados
   - Usar los botones de acción para:
     - 👁️ Ver detalles completos
     - ✏️ Editar información
     - 🗑️ Eliminar registro (con confirmación)

## Validaciones Implementadas

- Campos requeridos no pueden estar vacíos
- Email debe tener formato válido
- Email único en la base de datos
- Nivel de experiencia debe ser una opción válida
- Validación en tiempo real mientras se escribe

## Características de Seguridad

- Validación de datos en backend y frontend
- Sanitización de entradas
- Manejo seguro de errores
- CORS configurado apropiadamente
