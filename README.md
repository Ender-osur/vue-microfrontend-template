# Module Federation con Vue 3 + TypeScript

Este proyecto demuestra el uso de **Webpack Module Federation** con Vue 3 y TypeScript, permitiendo compartir componentes entre aplicaciones de manera dinámica con tipado estático.

## Estructura del Proyecto

```
module-federation/
├── host/          # Aplicación principal (consumidor)
│   ├── src/
│   │   ├── App.vue
│   │   ├── bootstrap.js
│   │   ├── main.js
│   │   └── utils/
│   │       └── watchRemoteUpdates.js
│   ├── webpack.config.js
│   └── package.json
│
└── remote/        # Aplicación remota (proveedor)
    ├── src/
    │   ├── RemoteComponent.vue
    │   ├── bootstrap.js
    │   └── main.js
    ├── webpack.config.js
    └── package.json
```

## Inicio Rápido

### Instalación

```bash
# Instalar dependencias del remote
cd remote
npm install

# Instalar dependencias del host
cd ../host
npm install
```

### Desarrollo

**Paso 1:** Iniciar la aplicación remota (debe ejecutarse primero)
```bash
cd remote
npm start
# Se abrirá en http://localhost:3001
```

**Paso 2:** Iniciar la aplicación host
```bash
cd host
npm start
# Se abrirá en http://localhost:8080
```

## Características

### TypeScript
- **Tipado estático** en todo el proyecto
- **IntelliSense mejorado** en VS Code
- **Type safety** para prevenir errores
- **Interfaces y tipos** bien definidos

### Live Reload Automático
- **Remote**: Los cambios en archivos `.vue` y `.ts` recargan automáticamente
- **Host**: Detecta cambios en el remote cada 3 segundos y se recarga automáticamente
- **Sin necesidad de F5 manual**

### Configuración Optimizada
- **Module Federation** configurado para compartir Vue 3
- **Soporte para CSS** con style-loader y css-loader
- **Source Maps** para debugging
- **Build de producción** con optimizaciones
- **Live Reload** en desarrollo (HMR desactivado en remote por compatibilidad)
- **TypeScript** configurado con tsconfig.json estricto

## Scripts Disponibles

En ambos proyectos (`host` y `remote`):

```bash
npm start        # Inicia el servidor de desarrollo
npm run serve    # Alias de start
npm run build    # Build de producción
npm run build:dev # Build de desarrollo
```

## Configuración Técnica

### Remote (Puerto 3001)
- **Expone**: `RemoteComponent.vue`
- **Nombre del contenedor**: `remoteApp`
- **Punto de entrada**: `remoteEntry.js`
- **Live Reload**: Activado (HMR desactivado)

### Host (Puerto 8080)
- **Consume**: `remoteApp/RemoteComponent`
- **HMR**: Activado
- **Vigilancia**: Polling cada 3 segundos para detectar cambios en el remote

## Mejoras Implementadas

1. **TypeScript** configurado en ambos proyectos
   - tsconfig.json con configuración estricta
   - ts-loader para procesamiento de TypeScript
   - Tipos para archivos .vue
   - Interfaces y tipos bien definidos
2. **Babel configurado** con soporte para TypeScript
3. **HTML mejorado** con viewport y meta tags
4. **Soporte para CSS** agregado
5. **Scripts de build** para producción
6. **Webpack optimizado** con:
   - Source maps configurados
   - Code splitting en producción
   - Alias `@` para imports limpios
   - Output optimizado con contenthash
   - Limpieza automática de carpeta `dist`
   - Stats mejorados en consola
   - Soporte completo para .ts y .tsx

## Cómo Funciona el Auto-Reload

### En el Remote:
1. Webpack detecta cambios en archivos
2. Realiza un rebuild
3. El plugin `UpdateTimestampPlugin` actualiza un timestamp
4. El endpoint `/remote-timestamp` devuelve el nuevo timestamp
5. La página se recarga automáticamente

### En el Host:
1. El script `watchRemoteUpdates.js` hace polling cada 3 segundos
2. Consulta el endpoint `/remote-timestamp` del remote
3. Si detecta un cambio en el timestamp
4. Recarga automáticamente el host
5. El host carga la nueva versión del componente remoto

## Notas Importantes

- **El remote debe iniciarse antes que el host** para evitar errores de carga
- **HMR está desactivado en el remote** debido a incompatibilidades conocidas con Module Federation
- **Live Reload funciona perfectamente** como alternativa
- **En producción** no se usa el sistema de watchRemoteUpdates

## URLs

- **Host**: http://localhost:8080
- **Remote**: http://localhost:3001
- **Remote Entry**: http://localhost:3001/remoteEntry.js
- **Remote Timestamp API**: http://localhost:3001/remote-timestamp

## Estructura de TypeScript

### Archivos de Configuración
- `tsconfig.json` - Configuración de TypeScript
- `src/shims-vue.d.ts` - Tipos para archivos .vue

### Extensiones de Archivos
- `.ts` - Archivos TypeScript
- `.vue` - Componentes Vue con `<script lang="ts">`
- `.d.ts` - Archivos de declaración de tipos

### Convenciones de Código
- Uso de `defineComponent` de Vue para componentes tipados
- Uso de `ref<T>` para referencias reactivas tipadas
- Interfaces para estructuras de datos complejas

## Recursos

- [Webpack Module Federation](https://webpack.js.org/concepts/module-federation/)
- [Vue 3 Documentation](https://vuejs.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Vue 3 + TypeScript Guide](https://vuejs.org/guide/typescript/overview.html)
- [Webpack Dev Server](https://webpack.js.org/configuration/dev-server/)

---

**Versión**: 2.0.0  
**Stack**: Vue 3 + TypeScript + Webpack 5 + Module Federation  
**Última actualización**: Octubre 2025

