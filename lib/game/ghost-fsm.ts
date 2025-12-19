import type { GhostData, GhostName, Vector2D, Maze, AlgorithmType, GhostConfig, GhostState } from "./types"
import type { AlgorithmMetrics } from "./types"
import { runPathfinding } from "./pathfinding"

// Ghost state durations in REAL SECONDS
const STATE_DURATIONS = {
  SCATTER: 5, // Initial scatter phase: 5 seconds
  FRIGHTENED: 15, // Frightened mode: 15 seconds
}

// Scatter corners for each ghost (classic Pacman positions)
const SCATTER_CORNERS: Record<GhostName, Vector2D> = {
  blinky: { x: 25, y: 0 }, // Top-right
  pinky: { x: 2, y: 0 }, // Top-left
  inky: { x: 27, y: 31 }, // Bottom-right
  clyde: { x: 0, y: 31 }, // Bottom-left
}

// Ghost colors (classic Pacman)
export const GHOST_COLORS: Record<GhostName, string> = {
  blinky: "#FF0000", // Red
  pinky: "#FFB8FF", // Pink
  inky: "#00FFFF", // Cyan
  clyde: "#FFB851", // Orange
}

// Default ghost configurations
const DEFAULT_GHOST_CONFIGS: Record<GhostName, GhostConfig> = {
  blinky: {
    targetingStrategy: "direct",
    aggressiveness: 8,
    relativeSpeed: 0.75,
    algorithm: "astar",
    personality: ["brave"],
  },
  pinky: {
    targetingStrategy: "ambush",
    aggressiveness: 6,
    relativeSpeed: 0.75,
    algorithm: "astar",
    personality: ["cautious"],
  },
  inky: {
    targetingStrategy: "proximity",
    aggressiveness: 5,
    relativeSpeed: 0.75,
    algorithm: "bfs",
    personality: ["unpredictable"],
  },
  clyde: {
    targetingStrategy: "random",
    aggressiveness: 4,
    relativeSpeed: 0.75,
    algorithm: "dijkstra",
    personality: ["evasive"],
  },
}

// FSM Transitions for visualization
export const FSM_TRANSITIONS = [
  { from: "SCATTER", to: "CHASE", trigger: "timer_expired", condition: "5 seconds elapsed", event: "TIMEOUT" },
  { from: "CHASE", to: "FRIGHTENED", trigger: "power_pellet", condition: "Power pellet eaten", event: "POWER_PELLET" },
  { from: "SCATTER", to: "FRIGHTENED", trigger: "power_pellet", condition: "Power pellet eaten", event: "POWER_PELLET" },
  { from: "FRIGHTENED", to: "CHASE", trigger: "timer_expired", condition: "15 seconds elapsed", event: "TIMEOUT" },
  { from: "DEAD", to: "CHASE", trigger: "reached_home", condition: "Ghost reached home", event: "REVIVE" },
] as const

export type FSMTransition = (typeof FSM_TRANSITIONS)[number]

// Create a single ghost
export function createGhost(name: GhostName, homePosition: Vector2D, config?: GhostConfig): GhostData {
  return {
    name,
    position: { ...homePosition },
    direction: "up",
    state: "SCATTER",
    targetPosition: SCATTER_CORNERS[name],
    path: [],
    color: GHOST_COLORS[name],
    scatterCorner: SCATTER_CORNERS[name],
    homePosition,
    stateTimer: 0,
    config: config || DEFAULT_GHOST_CONFIGS[name],
    stateStartTime: 0,
  }
}

// Create all ghosts
export function createAllGhosts(ghostHome: Vector2D, configs?: Record<GhostName, GhostConfig>): GhostData[] {
  const offsets: Record<GhostName, Vector2D> = {
    blinky: { x: 0, y: -3 },
    pinky: { x: -2, y: 0 },
    inky: { x: 2, y: 0 },
    clyde: { x: 0, y: 0 },
  }

  const names: GhostName[] = ["blinky", "pinky", "inky", "clyde"]
  return names.map((name) => {
    const offset = offsets[name]
    return createGhost(name, { x: ghostHome.x + offset.x, y: ghostHome.y + offset.y }, configs?.[name])
  })
}

