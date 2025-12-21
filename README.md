# PacMan Intelligence Lab

## Descripción

PacMan Intelligence Lab es una plataforma educativa interactiva desarrollada para la Universidad Nacional de Ingeniería (UNI) en el curso de Ingeniería de Software que combina el clásico juego de Pac-Man con conceptos avanzados de Inteligencia Artificial. El proyecto permite a estudiantes y profesionales explorar algoritmos de búsqueda, máquinas de estados finitos (FSM) y técnicas de pathfinding en un entorno visual e interactivo.

## Características Principales

### Sistema de Juego

- **Mecánicas Clásicas de Pac-Man**: Implementación fiel del juego original con pellets, power pellets, fantasmas y sistema de puntuación progresiva.
- **Múltiples Niveles**: Sistema de niveles con dificultad creciente y laberintos personalizados.
- **Sistema de Vidas**: Tres vidas iniciales con reinicio de posición tras colisión.
- **Puntuación Progresiva**: Sistema de combo al comer fantasmas asustados (200, 400, 800, 1600 puntos).

### Inteligencia Artificial

#### Algoritmos de Pathfinding

El proyecto implementa tres algoritmos de búsqueda de caminos:

- **A* (A-Star)**: Algoritmo heurístico que combina costo real y estimado para encontrar el camino óptimo de manera eficiente.
- **Dijkstra**: Algoritmo de búsqueda exhaustiva que garantiza el camino más corto explorando todos los nodos por costo.
- **BFS (Breadth-First Search)**: Búsqueda en anchura que explora nivel por nivel hasta encontrar el objetivo.

#### Máquinas de Estados Finitos (FSM)

Los fantasmas implementan un sistema FSM completo con cuatro estados:

- **SCATTER**: Estado inicial donde los fantasmas se dirigen a sus esquinas asignadas (5 segundos).
- **CHASE**: Estado de persecución donde cada fantasma implementa su estrategia única de caza.
- **FRIGHTENED**: Estado vulnerable activado al comer un power pellet (15 segundos).
- **DEAD**: Estado tras ser comido, donde el fantasma regresa a su posición inicial.

### Visualización y Análisis

#### Panel de Métricas de Pathfinding

- Tiempo promedio de ejecución en milisegundos
- Número de nodos explorados
- Historial visual de las últimas 5 ejecuciones
- Selector interactivo de algoritmos en tiempo real

#### Panel de Visualización FSM

- Estado actual de cada fantasma con código de colores
- Posición objetivo de cada fantasma
- Leyenda de estados con identificación visual

#### Línea de Tiempo de Transiciones

- Visualización temporal de cambios de estado
- Sincronización con el timer del juego
- Duración máxima de 3 minutos
- Código de colores por estado

### Modo Paso a Paso (Step-by-Step)

Sistema de replay completo que permite:

- Grabación automática de hasta 1000 frames
- Reproducción frame por frame del juego
- Controles de navegación (play/pause, siguiente/anterior, inicio/fin)
- Velocidades de reproducción ajustables (0.5x, 1x, 2x, 4x)
- Visualización de posiciones históricas de Pac-Man y fantasmas
- Búsqueda directa por número de frame

### Panel de Configuración

- Selección de algoritmo de pathfinding global
- Configuración individual por fantasma
- Ajuste de velocidad relativa de fantasmas
- Opciones de visualización de caminos
- Configuración de IA global (tiempos de chase, scatter y frightened)

## Arquitectura Técnica

### Stack Tecnológico

- **Framework**: Next.js 15.1.3 (React 19)
- **Lenguaje**: TypeScript 5
- **Estilos**: Tailwind CSS 3.4.1
- **UI Components**: shadcn/ui con Radix UI
- **Renderizado**: Canvas API para gráficos del juego

### Estructura del Proyecto

```
pacman-intelligence-lab/
├── app/
│   ├── layout.tsx          # Layout principal con metadata
│   ├── page.tsx            # Componente principal del juego
│   └── globals.css         # Estilos globales
├── components/
│   ├── game/
│   │   ├── game-canvas.tsx           # Renderizado del canvas
│   │   ├── game-controls.tsx         # Controles del juego
│   │   ├── config-panel.tsx          # Panel de configuración
│   │   ├── fsm-panel.tsx             # Visualización FSM
│   │   ├── transition-timeline.tsx   # Timeline de transiciones
│   │   ├── pathfinding-metrics.tsx   # Métricas de algoritmos
│   │   ├── step-by-step-controls.tsx # Controles de replay
│   │   ├── algorithm-panel.tsx       # Panel de algoritmos
│   │   ├── educational-panel.tsx     # Panel educativo
│   │   └── level-select-screen.tsx   # Selector de niveles
│   └── ui/                 # Componentes UI reutilizables
├── lib/
│   └── game/
│       ├── game-engine.ts  # Motor principal del juego
│       ├── ghost-fsm.ts    # Lógica FSM de fantasmas
│       ├── pathfinding.ts  # Algoritmos de búsqueda
│       ├── maze-data.ts    # Datos y generación de laberintos
│       └── types.ts        # Definiciones de tipos TypeScript
├── public/
│   └── favicon.svg         # Icono del sitio
└── styles/
    └── globals.css         # Estilos adicionales
```

