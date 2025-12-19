import type { GameConfig, GhostConfig, GhostName, DifficultyPreset, LevelProgress } from "./types"

const STORAGE_KEYS = {
    CONFIG: "pacman-config",
    LEVEL_PROGRESS: "pacman-level-progress",
    HIGH_SCORES: "pacman-high-scores",
    STATS: "pacman-stats",
}

// Default configuration values
export function getDefaultConfig(): GameConfig {
    return {
        defaultAlgorithm: "astar",
        showPathVisualization: false,
        showFSMVisualization: false,
        showTooltips: false,
        globalAI: {
            chaseTime: 20,
            scatterTime: 7,
            frightenedDuration: 6,
            agentSpeed: 1,
        },
        difficulty: 1,
        difficultyPreset: "medium",
        gameSpeed: 1,
        soundEnabled: false,
        ghostConfigs: {
            blinky: getDefaultGhostConfig("blinky"),
            pinky: getDefaultGhostConfig("pinky"),
            inky: getDefaultGhostConfig("inky"),
            clyde: getDefaultGhostConfig("clyde"),
        },
    }
}

export function getDefaultGhostConfig(ghostName: GhostName): GhostConfig {
    return {
        targetingStrategy: "direct" as const,
        aggressiveness: 5,
        relativeSpeed: 0.75,
        algorithm: "astar",
        personality: [],
    }
}

export function getDifficultyPreset(preset: DifficultyPreset) {
    const presets = {
        easy: {
            chaseTime: 15,
            scatterTime: 10,
            frightenedDuration: 8,
            agentSpeed: 0.7,
        },
        medium: {
            chaseTime: 20,
            scatterTime: 7,
            frightenedDuration: 6,
            agentSpeed: 1,
        },
        hard: {
            chaseTime: 25,
            scatterTime: 5,
            frightenedDuration: 4,
            agentSpeed: 1.3,
        },
    }
    return presets[preset as keyof typeof presets] || presets.medium
}

// Storage functions with localStorage persistence
export function loadConfig(): GameConfig {
    if (typeof window === "undefined") return getDefaultConfig()

    try {
        const saved = localStorage.getItem(STORAGE_KEYS.CONFIG)
        if (saved) {
            const parsed = JSON.parse(saved)
            return { ...getDefaultConfig(), ...parsed }
        }
    } catch (error) {
        console.error("Error loading config:", error)
    }
    return getDefaultConfig()
}

export function saveConfig(config: GameConfig): void {
    if (typeof window === "undefined") return

    try {
        localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config))
    } catch (error) {
        console.error("Error saving config:", error)
    }
}

export function loadLevelProgress(): LevelProgress {
    if (typeof window === "undefined") {
        return {
            unlockedLevels: [1],
            highScoreByLevel: {},
            completedLevels: [],
        }
    }

    try {
        const saved = localStorage.getItem(STORAGE_KEYS.LEVEL_PROGRESS)
        if (saved) {
            return JSON.parse(saved)
        }
    } catch (error) {
        console.error("Error loading level progress:", error)
    }

    return {
        unlockedLevels: [1],
        highScoreByLevel: {},
        completedLevels: [],
    }
}

function saveLevelProgress(progress: LevelProgress): void {
    if (typeof window === "undefined") return

    try {
        localStorage.setItem(STORAGE_KEYS.LEVEL_PROGRESS, JSON.stringify(progress))
    } catch (error) {
        console.error("Error saving level progress:", error)
    }
}

export function markLevelCompleted(level: number, score: number): void {
    if (typeof window === "undefined") return

    const progress = loadLevelProgress()

    // Mark level as completed
    if (!progress.completedLevels.includes(level)) {
        progress.completedLevels.push(level)
    }

    // Unlock next level
    const nextLevel = level + 1
    if (!progress.unlockedLevels.includes(nextLevel)) {
        progress.unlockedLevels.push(nextLevel)
    }

    // Update high score
    if (!progress.highScoreByLevel[level] || score > progress.highScoreByLevel[level]) {
        progress.highScoreByLevel[level] = score
    }

    saveLevelProgress(progress)
}

export function isHighScore(score: number): boolean {
    if (typeof window === "undefined") return false

    try {
        const saved = localStorage.getItem(STORAGE_KEYS.HIGH_SCORES)
        if (saved) {
            const highScores = JSON.parse(saved) as number[]
            return highScores.length === 0 || score > Math.max(...highScores)
        }
    } catch (error) {
        console.error("Error checking high score:", error)
    }
    return true
}

export function saveHighScore(score: number, level: number, time: number): void {
    if (typeof window === "undefined") return

    try {
        const saved = localStorage.getItem(STORAGE_KEYS.HIGH_SCORES)
        const highScores = saved ? JSON.parse(saved) : []

        highScores.push({ score, level, time, date: Date.now() })
        highScores.sort((a: any, b: any) => b.score - a.score)

        // Keep only top 10
        const top10 = highScores.slice(0, 10)
        localStorage.setItem(STORAGE_KEYS.HIGH_SCORES, JSON.stringify(top10))
    } catch (error) {
        console.error("Error saving high score:", error)
    }
}

export function incrementGameStats(gameTime: number): void {
    if (typeof window === "undefined") return

    try {
        const saved = localStorage.getItem(STORAGE_KEYS.STATS)
        const stats = saved ? JSON.parse(saved) : { gamesPlayed: 0, totalTime: 0 }

        stats.gamesPlayed++
        stats.totalTime += gameTime

        localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats))
    } catch (error) {
        console.error("Error incrementing stats:", error)
    }
}

export function markAlgorithmExplored(algorithm: string): void {
    if (typeof window === "undefined") return

    try {
        const key = "pacman-algorithms-explored"
        const saved = localStorage.getItem(key)
        const explored = saved ? JSON.parse(saved) : []

        if (!explored.includes(algorithm)) {
            explored.push(algorithm)
            localStorage.setItem(key, JSON.stringify(explored))
        }
    } catch (error) {
        console.error("Error marking algorithm:", error)
    }
}