// Calculate chase target based on ghost personality
function calculateChaseTarget(
  ghost: GhostData,
  pacmanPosition: Vector2D,
  pacmanDirection: string,
  blinkyPosition?: Vector2D,
): Vector2D {
  switch (ghost.config.targetingStrategy) {
    case "direct":
      // Blinky: Direct pursuit
      return pacmanPosition

    case "ambush":
      // Pinky: 4 tiles ahead of Pacman
      const ambushOffset = { x: 0, y: 0 }
      switch (pacmanDirection) {
        case "up":
          ambushOffset.y = -4
          break
        case "down":
          ambushOffset.y = 4
          break
        case "left":
          ambushOffset.x = -4
          break
        case "right":
          ambushOffset.x = 4
          break
      }
      return {
        x: pacmanPosition.x + ambushOffset.x,
        y: pacmanPosition.y + ambushOffset.y,
      }

    case "proximity":
      // Inky: Complex targeting based on Blinky
      if (blinkyPosition) {
        const dx = pacmanPosition.x - blinkyPosition.x
        const dy = pacmanPosition.y - blinkyPosition.y
        return {
          x: pacmanPosition.x + dx,
          y: pacmanPosition.y + dy,
        }
      }
      return pacmanPosition

    case "random":
      // Clyde: Chase if far, scatter if close
      const distance = Math.sqrt(
        Math.pow(ghost.position.x - pacmanPosition.x, 2) + Math.pow(ghost.position.y - pacmanPosition.y, 2),
      )
      return distance > 8 ? pacmanPosition : ghost.scatterCorner

    default:
      return pacmanPosition
  }
}

