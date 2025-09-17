"use client"

import { useEffect, useRef, useState } from "react"

export default function TenddraAIParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const mousePositionRef = useRef({ x: 0, y: 0 })
    const isTouchingRef = useRef(false)
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext("2d")
        if (!ctx) return

        const updateCanvasSize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
            setIsMobile(window.innerWidth < 768)
        }

        updateCanvasSize()

        let particles: {
            x: number
            y: number
            baseX: number
            baseY: number
            size: number
            color: string
            scatteredColor: string
            life: number
            isAI: boolean
        }[] = []

        let textImageData: ImageData | null = null

        function createTextImage() {
            if (!ctx || !canvas) return

            ctx.fillStyle = "white"
            ctx.save()

            // Set font size based on screen size
            const fontSize = isMobile ? 48 : 96
            ctx.font = `bold ${fontSize}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
            ctx.textAlign = "center"
            ctx.textBaseline = "middle"

            const centerX = canvas.width / 2
            const centerY = canvas.height / 2

            // Draw "tenddra" text
            const tenddraText = "tenddra"
            const aiText = "AI"
            const xSymbol = "×"

            // Measure text widths
            const tenddraWidth = ctx.measureText(tenddraText).width
            const xWidth = ctx.measureText(xSymbol).width
            const aiWidth = ctx.measureText(aiText).width
            const spacing = fontSize * 0.3

            const totalWidth = tenddraWidth + xWidth + aiWidth + spacing * 2
            const startX = centerX - totalWidth / 2

            // Draw "tenddra"
            ctx.fillText(tenddraText, startX + tenddraWidth / 2, centerY)

            // Draw "×" symbol
            ctx.fillText(xSymbol, startX + tenddraWidth + spacing + xWidth / 2, centerY)

            // Draw "AI"
            ctx.fillText(aiText, startX + tenddraWidth + spacing + xWidth + spacing + aiWidth / 2, centerY)

            ctx.restore()

            textImageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
            ctx.clearRect(0, 0, canvas.width, canvas.height)
        }

        function createParticle() {
            if (!ctx || !canvas || !textImageData) return null

            const data = textImageData.data

            for (let attempt = 0; attempt < 100; attempt++) {
                const x = Math.floor(Math.random() * canvas.width)
                const y = Math.floor(Math.random() * canvas.height)

                if (data[(y * canvas.width + x) * 4 + 3] > 128) {
                    // Determine if particle is part of "AI" text (right side)
                    const centerX = canvas.width / 2
                    const fontSize = isMobile ? 48 : 96
                    const tenddraWidth = ctx.measureText("tenddra").width
                    const xWidth = ctx.measureText("×").width
                    const spacing = fontSize * 0.3
                    const aiStartX = centerX + (tenddraWidth + spacing + xWidth + spacing) / 2

                    const isAI = x >= aiStartX

                    return {
                        x: x,
                        y: y,
                        baseX: x,
                        baseY: y,
                        size: Math.random() * 1.5 + 0.5,
                        color: "white",
                        scatteredColor: isAI ? "#00D4FF" : "#FF6B6B", // Blue for AI, coral for tenddra
                        isAI: isAI,
                        life: Math.random() * 100 + 50,
                    }
                }
            }

            return null
        }

        function createInitialParticles() {
            const baseParticleCount = 8000;
            const canvas = document.getElementById("canvas") as HTMLCanvasElement | null;

            if (!canvas) return; // Exit early if canvas is null

            const canvasWidth = canvas.width || 1920;
            const canvasHeight = canvas.height || 1080
            const particleCount = Math.floor(baseParticleCount * Math.sqrt((canvasWidth * canvasHeight) / (1920 * 1080)));

            for (let i = 0; i < particleCount; i++) {
                const particle = createParticle();
                if (particle) particles.push(particle);
            }
        }


        let animationFrameId: number

        function animate() {
            if (!ctx || !canvas) return
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            // Create gradient background
            const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
            gradient.addColorStop(0, "#0a0a0a")
            gradient.addColorStop(0.5, "#1a1a1a")
            gradient.addColorStop(1, "#0a0a0a")
            ctx.fillStyle = gradient
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            const { x: mouseX, y: mouseY } = mousePositionRef.current
            const maxDistance = 280

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i]
                const dx = mouseX - p.x
                const dy = mouseY - p.y
                const distance = Math.sqrt(dx * dx + dy * dy)

                if (distance < maxDistance && (isTouchingRef.current || !("ontouchstart" in window))) {
                    const force = (maxDistance - distance) / maxDistance
                    const angle = Math.atan2(dy, dx)
                    const moveX = Math.cos(angle) * force * 80
                    const moveY = Math.sin(angle) * force * 80
                    p.x = p.baseX - moveX
                    p.y = p.baseY - moveY

                    // Add glow effect when scattered
                    ctx.shadowColor = p.scatteredColor
                    ctx.shadowBlur = 8
                    ctx.fillStyle = p.scatteredColor
                } else {
                    p.x += (p.baseX - p.x) * 0.12
                    p.y += (p.baseY - p.y) * 0.12
                    ctx.shadowBlur = 0
                    ctx.fillStyle = "white"
                }

                ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size)

                p.life--
                if (p.life <= 0) {
                    const newParticle = createParticle()
                    if (newParticle) {
                        particles[i] = newParticle
                    } else {
                        particles.splice(i, 1)
                        i--
                    }
                }
            }

            // Maintain particle count
            const baseParticleCount = 8000
            // Add null check for canvas.width and canvas.height
            const canvasWidth = canvas.width || 1920;
            const canvasHeight = canvas.height || 1080;
            const targetParticleCount = Math.floor(
                baseParticleCount * Math.sqrt((canvasWidth * canvasHeight) / (1920 * 1080)),
            )
            while (particles.length < targetParticleCount) {
                const newParticle = createParticle()
                if (newParticle) particles.push(newParticle)
            }

            animationFrameId = requestAnimationFrame(animate)
        }

        createTextImage()
        createInitialParticles()
        animate()

        const handleResize = () => {
            updateCanvasSize()
            createTextImage()
            particles = []
            createInitialParticles()
        }

        const handleMove = (x: number, y: number) => {
            mousePositionRef.current = { x, y }
        }

        const handleMouseMove = (e: MouseEvent) => {
            handleMove(e.clientX, e.clientY)
        }

        const handleTouchMove = (e: TouchEvent) => {
            if (e.touches.length > 0) {
                e.preventDefault()
                handleMove(e.touches[0].clientX, e.touches[0].clientY)
            }
        }

        const handleTouchStart = () => {
            isTouchingRef.current = true
        }

        const handleTouchEnd = () => {
            isTouchingRef.current = false
            mousePositionRef.current = { x: 0, y: 0 }
        }

        const handleMouseLeave = () => {
            if (!("ontouchstart" in window)) {
                mousePositionRef.current = { x: 0, y: 0 }
            }
        }

        window.addEventListener("resize", handleResize)
        canvas.addEventListener("mousemove", handleMouseMove)
        canvas.addEventListener("touchmove", handleTouchMove, { passive: false })
        canvas.addEventListener("mouseleave", handleMouseLeave)
        canvas.addEventListener("touchstart", handleTouchStart)
        canvas.addEventListener("touchend", handleTouchEnd)

        return () => {
            window.removeEventListener("resize", handleResize)
            canvas.removeEventListener("mousemove", handleMouseMove)
            canvas.removeEventListener("touchmove", handleTouchMove)
            canvas.removeEventListener("mouseleave", handleMouseLeave)
            canvas.removeEventListener("touchstart", handleTouchStart)
            canvas.removeEventListener("touchend", handleTouchEnd)
            cancelAnimationFrame(animationFrameId)
        }
    }, [isMobile])

    return (
        <div className="relative w-full h-dvh flex flex-col items-center justify-center bg overflow-hidden">
            <canvas
                ref={canvasRef}
                className="w-full h-full absolute top-0 left-0 touch-none"
                aria-label="Interactive particle effect with Tenddra x AI branding"
            />

            {/* Subtle grid overlay */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
                    backgroundSize: "50px 50px",
                }}
            />

            <div className="absolute bottom-8 text-center z-10 px-4">
                <p className="font-mono text-gray-400 text-xs sm:text-sm">Move your cursor to interact with the particles</p>
                <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#FF6B6B] rounded-full"></div>
                        <span>Tenddra</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#00D4FF] rounded-full"></div>
                        <span>AI</span>
                    </div>
                </div>
            </div>
        </div>
    )
}