document.addEventListener('DOMContentLoaded', function() {
    // Generate random session ID
    function generateSessionId() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = 'AST-';
        for (let i = 0; i < 8; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }
    
    // Set session ID
    const sessionIdElement = document.getElementById('sessionId');
    if (sessionIdElement) {
        const sessionId = generateSessionId();
        sessionIdElement.textContent = sessionId;
        
        // Store in localStorage for tracking
        localStorage.setItem('astraeus_session_id', sessionId);
        localStorage.setItem('astraeus_verified_time', new Date().toISOString());
    }
    
    // Calculate and display expiry time
    const validUntilElement = document.getElementById('validUntil');
    if (validUntilElement) {
        const now = new Date();
        const expiry = new Date(now.getTime() + 24 * 60 * 60 * 1000);
        const hours = expiry.getHours().toString().padStart(2, '0');
        const minutes = expiry.getMinutes().toString().padStart(2, '0');
        validUntilElement.textContent = expiry.toLocaleDateString() + ' at ' + hours + ':' + minutes;
    }
    
    // Add confetti effect
    function createConfetti() {
        const colors = ['#5865F2', '#7289DA', '#57F287', '#FEE75C', '#FF6B6B'];
        
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.width = Math.random() * 10 + 5 + 'px';
                confetti.style.height = confetti.style.width;
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.top = '-10px';
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
                confetti.style.opacity = Math.random() * 0.7 + 0.3;
                confetti.style.pointerEvents = 'none';
                confetti.style.zIndex = '9999';
                
                document.body.appendChild(confetti);
                
                const duration = Math.random() * 2000 + 2000;
                const rotation = Math.random() * 360;
                const xMovement = (Math.random() - 0.5) * 200;
                
                confetti.animate([
                    { 
                        transform: 'translateY(0) translateX(0) rotate(0deg)',
                        opacity: confetti.style.opacity 
                    },
                    { 
                        transform: 'translateY(100vh) translateX(' + xMovement + 'px) rotate(' + rotation + 'deg)',
                        opacity: 0 
                    }
                ], {
                    duration: duration,
                    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                }).onfinish = () => confetti.remove();
            }, i * 30);
        }
    }
    
    // Trigger confetti on load
    setTimeout(createConfetti, 500);
    
    // Add pulse effect to success icon
    const successCheckmark = document.querySelector('.success-checkmark');
    if (successCheckmark) {
        setTimeout(() => {
            successCheckmark.style.animation = 'pulse 2s ease-in-out infinite';
        }, 1000);
    }
    
    // Add glow effect to info values on hover
    const infoValues = document.querySelectorAll('.info-value');
    infoValues.forEach(function(value) {
        value.addEventListener('mouseenter', function() {
            this.style.textShadow = '0 0 10px rgba(88, 101, 242, 0.5)';
            this.style.transition = 'all 0.3s ease';
        });
        
        value.addEventListener('mouseleave', function() {
            this.style.textShadow = 'none';
        });
    });
    
    // Add click to copy session ID
    if (sessionIdElement) {
        sessionIdElement.style.cursor = 'pointer';
        sessionIdElement.title = 'Click to copy';
        
        sessionIdElement.addEventListener('click', function() {
            const text = this.textContent;
            navigator.clipboard.writeText(text).then(function() {
                const originalText = sessionIdElement.textContent;
                sessionIdElement.textContent = 'Copied!';
                sessionIdElement.style.color = '#57F287';
                
                setTimeout(function() {
                    sessionIdElement.textContent = originalText;
                    sessionIdElement.style.color = '';
                }, 1500);
            });
        });
    }
});