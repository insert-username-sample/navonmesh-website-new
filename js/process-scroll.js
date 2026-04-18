/**
 * Navonmesh Process Scroll Tracker
 * Handles the vertical glow line and dot on the process page.
 */

window.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.process-steps-container');
    const glowLine = document.getElementById('process-glow-line');
    const glowDot = document.getElementById('process-glow-dot');

    if (!container || !glowLine || !glowDot) return;

    function handleProcessScroll() {
        const rect = container.getBoundingClientRect();
        const containerHeight = container.offsetHeight;
        
        // Relative scroll progress within the container
        // Starts being tracked when the top of the container is at 50% of the viewport
        const startOffset = window.innerHeight * 0.5;
        const progress = Math.max(0, Math.min(1, (startOffset - rect.top) / containerHeight));
        
        // Update glow line length (Y2 attribute of SVG line)
        // Since it's a 100% height SVG, we just need to set the percentage
        glowLine.setAttribute('y2', `${progress * 100}%`);
        
        // Update glow dot position
        glowDot.style.top = `${progress * 100}%`;
        
        // Adjust dot visibility
        if (progress > 0 && progress < 1) {
            glowDot.style.opacity = '1';
        } else if (progress <= 0) {
            glowDot.style.opacity = '0';
        } else {
            // Stay at bottom or fade? Stay at bottom for continuity
            glowDot.style.opacity = '1';
        }
    }

    window.addEventListener('scroll', handleProcessScroll);
    window.addEventListener('resize', handleProcessScroll);
    
    // Initial sync
    handleProcessScroll();
});
