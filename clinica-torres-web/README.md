# Clínica Torres - Aplicación Web ReactJS

Sistema de gestión de historias clínicas desarrollado con ReactJS, TypeScript y Vite.

## 🚀 Características

- **Autenticación JWT**: Sistema de login seguro con tokens
- **Control de Acceso por Roles**: ADMIN, DOCTOR, PATIENT
- **Rutas Protegidas**: Acceso restringido según permisos
- **Gestión de Historias Clínicas**: CRUD completo
- **Procedimientos Médicos**: Listado y gestión
- **Diseño Responsivo**: Compatible con desktop y móvil
- **Tema Oscuro**: Interfaz moderna basada en GitHub Dark

## 📋 Requisitos Previos

- Node.js 16 o superior
- npm 7 o superior
- Backend API Django REST (debe estar corriendo en `http://localhost:8000`)

## 🛠️ Instalación

1. Clonar el repositorio o navegar al directorio del proyecto:
```bash
cd c:\Users\USUARIO\MP_Prgramacion\clinica-torres-web
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar la URL del API (opcional):
Editar el archivo `src/config/api.ts` si el backend está en una URL diferente.

## 🏃‍♂️ Ejecución

### Modo Desarrollo
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:3000`

### Build de Producción
```bash
npm run build
```
Los archivos compilados estarán en la carpeta `dist/`

### Preview de Producción
```bash
npm run preview
```

## 👥 Usuarios de Prueba

El sistema incluye usuarios de prueba para cada rol:

### Administrador
- **Email**: `admin@clinica.com`
- **Contraseña**: `admin123`
- **Permisos**: Acceso total al sistema

### Doctor
- **Email**: `doctor@clinica.com`
- **Contraseña**: `doctor123`
- **Permisos**: Ver/crear/editar sus propias historias clínicas

### Paciente
- **Email**: `paciente@clinica.com`
- **Contraseña**: `paciente123`
- **Permisos**: Ver solo su propia historia clínica

## 📁 Estructura del Proyecto

```
clinica-torres-web/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   └── layout/         # Componentes de layout (header, nav, footer)
│   ├── contexts/           # React Context (AuthContext)
│   ├── pages/              # Páginas de la aplicación
│   │   ├── PublicHomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── MedicalRecordsPage.tsx
│   │   ├── NewMedicalRecordPage.tsx
│   │   ├── ProceduresPage.tsx
│   │   └── ProfilePage.tsx
│   ├── routes/             # Configuración de rutas
│   ├── services/           # Servicios para llamadas al API
│   ├── types/              # Definiciones TypeScript
│   ├── config/             # Configuraciones
│   ├── data/               # Datos mock
│   ├── App.tsx             # Componente principal
│   ├── main.tsx            # Punto de entrada
│   └── index.css           # Estilos globales
├── public/                 # Archivos públicos estáticos
├── index.html              # HTML principal
├── package.json            # Dependencias y scripts
├── tsconfig.json           # Configuración TypeScript
└── vite.config.ts          # Configuración Vite
```

## 🔐 Sistema de Autenticación

La aplicación utiliza JWT (JSON Web Tokens) para autenticación:

1. **Login**: El usuario ingresa credenciales → API devuelve token
2. **Almacenamiento**: Token se guarda en `localStorage`
3. **Autorización**: Cada petición incluye el token en headers
4. **Verificación**: Rutas protegidas verifican autenticación

### AuthContext

El contexto de autenticación (`src/contexts/AuthContext.tsx`) proporciona:

- `user`: Usuario actual
- `isAuthenticated`: Estado de autenticación
- `isLoading`: Estado de carga
- `login()`: Función para iniciar sesión
- `register()`: Función para registrarse
- `logout()`: Función para cerrar sesión
- `isAdmin()`, `isDoctor()`, `isPatient()`: Verificadores de rol

## 🛣️ Rutas de la Aplicación

### Rutas Públicas (No autenticadas)
- `/` - Página de inicio pública
- `/login` - Inicio de sesión
- `/register` - Registro de usuario

### Rutas Privadas (Requieren autenticación)
- `/dashboard` - Panel principal (varía según rol)
- `/medical-records` - Historias clínicas
- `/medical-records/new` - Nueva historia (ADMIN/DOCTOR)
- `/procedures` - Procedimientos médicos
- `/profile` - Perfil de usuario

## 🎨 Tecnologías Utilizadas

- **React 18**: Framework UI
- **TypeScript 5**: Tipado estático
- **Vite 5**: Build tool moderno
- **React Router 6**: Enrutamiento
- **Axios**: Cliente HTTP
- **CSS Modules**: Estilos modulares
- **CSS Custom Properties**: Variables CSS para theming

## 📝 Funcionalidades por Rol

### Administrador
✅ Ver todas las historias clínicas  
✅ Crear historias clínicas  
✅ Editar historias clínicas  
✅ Eliminar historias clínicas  
✅ Gestionar usuarios  
✅ Ver todos los procedimientos  

### Doctor
✅ Ver sus propias historias clínicas  
✅ Crear historias clínicas  
✅ Editar sus historias  
✅ Ver procedimientos  
❌ Eliminar historias  
❌ Gestionar usuarios  

### Paciente
✅ Ver su historia clínica  
✅ Ver sus citas  
❌ Crear/editar historias  
❌ Acceso administrativo  

## 🔄 Integración con Backend

La aplicación está configurada para consumir un API REST Django. Configuración en `src/config/api.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: 'http://localhost:8000/api',
  USE_MOCK_DATA: false, // Cambiar a true para usar datos mock
};
```

### Endpoints principales:
- `POST /auth/login/` - Autenticación
- `POST /auth/register/` - Registro
- `GET /medical-records/` - Listar historias
- `POST /medical-records/` - Crear historia
- `GET /procedures/` - Listar procedimientos

## 🧪 Testing

Para probar la aplicación sin backend:

1. Editar `src/config/api.ts`:
```typescript
USE_MOCK_DATA: true
```

2. La aplicación usará datos mock de `src/data/`

## 🐛 Troubleshooting

### El servidor no inicia
```bash
# Verificar que las dependencias estén instaladas
npm install

# Limpiar caché
rm -rf node_modules package-lock.json
npm install
```

### Errores de TypeScript
```bash
# Limpiar y reconstruir
npm run build
```

### Problemas con el backend
- Verificar que el backend Django esté corriendo
- Verificar la URL en `src/config/api.ts`
- Revisar CORS en el backend

## 📦 Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Build de producción
- `npm run preview` - Preview del build
- `npm run lint` - Ejecutar ESLint (si está configurado)

## 🌐 Navegadores Soportados

- Chrome/Edge (últimas 2 versiones)
- Firefox (últimas 2 versiones)
- Safari (últimas 2 versiones)

## 📄 Licencia

Este proyecto es parte de un trabajo académico para el curso de Programación Móvil.

## 👨‍💻 Autor

Desarrollado como parte del proyecto final del curso.

---

**Nota**: Este es un proyecto educativo. Para uso en producción, implementar medidas de seguridad adicionales.