// Update ghost state (FSM) - SIMPLIFIED CLASSIC VERSION
export function updateGhostState(
  ghost: GhostData,
  maze: Maze,
  pacmanPosition: Vector2D,
  pacmanDirection: string,
  defaultAlgorithm: AlgorithmType,
  powerPelletEaten: boolean,
  allGhosts: GhostData[],
  globalAI?: { chaseTime: number; scatterTime: number; frightenedDuration: number },
  elapsedSeconds?: number,
): { ghost: GhostData; transition: FSMTransition | null; metrics: AlgorithmMetrics | null } {
  let transition: FSMTransition | null = null
  const currentState = ghost.state

  // Initialize state start time
  if (!ghost.stateStartTime) {
    ghost.stateStartTime = elapsedSeconds || 0
  }

  const timeInState = (elapsedSeconds || 0) - ghost.stateStartTime

  // STATE TRANSITIONS (Classic Pacman)

  // Priority 1: Power pellet eaten → FRIGHTENED
  if (powerPelletEaten && ghost.state !== "DEAD") {
    ghost.state = "FRIGHTENED"
    ghost.stateStartTime = elapsedSeconds || 0
    transition = FSM_TRANSITIONS.find((t) => t.from === currentState && t.to === "FRIGHTENED") || null
  }
  // Priority 2: Time-based transitions
  else {
    switch (ghost.state) {
      case "SCATTER":
        // After 5 seconds → CHASE (indefinite)
        if (timeInState >= STATE_DURATIONS.SCATTER) {
          ghost.state = "CHASE"
          ghost.stateStartTime = elapsedSeconds || 0
          transition = FSM_TRANSITIONS.find((t) => t.from === "SCATTER" && t.to === "CHASE") || null
        }
        break

      case "FRIGHTENED":
        // After 15 seconds → CHASE
        if (timeInState >= STATE_DURATIONS.FRIGHTENED) {
          ghost.state = "CHASE"
          ghost.stateStartTime = elapsedSeconds || 0
          transition = FSM_TRANSITIONS.find((t) => t.from === "FRIGHTENED" && t.to === "CHASE") || null
        }
        break

      case "CHASE":
        // Chase is indefinite - no transition
        break

      case "DEAD":
        // Dead ghosts transition when they reach home (checked below)
        break
    }
  }

  // CALCULATE TARGET POSITION based on state
  switch (ghost.state) {
    case "SCATTER":
      // Go to assigned corner
      ghost.targetPosition = ghost.scatterCorner
      break

    case "CHASE":
      // Use pathfinding algorithm to chase Pacman
      const blinky = allGhosts.find((g) => g.name === "blinky")
      ghost.targetPosition = calculateChaseTarget(ghost, pacmanPosition, pacmanDirection, blinky?.position)
      break

    case "FRIGHTENED":
      // Flee from Pacman - move to opposite direction
      const dx = ghost.position.x - pacmanPosition.x
      const dy = ghost.position.y - pacmanPosition.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist > 0) {
        const fleeDistance = 10
        ghost.targetPosition = {
          x: Math.max(0, Math.min(maze.width - 1, Math.round(ghost.position.x + (dx / dist) * fleeDistance))),
          y: Math.max(0, Math.min(maze.height - 1, Math.round(ghost.position.y + (dy / dist) * fleeDistance))),
        }
      } else {
        // Random direction if on same tile
        ghost.targetPosition = {
          x: Math.max(0, Math.min(maze.width - 1, ghost.position.x + (Math.random() > 0.5 ? 5 : -5))),
          y: Math.max(0, Math.min(maze.height - 1, ghost.position.y + (Math.random() > 0.5 ? 5 : -5))),
        }
      }
      break

    case "DEAD":
      // Return to home
      ghost.targetPosition = ghost.homePosition
      break
  }

  // Calculate path using configured algorithm
  const algorithm = ghost.config.algorithm || defaultAlgorithm
  const { path, metrics } = runPathfinding(algorithm, maze, ghost.position, ghost.targetPosition)
  ghost.path = path

  // Check if DEAD ghost reached home → respawn as CHASE
  if (ghost.state === "DEAD") {
    const distToHome = Math.sqrt(
      Math.pow(ghost.position.x - ghost.homePosition.x, 2) + Math.pow(ghost.position.y - ghost.homePosition.y, 2),
    )
    if (distToHome < 0.5) {
      ghost.state = "CHASE"
      ghost.stateStartTime = elapsedSeconds || 0
      ghost.path = [] // Clear path to recalculate
      transition = FSM_TRANSITIONS.find((t) => t.from === "DEAD" && t.to === "CHASE") || null
    }
  }

  return { ghost, transition, metrics }
}

// Move ghost along path with speed configuration
export function moveGhost(ghost: GhostData): GhostData {
  if (ghost.path.length <= 1) {
    return ghost
  }

  // Apply speed based on state
  let speed = ghost.config.relativeSpeed || 0.75

  // Adjust speed by state
  if (ghost.state === "FRIGHTENED") {
    speed *= 0.5 // 50% slower when frightened
  } else if (ghost.state === "DEAD") {
    speed *= 2.0 // 2x faster when dead (returning home)
  }

  // Move every N frames based on speed
  // Speed 1.0 = move every frame, 0.5 = every 2 frames, 0.75 = every 1.33 frames
  const shouldMove = Math.random() < speed

  if (shouldMove) {
    const nextPos = ghost.path[1]

    // Determine direction
    let direction: import("./types").Direction = "none"
    if (nextPos.x > ghost.position.x) direction = "right"
    else if (nextPos.x < ghost.position.x) direction = "left"
    else if (nextPos.y > ghost.position.y) direction = "down"
    else if (nextPos.y < ghost.position.y) direction = "up"

    return {
      ...ghost,
      position: nextPos,
      direction,
      path: ghost.path.slice(1),
    }
  }

  return ghost
}

// Kill ghost (set to DEAD state)
export function killGhost(ghost: GhostData): { ghost: GhostData } {
  return {
    ghost: {
      ...ghost,
      state: "DEAD",
      path: [], // Clear path to recalculate route home
    },
  }
}
