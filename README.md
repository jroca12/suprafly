# SupraFly Agro — Proyecto Android (listo para Android Studio)

Este es el proyecto completo para generar el .apk de **SupraFly Agro**. La app (calculadoras de pulverización y siembra al voleo, gestión de drones/productos/lotes, historial, todo offline-first) ya está construida y empaquetada acá adentro con [Capacitor](https://capacitorjs.com/), que envuelve la web app en un proyecto Android nativo real.

No hace falta que toques código para generar el APK — solo necesitás Android Studio instalado. Los pasos:

## 1. Instalar Android Studio (si no lo tenés)

Descargalo de https://developer.android.com/studio — la instalación trae el SDK de Android incluido, no necesitás instalar nada por separado.

## 2. Descomprimir este proyecto

Descomprimí el .zip en cualquier carpeta de tu PC, por ejemplo `C:\SupraFlyAgro\` o `~/SupraFlyAgro/`.

## 3. Abrir el proyecto en Android Studio

- Abrí Android Studio.
- **File > Open** (o "Open" desde la pantalla de bienvenida).
- Seleccioná la carpeta **`android`** que está dentro de este proyecto (no la carpeta raíz, sino `SupraFlyAgro/android`).
- Esperá a que Android Studio indexe el proyecto y descargue las dependencias de Gradle la primera vez (puede tardar unos minutos, necesita internet solo para este paso).

## 4. Generar el APK

Una vez que el proyecto cargó sin errores (la barra inferior dice "Gradle sync finished" o similar):

- Arriba en el menú: **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
- Esperá a que termine de compilar (la primera vez tarda más, unos minutos).
- Te va a aparecer una notificación abajo a la derecha: **"APK(s) generated successfully"** con un link **"locate"** — hacé clic ahí, o buscá el archivo manualmente en:
  ```
  android/app/build/outputs/apk/debug/app-debug.apk
  ```

## 5. Instalar el APK en tu teléfono

Tenés dos formas:

**Opción A — Cable USB (más simple):**
- Conectá tu Android a la PC por USB.
- En tu teléfono, activá "Depuración USB" (Configuración > Opciones de desarrollador — si no ves ese menú, tocá 7 veces seguidas sobre "Número de compilación" en Configuración > Acerca del teléfono para activarlo).
- En Android Studio, con el proyecto abierto, hacé clic en el botón ▶️ (Run) arriba. Te va a dejar elegir tu teléfono como destino e instalar+abrir la app directamente.

**Opción B — Transferir el archivo .apk:**
- Copiá el archivo `app-debug.apk` a tu teléfono (por cable, WhatsApp Web, Google Drive, lo que te resulte más cómodo).
- En el teléfono, abrí el archivo desde el explorador de archivos o las notificaciones de descarga.
- Si Android te avisa que necesita permiso para "instalar apps desconocidas", aceptalo (es normal para APKs que no vienen de Play Store).
- Tocá instalar.

## Notas importantes

- **Esta es una build "debug"**, ideal para probar en tu propio teléfono ahora mismo. Si en algún momento querés subir la app a Google Play Store, hay que generar una build "release" firmada — avisame y te armo esa parte también (requiere crear una keystore de firma).
- **La app funciona 100% offline.** Todos los datos (drones, productos, lotes, historial de aplicaciones) se guardan en el almacenamiento local del teléfono. No hay conexión a ningún servidor todavía — eso lo dejamos para una segunda etapa (conectar Supabase), tal como definimos.
- **El dron "DJI Agras T50" viene precargado** la primera vez que abrís la app, con los valores de referencia del brief original (tanque 40L, tolva 50kg, etc.) — todo editable desde "Más > Mis Drones".
- Si querés modificar algo del diseño o la lógica antes de compilar, los archivos fuente están en `android/app/src/main/assets/public/` (HTML/CSS/JS) o en la carpeta `www/` en la raíz del proyecto (que es la fuente original — si la editás, corré `npx cap sync android` para que se reflejen los cambios en el proyecto Android antes de compilar).

## Estructura del proyecto

```
SupraFlyAgro/
├── www/                    ← Código fuente de la app (HTML/CSS/JS)
├── android/                ← Proyecto Android nativo (esto es lo que abrís en Android Studio)
│   ├── app/
│   │   ├── build.gradle
│   │   └── src/main/
│   │       ├── AndroidManifest.xml
│   │       ├── assets/public/   ← Copia de www/ que usa la app
│   │       └── res/mipmap-*/    ← Íconos de la app en distintas resoluciones
│   └── gradlew              ← Wrapper de Gradle (no necesitás instalar Gradle aparte)
├── capacitor.config.ts      ← Configuración de Capacitor (nombre, ID de paquete, colores)
└── package.json
```
