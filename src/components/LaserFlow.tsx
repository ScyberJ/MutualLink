'use client';
import { useEffect, useRef } from 'react';

export default function LaserFlow() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        const beams: Beam[] = [];
        const colors = ['#00965e', '#FFB81C', '#007a4d', '#ffffff'];

        class Beam {
            x: number;
            y: number;
            width: number;
            height: number;
            speed: number;
            color: string;
            opacity: number;

            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height - height; // Start above
                this.width = Math.random() * 2 + 0.5;
                this.height = Math.random() * height * 0.5 + height * 0.2;
                this.speed = Math.random() * 2 + 3; // Fast flowing
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.opacity = Math.random() * 0.3 + 0.1;
            }

            update() {
                this.y += this.speed;
                if (this.y > height) {
                    this.y = -this.height;
                    this.x = Math.random() * width;
                }
            }

            draw() {
                if (!ctx) return;
                ctx.beginPath();
                ctx.fillStyle = this.color;
                ctx.globalAlpha = this.opacity;
                ctx.rect(this.x, this.y, this.width, this.height);
                ctx.fill();
                ctx.globalAlpha = 1;

                // Glow effect
                ctx.shadowBlur = 10;
                ctx.shadowColor = this.color;
            }
        }

        // Initialize beams
        for (let i = 0; i < 40; i++) {
            beams.push(new Beam());
        }

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // Background fade for trail effect (optional, trying clean clearFirst)
            // ctx.fillStyle = 'rgba(6, 0, 16, 0.2)';
            // ctx.fillRect(0, 0, width, height);

            beams.forEach(beam => {
                beam.update();
                beam.draw();
            });

            requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: -1,
                background: 'radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%)'
            }}
        />
    );
}
