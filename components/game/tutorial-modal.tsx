"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Gamepad2, Brain, Zap } from "lucide-react"

interface TutorialModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function TutorialModal({ open, onOpenChange }: TutorialModalProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl flex items-center gap-2">
                        <BookOpen className="w-6 h-6 text-primary" />
                        Tutorial - PacMan Intelligence Lab
                    </DialogTitle>
                </DialogHeader>

                <Tabs defaultValue="intro" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="intro">Introducción</TabsTrigger>
                        <TabsTrigger value="gameplay">Jugabilidad</TabsTrigger>
                        <TabsTrigger value="ai">IA y Algoritmos</TabsTrigger>
                        <TabsTrigger value="features">Características</TabsTrigger>
                    </TabsList>

                    <TabsContent value="intro" className="space-y-4 mt-4">
                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold">¿Qué es PacMan Intelligence Lab?</h3>
                            <p className="text-muted-foreground">
                                Una plataforma educativa interactiva que combina el clásico juego de Pac-Man con conceptos
                                avanzados de Inteligencia Artificial. Aprende algoritmos de búsqueda y máquinas de estados
                                mientras juegas.
                            </p>
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold">Objetivos de Aprendizaje</h3>
                            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                <li>Comprender y comparar algoritmos de pathfinding (A*, Dijkstra, BFS)</li>
                                <li>Visualizar máquinas de estados finitos (FSM) en tiempo real</li>
                                <li>Analizar métricas de rendimiento de algoritmos</li>
                                <li>Experimentar con configuraciones de IA</li>
                            </ul>
                        </div>

                        <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
                            <p className="text-sm">
                                <strong>💡 Tip:</strong> Usa el modo paso a paso para analizar decisiones de los algoritmos
                                frame por frame.
                            </p>
                        </div>
                    </TabsContent>

                    <TabsContent value="gameplay" className="space-y-4 mt-4">
                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold flex items-center gap-2">
                                <Gamepad2 className="w-5 h-5" />
                                Controles del Juego
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="p-3 bg-muted rounded-lg">
                                    <p className="font-medium">Movimiento</p>
                                    <p className="text-sm text-muted-foreground">Flechas direccionales ↑ ↓ ← →</p>
                                </div>
                                <div className="p-3 bg-muted rounded-lg">
                                    <p className="font-medium">Pausar</p>
                                    <p className="text-sm text-muted-foreground">Espacio o botón Pausa</p>
                                </div>
                                <div className="p-3 bg-muted rounded-lg">
                                    <p className="font-medium">Reiniciar</p>
                                    <p className="text-sm text-muted-foreground">Tecla R</p>
                                </div>
                                <div className="p-3 bg-muted rounded-lg">
                                    <p className="font-medium">Menú</p>
                                    <p className="text-sm text-muted-foreground">Botón Volver al Menú</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold">Mecánicas del Juego</h3>
                            <ul className="space-y-2">
                                <li className="flex items-start gap-2">
                                    <span className="text-primary">•</span>
                                    <div>
                                        <strong>Pellets:</strong> Come todos los pellets para ganar (10 puntos cada uno)
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary">•</span>
                                    <div>
                                        <strong>Power Pellets:</strong> 4 pellets grandes que te dan poder temporal (50 puntos)
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary">•</span>
                                    <div>
                                        <strong>Fantasmas Asustados:</strong> Come fantasmas para puntos progresivos (200, 400, 800, 1600)
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary">•</span>
                                    <div>
                                        <strong>Vidas:</strong> Tienes 3 vidas. Pierdes una al tocar un fantasma normal
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </TabsContent>

                    <TabsContent value="ai" className="space-y-4 mt-4">
                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold flex items-center gap-2">
                                <Brain className="w-5 h-5" />
                                Algoritmos de Pathfinding
                            </h3>
                            <div className="space-y-3">
                                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                                    <p className="font-medium text-red-500">A* (A-Star)</p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Algoritmo heurístico más eficiente. Usa distancia Manhattan para estimar el costo.
                                        Explora ~150 nodos en promedio.
                                    </p>
                                </div>
                                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                                    <p className="font-medium text-blue-500">Dijkstra</p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Búsqueda exhaustiva sin heurística. Garantiza camino óptimo explorando más nodos (~216).
                                    </p>
                                </div>
                                <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                                    <p className="font-medium text-green-500">BFS (Breadth-First Search)</p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Exploración nivel por nivel. El más exhaustivo, explora 250-300+ nodos.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold">Estados FSM de Fantasmas</h3>
                            <div className="grid grid-cols-2 gap-2">
                                <div className="flex items-center gap-2 p-2 bg-green-500/10 rounded">
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    <div>
                                        <p className="text-sm font-medium">SCATTER</p>
                                        <p className="text-xs text-muted-foreground">Van a sus esquinas (5s)</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 p-2 bg-red-500/10 rounded">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div>
                                        <p className="text-sm font-medium">CHASE</p>
                                        <p className="text-xs text-muted-foreground">Persiguen a Pac-Man (20s)</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 p-2 bg-blue-500/10 rounded">
                                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                    <div>
                                        <p className="text-sm font-medium">FRIGHTENED</p>
                                        <p className="text-xs text-muted-foreground">Asustados, vulnerables (6s)</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 p-2 bg-gray-500/10 rounded">
                                    <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                                    <div>
                                        <p className="text-sm font-medium">DEAD</p>
                                        <p className="text-xs text-muted-foreground">Regresan a casa</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="features" className="space-y-4 mt-4">
                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold flex items-center gap-2">
                                <Zap className="w-5 h-5" />
                                Características Avanzadas
                            </h3>

                            <div className="space-y-3">
                                <div className="p-3 bg-muted rounded-lg">
                                    <p className="font-medium">📊 Métricas en Tiempo Real</p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Observa tiempo de ejecución, nodos explorados y longitud de camino mientras juegas.
                                    </p>
                                </div>

                                <div className="p-3 bg-muted rounded-lg">
                                    <p className="font-medium">🎬 Modo Paso a Paso</p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Graba hasta 1000 frames y reprodúcelos frame por frame. Analiza decisiones de la IA.
                                    </p>
                                </div>

                                <div className="p-3 bg-muted rounded-lg">
                                    <p className="font-medium">⚙️ Configuración de IA</p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Ajusta velocidad, tiempos de estados, algoritmos individuales y personalidades de fantasmas.
                                    </p>
                                </div>

                                <div className="p-3 bg-muted rounded-lg">
                                    <p className="font-medium">📈 Diagrama FSM</p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Visualiza transiciones entre estados con círculos y flechas animadas.
                                    </p>
                                </div>

                                <div className="p-3 bg-muted rounded-lg">
                                    <p className="font-medium">💾 Progreso Guardado</p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Tu progreso, high scores y niveles desbloqueados se guardan automáticamente.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
                            <p className="text-sm">
                                <strong>🎓 Para Estudiantes:</strong> Experimenta cambiando algoritmos en vivo y observa
                                cómo afecta el rendimiento. Usa el modo replay para análisis detallado.
                            </p>
                        </div>
                    </TabsContent>
                </Tabs>
            </DialogContent>
        </Dialog>
    )
}
