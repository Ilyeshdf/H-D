import { useEffect, useRef } from 'react';

export const GridBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const gridSize = 50;
        let offset = 0;

        const drawGrid = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Set grid style
            ctx.strokeStyle = 'rgba(0, 217, 255, 0.1)';
            ctx.lineWidth = 1;

            // Draw vertical lines
            for (let x = 0; x < canvas.width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x + offset, 0);
                ctx.lineTo(x + offset, canvas.height);
                ctx.stroke();
            }

            // Draw horizontal lines
            for (let y = 0; y < canvas.height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y + offset);
                ctx.lineTo(canvas.width, y + offset);
                ctx.stroke();
            }

            // Animated glow lines
            ctx.strokeStyle = 'rgba(0, 217, 255, 0.3)';
            ctx.lineWidth = 2;
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#00D9FF';

            // Vertical glow line
            const glowX = (offset * 2) % canvas.width;
            ctx.beginPath();
            ctx.moveTo(glowX, 0);
            ctx.lineTo(glowX, canvas.height);
            ctx.stroke();

            // Horizontal glow line
            const glowY = (offset * 1.5) % canvas.height;
            ctx.beginPath();
            ctx.moveTo(0, glowY);
            ctx.lineTo(canvas.width, glowY);
            ctx.stroke();

            offset += 0.5;
            if (offset >= gridSize) offset = 0;
        };

        const animate = () => {
            drawGrid();
            requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none -z-10"
            style={{ opacity: 0.3 }}
            aria-hidden="true"
        />
    );
};
