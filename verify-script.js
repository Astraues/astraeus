document.addEventListener('DOMContentLoaded', function() {
    const startBtn = document.getElementById('startVerification');
    
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
            
            // Redirect to processing page after short delay
            setTimeout(() => {
                window.location.href = 'verify-processing.html';
            }, 300);
        });
    }
    
    // Add hover effect to security items
    const securityItems = document.querySelectorAll('.security-item');
    securityItems.forEach(function(item, index) {
        setTimeout(() => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
});