### Componentes Clave

#### Game Engine (`lib/game/game-engine.ts`)

Motor principal que maneja:
- Inicialización del estado del juego
- Loop de actualización frame por frame
- Detección de colisiones (Pac-Man con pellets, power pellets y fantasmas)
- Sistema de puntuación y vidas
- Grabación de historial para replay
- Condiciones de victoria y derrota

#### Ghost FSM (`lib/game/ghost-fsm.ts`)

Sistema de máquinas de estados que implementa:
- Transiciones de estado basadas en tiempo y eventos
- Estrategias de targeting únicas por fantasma:
  - **Blinky**: Persecución directa
  - **Pinky**: Emboscada adelante de Pac-Man
  - **Inky**: Estrategia combinada con Blinky
  - **Clyde**: Alternancia entre persecución y huida
- Movimiento con velocidades ajustables
- Cálculo de rutas usando algoritmos de pathfinding

#### Pathfinding (`lib/game/pathfinding.ts`)

Implementación de algoritmos con:
- Función heurística Manhattan para A*
- Reconstrucción de caminos óptimos
- Métricas de rendimiento (tiempo, nodos, longitud)
- Comparación entre algoritmos

## Instalación y Uso

### Requisitos Previos

- Node.js 18.x o superior
- npm, yarn o pnpm

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/usuario/pacman-intelligence-lab.git

# Navegar al directorio
cd pacman-intelligence-lab

# Instalar dependencias
npm install
# o
yarn install
# o
pnpm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev
# o
yarn dev
# o
pnpm dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

### Producción

```bash
# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

## Guía de Uso

### Controles del Juego

- **Flechas direccionales**: Mover a Pac-Man
- **Espacio**: Pausar/Reanudar
- **R**: Reiniciar nivel

### Modo Paso a Paso

1. Jugar normalmente para generar historial
2. Activar "Modo Paso a Paso" desde los controles
3. Usar los botones de navegación para explorar frames
4. Ajustar velocidad de reproducción según necesidad

### Cambio de Algoritmo

1. Acceder al selector en "Métricas de Pathfinding"
2. Seleccionar algoritmo deseado (A*, Dijkstra, BFS)
3. Observar cambios en métricas y comportamiento de fantasmas

### Configuración Avanzada

1. Abrir panel de configuración
2. Ajustar parámetros globales de IA
3. Configurar fantasmas individualmente
4. Activar/desactivar visualización de caminos

## Conceptos Educativos

### Algoritmos de Búsqueda

El proyecto demuestra visualmente las diferencias entre algoritmos:

- **Eficiencia**: A* explora menos nodos que Dijkstra y BFS
- **Optimalidad**: Los tres garantizan camino óptimo
- **Complejidad**: Trade-off entre tiempo y espacio

### Máquinas de Estados Finitos

Ilustra conceptos de:

- Estados discretos y transiciones
- Eventos y condiciones de transición
- Temporizadores y comportamiento temporal
- Jerarquía de prioridades en transiciones

### Inteligencia Artificial en Juegos

Demuestra técnicas de:

- Pathfinding en tiempo real
- Comportamiento emergente de agentes
- Estrategias de targeting
- Optimización de rendimiento

## Optimizaciones Implementadas

- Renderizado eficiente con Canvas API
- Limitación de historial a 1000 frames
- Almacenamiento de últimas 20 métricas
- Cálculo de rutas solo cuando es necesario
- Sincronización de timers con movimiento del jugador

## Problemas Conocidos y Soluciones

### Sincronización de Timers

**Problema**: Los timers FSM iniciaban antes del primer movimiento de Pac-Man.

**Solución**: Implementación de flag `hasMovedOnce` que sincroniza todos los timers con el primer movimiento del jugador.

### Replay de Fantasmas

**Problema**: Los fantasmas no se mostraban en el modo replay.

**Solución**: Mapeo de estructura `ghostStates` de `GameFrame` a interfaz `GhostData` compatible con el renderizador.

### Contador de Pellets

**Problema**: El contador se reseteaba entre frames debido a closures en React.

**Solución**: Cambio de `setGameState` con callback a uso directo del estado actual.

## Contribuciones

Este proyecto fue desarrollado como herramienta educativa para la Universidad Nacional de Ingeniería. Las contribuciones son bienvenidas siguiendo estas pautas:

1. Fork del repositorio
2. Crear rama feature (`git checkout -b feature/NuevaCaracteristica`)
3. Commit de cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/NuevaCaracteristica`)
5. Crear Pull Request

## Licencia

Copyright (c) 2025 Sebastián Huaypar Acurio, Isaac Martel,Cesar Correa, Dylan Quintanilla , Jefferson Rondan

Este proyecto fue desarrollado por el Grupo 2 de la Universidad Nacional de Ingeniería asignado para el curso de Ingeniería de Software en la Universidad Nacional de Ingeniería como plataforma educativa de Inteligencia Artificial.

Todos los derechos reservados.
