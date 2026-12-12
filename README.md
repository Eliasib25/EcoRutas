# EcoRutas

Aplicación móvil para mostrar las rutas y notificar la proximidad del servicio de recolección de basuras en el municipio de Sincelejo. Desarrollada con **React Native + Expo** y **TypeScript**.

---

## Requisitos

- Node.js >= 18
- Dispositivo físico o emulador (Android/iOS)
- Backend API, se encuentra en este enlace:

```bash
https://github.com/Eliasib25/apis-ecorutas.git
```

- Proyecto en Firebase con Realtime Database habilitado

---

## Configuración

1. Clona el repositorio y crea un archivo .env en la raiz del proyecto

2. Configura las variables en `.env` (copia el contenido del archivo .env.example):

| Variable                      | Descripción                                            |
| ----------------------------- | ------------------------------------------------------ |
| `EXPO_PUBLIC_API_URL`         | URL base de la API backend                             |
| `EXPO_PUBLIC_API_URL_IOS`     | URL para iOS (usa `localhost` si pruebas en simulador) |
| `EXPO_PUBLIC_API_URL_ANDROID` | URL para Android (usa `10.0.2.2` para emulador)        |
| `EXPO_PUBLIC_STAGE`           | Entorno (`dev`, `prod`, etc.)                          |
| `EXPO_PUBLIC_FIREBASE_*`      | Credenciales de Firebase Web SDK                       |

**Las credenciales para firebase las enceuntras en el siguiente enlace:**

```bash
https://console.firebase.google.com/project/routes-9acfa/overview?hl=es-419
```

Estando allí, entra en cofiguración y luego en general. Dirigete a la sección inferior llamada Tus apps y da clic sobre **EcoRutas** en la sección **Apps web**, allí encontrarás el objeto de configuración **firebaseConfig**, en donde están las credenciales

3. Agrega tu **API Key de Google Maps** en `app.json` (iOS y Android). **Omitir por ahora**

4. Instala las dependencias:

```bash
npm install
```

5. Inicia la aplicación:

```bash
npm start
```

ó

```bash
npx expo start
```

---

## Scripts disponibles

| Comando             | Descripción                           |
| ------------------- | ------------------------------------- |
| `npm start`         | Inicia el servidor de desarrollo Expo |
| `npm run android`   | Compila y ejecuta en Android          |
| `npm run ios`       | Compila y ejecuta en iOS              |
| `npm run web`       | Inicia versión web                    |
| `npx expo prebuild` | Crea un prebuild del aplicativo       |

---

## Estructura del proyecto

```
EcoRutas/
├── app/                  # Vistas / pantallas (enrutamiento basado en archivos de expo-router)
│   ├── auth/             #   Pantallas de autenticación (Login, Register)
│   └── (drawer)/         #   Pantallas protegidas con navegación tipo drawer (Mapa, Horarios, etc.)
├── presentation/         # Componentes de UI y stores de estado (Zustand)
│   ├── store/            #   Stores globales (auth, permisos)
│   └── ui/               #   Componentes reutilizables (botones, inputs, dropdowns, etc.)
├── core/                 # Lógica de negocio
│   ├── actions/          #   Acciones (permisos de ubicación, etc.)
│   ├── api/              #   Configuración de Axios e interceptores
│   ├── auth/             #   Lógica de autenticación (login, registro, token)
│   ├── config/           #   Configuración de Firebase
│   ├── map/              #   Lógica de mapas y rutas en tiempo real (Firebase RTDB)
│   ├── profile/          #   Gestión de perfil de usuario
│   ├── query/            #   Configuración de TanStack Query
│   ├── report/           #   Reporte de problemas
│   ├── schedule/         #   Gestión de horarios de recolección
│   └── zones/            #   Zonas de recolección
├── constants/            # Constantes (colores, fuentes, tema)
├── helpers/              # Utilidades y adaptadores (SecureStorage)
├── infrastructure/       # Interfaces de infraestructura (permisos)
├── assets/               # Recursos estáticos (imágenes, iconos)
├── scripts/              # Scripts de utilidad (reset-project)
├── android/              # Código nativo Android (generado por Expo)
├── .env                  # Variables de entorno (no versionado)
└── app.json              # Configuración de Expo
```

---

## Tecnologías principales

| Tecnología        | Uso                                 |
| ----------------- | ----------------------------------- |
| Expo SDK 54       | Framework base                      |
| expo-router       | Enrutamiento basado en archivos     |
| NativeWind v4     | Estilos con Tailwind CSS            |
| TanStack Query    | Estado del servidor y caché         |
| Zustand           | Estado global del cliente           |
| Axios             | Cliente HTTP                        |
| Firebase RTDB     | Seguimiento de rutas en tiempo real |
| react-native-maps | Mapas con Google Maps               |
| Formik + Yup      | Formularios y validación            |
| expo-secure-store | Almacenamiento seguro de tokens     |
