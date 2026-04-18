/**
 * Navonmesh Scroll Line Tracker
 * Handles the snaking SVG path and the scroll-following glow effect.
 */

window.addEventListener('DOMContentLoaded', () => {
    const svg = document.querySelector('.scroll-path-svg');
    const basePath = document.getElementById('home-path-base');
    const glowPath = document.getElementById('home-path-glow');
    const glowDot = document.getElementById('glow-dot');
    const sections = document.querySelectorAll('section, .marquee-wrap');

    if (!svg || !basePath) return;

    function updatePath() {
        const width = window.innerWidth;
        const scrollHeight = document.documentElement.scrollHeight;
        
        svg.setAttribute('viewBox', `0 0 ${width} ${scrollHeight}`);
        
        // Start at the hero scroll indicator position (approx middle)
        let d = `M ${width / 2} 0`;
        const offset = width * 0.25; // 25% offset for pronounced zig-zag
        
        sections.forEach((section, index) => {
            // Find the visual "center" or "gutter" for each section
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const targetY = sectionTop + sectionHeight / 2;
            
            // Alternate X position
            const x = (index % 2 === 0) ? (width / 2 - offset) : (width / 2 + offset);
            
            // Smoother curves using cubic bezier
            const prevY = (index === 0) ? 0 : sections[index-1].offsetTop + sections[index-1].offsetHeight/2;
            const midY = prevY + (targetY - prevY) / 2;
            
            d += ` C ${width/2} ${midY}, ${x} ${midY}, ${x} ${targetY}`;
        });

        // Add a line to the very bottom
        d += ` L ${width / 2} ${scrollHeight}`;

        basePath.setAttribute('d', d);
        glowPath.setAttribute('d', d);
        
        handleScroll();
    }

    function handleScroll() {
        const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
        const pathLength = glowPath.getTotalLength();
        
        // Move the glow dot
        const point = glowPath.getPointAtLength(scrollPercent * pathLength);
        glowDot.setAttribute('cx', point.x);
        glowDot.setAttribute('cy', point.y);
        
        // Update glow path offset (optional, for trailing effect)
        glowPath.style.strokeDashoffset = -scrollPercent * pathLength;
    }

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', updatePath);
    
    // Initial call after small delay to ensure heights are ready
    setTimeout(updatePath, 500);
});
