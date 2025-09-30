# 🎮 Impostor: Futbolistas

Un juego multijugador en tiempo real basado en el clásico "Among Us" pero con temática de fútbol. Los jugadores deben descubrir quién es el impostor mientras discuten sobre jugadores de fútbol famosos.

## 🚀 Cómo Jugar

1. **Crear/Unirse a Sala**: Ingresa un código de sala (ej: ABC123) y tu nombre
2. **Esperar Jugadores**: Se necesitan mínimo 5 jugadores para empezar
3. **Recibir Rol**: 
   - **Crew**: Te asignan un jugador de fútbol famoso (Messi, Ronaldo, etc.)
   - **Impostor**: Debes fingir ser un jugador de fútbol
4. **Discutir**: Cada jugador dice una frase sobre su jugador asignado
5. **Votar**: Todos votan por quién creen que es el impostor
6. **Ganar**: 
   - **Crew gana** si expulsan al impostor
   - **Impostor gana** si se escapa

## 🛠️ Instalación Local

```bash
# Clonar el repositorio
git clone <tu-repositorio>
cd impostor-game

# Instalar dependencias
npm install

# Ejecutar el servidor
npm start
```

El juego estará disponible en `http://localhost:3000`

## 🌐 Deployment para Jugar Remotamente

### Opción 1: Railway (Recomendado - Gratis)

1. **Crear cuenta en [Railway](https://railway.app)**
2. **Conectar GitHub**:
   - Sube tu código a GitHub
   - En Railway, haz clic en "New Project"
   - Selecciona "Deploy from GitHub repo"
   - Elige tu repositorio

3. **Configuración automática**:
   - Railway detectará automáticamente que es un proyecto Node.js
   - Usará el comando `npm start` para ejecutar el servidor
   - Asignará un dominio público automáticamente

4. **¡Listo!** Comparte el enlace con tus amigos

### Opción 2: Render (Gratis)

1. **Crear cuenta en [Render](https://render.com)**
2. **Nuevo Web Service**:
   - Conecta tu repositorio de GitHub
   - Selecciona "Web Service"
   - Build Command: `npm install`
   - Start Command: `npm start`

3. **Deploy** y obtén tu URL pública

### Opción 3: Vercel (Para aplicaciones web)

1. **Instalar Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Seguir las instrucciones** en terminal

## 📱 Cómo Compartir con Amigos

1. **Obtén la URL** de tu deployment (ej: `https://tu-juego.railway.app`)
2. **Comparte el enlace** con tus amigos
3. **Todos usan el mismo código de sala** para jugar juntos

## 🎯 Reglas del Juego

- **Mínimo 5 jugadores**, máximo 10
- **1 impostor** (5-6 jugadores) o **2 impostores** (7+ jugadores)
- **Crew**: Deben descubrir al impostor votando
- **Impostor**: Debe evitar ser descubierto y confundir a los demás
- **Ganar**: Crew expulsa impostor(s) o impostor se escapa

## 🛡️ Características Técnicas

- **Tiempo Real**: Usando Socket.IO para comunicación instantánea
- **Multijugador**: Hasta 10 jugadores por sala
- **Responsive**: Funciona en móviles y escritorio
- **Sin Base de Datos**: Todo en memoria (perfecto para partidas cortas)

## 🐛 Solución de Problemas

- **"Sala llena"**: Máximo 10 jugadores por sala
- **"Mínimo 5 jugadores"**: Necesitas al menos 5 personas para empezar
- **Conexión perdida**: El jugador se elimina automáticamente de la sala

## 📞 Soporte

Si tienes problemas con el deployment o el juego, revisa:
1. Que todas las dependencias estén instaladas (`npm install`)
2. Que el puerto esté configurado correctamente
3. Que el servicio de hosting esté funcionando

¡Disfruta jugando con tus amigos! ⚽🎮

