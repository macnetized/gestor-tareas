# Gestor de Tareas Web

Aplicación web para gestionar tareas personales. Proyecto final del curso.

## Tecnologías utilizadas

- **Backend:** Java 17, Spring Boot 4.1.2, Spring Data JPA, Hibernate y Maven.
- **Base de datos:** MySQL 8.
- **Frontend:** Angular 22, TypeScript y Bootstrap 5.
- **Iconos:** Bootstrap Icons.
- **Control de versiones:** Git y GitHub.

## Funcionalidades

- Crear nuevas tareas.
- Consultar el listado de tareas.
- Editar tareas existentes.
- Eliminar tareas.
- Validación de campos obligatorios y límites de caracteres.
- Inicio y cierre de sesión.
- Autenticación simulada mediante un token fijo.
- Protección de los endpoints de tareas mediante un interceptor del backend.

## Requisitos previos

Para ejecutar el proyecto se necesita:

- Java JDK 17.
- Node.js y npm.
- Git.
- Docker Desktop o Docker Engine, si se utiliza Docker para MySQL.

No es necesario ejecutar toda la aplicación dentro de Docker. El backend y el frontend se ejecutan directamente en el ordenador, mientras que MySQL puede ejecutarse en un contenedor Docker.

También se puede utilizar una instalación local de MySQL 8, siempre que esté accesible desde el backend.

## 1. Descargar el proyecto

Clonar el repositorio desde GitHub:

```bash
git clone -b feature/auth-jwt https://github.com/macnetized/gestor-tareas.git
```

Acceder a la carpeta del proyecto:

```bash
cd gestor-tareas
```

La rama `feature/auth-jwt` contiene la versión del proyecto con la autenticación y la documentación actualizadas.

## 2. Configurar la base de datos MySQL

La aplicación utiliza MySQL 8 y se conecta a una base de datos llamada `gestor_tareas`.

### Opción A: utilizar Docker (recomendada)

Primero, comprobar que Docker está instalado y en ejecución.

Crear un contenedor MySQL:

```bash
docker run -d \
  --name mysql-gestor \
  -e MYSQL_ROOT_PASSWORD='TU_PASSWORD' \
  -e MYSQL_DATABASE=gestor_tareas \
  -p 3306:3306 \
  -v mysql-gestor-data:/var/lib/mysql \
  mysql:8
```

Sustituir `TU_PASSWORD` por una contraseña propia.

El contenedor crea la base de datos `gestor_tareas` durante su inicialización.

Para volver a arrancar el contenedor en ejecuciones posteriores:

```bash
docker start mysql-gestor
```

No es necesario crear un contenedor nuevo cada vez.

**Importante:** si el contenedor ya existe, hay que utilizar la contraseña que se configuró al crearlo originalmente.

### Opción B: utilizar MySQL instalado localmente

También se puede utilizar una instalación local de MySQL 8.

En ese caso, hay que asegurarse de que el servidor esté en ejecución y disponer de un usuario y contraseña con permisos para crear y utilizar la base de datos `gestor_tareas`.

La base de datos se crea automáticamente si el usuario configurado tiene los permisos necesarios.

## 3. Configurar las credenciales de conexión

El backend utiliza variables de entorno para configurar la conexión con MySQL.

Las variables disponibles son:

| Variable | Descripción | Valor predeterminado |
|---|---|---|
| `DB_URL` | Dirección de conexión a MySQL | `jdbc:mysql://localhost:3306/gestor_tareas` |
| `DB_USER` | Usuario de MySQL | `root` |
| `DB_PASSWORD` | Contraseña de MySQL | `password` |

Cada persona debe configurar sus propias credenciales. No es necesario modificar el código fuente ni utilizar la contraseña de otro desarrollador.

### Linux y macOS

Desde la terminal en la que se vaya a arrancar el backend:

```bash
export DB_USER=root
read -s DB_PASSWORD
export DB_PASSWORD
```

Introducir la contraseña configurada en MySQL y pulsar Enter.

Si se utiliza una dirección de conexión diferente a la predeterminada, también se puede configurar `DB_URL`.

### Windows (PowerShell)

```powershell
$env:DB_USER = "root"
$env:DB_PASSWORD = Read-Host "Introduce la contraseña de MySQL"
```

Si se necesita cambiar la dirección de conexión:

```powershell
$env:DB_URL = "jdbc:mysql://localhost:3306/gestor_tareas"
```

Estas variables se aplican a la sesión actual de la terminal.

## 4. Ejecutar el backend

Desde la carpeta raíz del proyecto, arrancar Spring Boot:

En Linux y macOS:

```bash
./mvnw spring-boot:run
```

En Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

El backend estará disponible en:

`http://localhost:8080`

Spring Boot utilizará las credenciales configuradas mediante las variables de entorno.

## 5. Ejecutar el frontend

Abrir una segunda terminal y acceder a la carpeta `frontend`:

```bash
cd frontend
```

Instalar las dependencias:

```bash
npm install
```

Arrancar Angular:

```bash
npm start
```

El frontend estará disponible en:

`http://localhost:4200`

## 6. Acceder a la aplicación

Abrir el navegador y entrar en:

`http://localhost:4200`

Credenciales de prueba:

| Campo | Valor |
|---|---|
| Usuario | `admin` |
| Contraseña | `admin123` |

La autenticación está simulada para esta práctica mediante un usuario y una contraseña fijos y un token estático. No se trata de una implementación JWT de producción.

## 7. Capturas de pantalla

El proyecto incluye capturas de las principales funcionalidades de la aplicación:

- Inicio de sesión.
- Listado de tareas.
- Creación de tareas.
- Edición de tareas.

Las imágenes se encuentran en `docs/capturas/`.

## Estructura del proyecto

```text
gestor-tareas/
├── docs/
│   └── capturas/
├── frontend/
│   └── src/
│       └── app/
│           ├── login/
│           ├── tarea-form/
│           ├── tarea-list/
│           ├── auth.service.ts
│           └── auth.interceptor.ts
├── src/
│   └── main/
│       ├── java/
│       └── resources/
│           └── application.properties
├── pom.xml
├── mvnw
└── README.md
```

## Estado del proyecto

- [x] Configuración del proyecto Spring Boot.
- [x] Conexión con MySQL.
- [x] Entidad y operaciones CRUD de tareas.
- [x] API REST.
- [x] Formulario de creación y edición.
- [x] Listado y eliminación de tareas.
- [x] Validación de formularios.
- [x] Diseño con Bootstrap.
- [x] Inicio y cierre de sesión.
- [x] Autenticación simulada mediante token.
- [x] Protección de la API de tareas.
- [x] Integración del frontend con el backend.
- [x] Documentación de instalación y despliegue.

## Autor

Proyecto realizado como práctica final del curso.