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

- Java 17.
- Node.js y npm.
- Docker.
- Git.

## Configuración de la base de datos

La aplicación utiliza MySQL 8.

Para crear y arrancar un contenedor MySQL por primera vez:

```bash
docker run -d \
  --name mysql-gestor \
  -e MYSQL_ROOT_PASSWORD=tu_contraseña \
  -p 3306:3306 \
  mysql:8
```

La base de datos `gestor_tareas` se crea automáticamente al arrancar el backend.

La configuración se encuentra en:

`src/main/resources/application.properties`

La contraseña se puede proporcionar mediante la variable de entorno `DB_PASSWORD`, sin guardarla en el repositorio.

## Ejecución del backend

Desde la carpeta raíz del proyecto:

1. Configurar la contraseña de MySQL:

```bash
read -s DB_PASSWORD
export DB_PASSWORD
```

Introducir la contraseña configurada en MySQL y pulsar Enter.

2. Arrancar Spring Boot:

```bash
./mvnw spring-boot:run
```

El backend estará disponible en:

`http://localhost:8080`

## Ejecución del frontend

Abrir otra terminal y acceder a la carpeta `frontend`:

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

## Acceso a la aplicación

Credenciales de prueba:

| Campo | Valor |
|---|---|
| Usuario | `admin` |
| Contraseña | `admin123` |

La autenticación está simulada para esta práctica mediante un usuario y una contraseña fijos y un token estático. No se trata de una implementación JWT de producción.

## Estructura del proyecto

```text
gestor-tareas/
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

## Autor

Proyecto realizado como práctica final del curso.