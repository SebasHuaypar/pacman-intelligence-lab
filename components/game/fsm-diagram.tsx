"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { GhostState } from "@/lib/game/types"

interface FSMDiagramProps {
    currentStates: { name: string; state: GhostState }[]
}

const STATE_COLORS: Record<GhostState, string> = {
    CHASE: "#ef4444",
    SCATTER: "#22c55e",
    FRIGHTENED: "#3b82f6",
    DEAD: "#9ca3af",
}

const STATE_POSITIONS = {
    SCATTER: { x: 100, y: 80 },
    CHASE: { x: 300, y: 80 },
    FRIGHTENED: { x: 200, y: 200 },
    DEAD: { x: 200, y: 320 },
}

export function FSMDiagram({ currentStates }: FSMDiagramProps) {
    const activeStates = new Set(currentStates.map(g => g.state))

    return (
        <Card className="bg-card/50">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm">Diagrama de Estados FSM</CardTitle>
            </CardHeader>
            <CardContent>
                <svg width="400" height="400" viewBox="0 0 400 400" className="w-full">
                    {/* Arrows/Transitions */}
                    <defs>
                        <marker
                            id="arrowhead"
                            markerWidth="10"
                            markerHeight="10"
                            refX="9"
                            refY="3"
                            orient="auto"
                        >
                            <polygon points="0 0, 10 3, 0 6" fill="#64748b" />
                        </marker>
                    </defs>

                    {/* SCATTER -> CHASE */}
                    <line
                        x1="150"
                        y1="80"
                        x2="250"
                        y2="80"
                        stroke="#64748b"
                        strokeWidth="2"
                        markerEnd="url(#arrowhead)"
                    />
                    <text x="200" y="70" fontSize="10" fill="#94a3b8" textAnchor="middle">
                        7s
                    </text>

                    {/* CHASE -> SCATTER */}
                    <path
                        d="M 250 100 Q 200 120 150 100"
                        stroke="#64748b"
                        strokeWidth="2"
                        fill="none"
                        markerEnd="url(#arrowhead)"
                    />
                    <text x="200" y="130" fontSize="10" fill="#94a3b8" textAnchor="middle">
                        20s
                    </text>

                    {/* SCATTER -> FRIGHTENED */}
                    <line
                        x1="120"
                        y1="120"
                        x2="180"
                        y2="180"
                        stroke="#64748b"
                        strokeWidth="2"
                        markerEnd="url(#arrowhead)"
                    />
                    <text x="140" y="145" fontSize="10" fill="#94a3b8" textAnchor="middle">
                        Power
                    </text>

                    {/* CHASE -> FRIGHTENED */}
                    <line
                        x1="280"
                        y1="120"
                        x2="220"
                        y2="180"
                        stroke="#64748b"
                        strokeWidth="2"
                        markerEnd="url(#arrowhead)"
                    />
                    <text x="260" y="145" fontSize="10" fill="#94a3b8" textAnchor="middle">
                        Power
                    </text>

                    {/* FRIGHTENED -> SCATTER */}
                    <path
                        d="M 180 220 Q 100 150 120 100"
                        stroke="#64748b"
                        strokeWidth="2"
                        fill="none"
                        markerEnd="url(#arrowhead)"
                    />
                    <text x="90" y="160" fontSize="10" fill="#94a3b8" textAnchor="middle">
                        6s
                    </text>

                    {/* FRIGHTENED -> DEAD */}
                    <line
                        x1="200"
                        y1="240"
                        x2="200"
                        y2="280"
                        stroke="#64748b"
                        strokeWidth="2"
                        markerEnd="url(#arrowhead)"
                    />
                    <text x="220" y="265" fontSize="10" fill="#94a3b8" textAnchor="middle">
                        Eaten
                    </text>

                    {/* DEAD -> CHASE */}
                    <path
                        d="M 240 320 Q 350 200 310 100"
                        stroke="#64748b"
                        strokeWidth="2"
                        fill="none"
                        markerEnd="url(#arrowhead)"
                    />
                    <text x="330" y="210" fontSize="10" fill="#94a3b8" textAnchor="middle">
                        Respawn
                    </text>

                    {/* State Circles */}
                    {Object.entries(STATE_POSITIONS).map(([state, pos]) => {
                        const isActive = activeStates.has(state as GhostState)
                        const color = STATE_COLORS[state as GhostState]

                        return (
                            <g key={state}>
                                <circle
                                    cx={pos.x}
                                    cy={pos.y}
                                    r="35"
                                    fill={color}
                                    opacity={isActive ? 1 : 0.3}
                                    stroke={isActive ? "#fff" : "none"}
                                    strokeWidth={isActive ? 3 : 0}
                                />
                                <text
                                    x={pos.x}
                                    y={pos.y + 5}
                                    fontSize="12"
                                    fontWeight="bold"
                                    fill="white"
                                    textAnchor="middle"
                                >
                                    {state}
                                </text>
                                {isActive && (
                                    <circle
                                        cx={pos.x}
                                        cy={pos.y}
                                        r="40"
                                        fill="none"
                                        stroke="#fff"
                                        strokeWidth="2"
                                        opacity="0.5"
                                    >
                                        <animate
                                            attributeName="r"
                                            from="40"
                                            to="45"
                                            dur="1s"
                                            repeatCount="indefinite"
                                        />
                                        <animate
                                            attributeName="opacity"
                                            from="0.5"
                                            to="0"
                                            dur="1s"
                                            repeatCount="indefinite"
                                        />
                                    </circle>
                                )}
                            </g>
                        )
                    })}
                </svg>

                {/* Legend */}
                <div className="mt-4 text-xs text-muted-foreground">
                    <p className="font-medium mb-2">Estados Activos:</p>
                    <div className="flex flex-wrap gap-2">
                        {currentStates.map((ghost) => (
                            <div key={ghost.name} className="flex items-center gap-1">
                                <div
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: STATE_COLORS[ghost.state] }}
                                />
                                <span>{ghost.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
