document.addEventListener('DOMContentLoaded', function() {
    const steps = [
        { id: 'step1', duration: 1000, text: 'Checking browser' },
        { id: 'step2', duration: 1200, text: 'Analyzing behavior' },
        { id: 'step3', duration: 1500, text: 'Verifying identity' },
        { id: 'step4', duration: 1000, text: 'Granting access' }
    ];
    
    let currentStep = 0;
    
    function processStep(index) {
        if (index >= steps.length) {
            // All steps complete, redirect to success page
            setTimeout(() => {
                window.location.href = 'verify-success.html';
            }, 500);
            return;
        }
        
        const step = steps[index];
        const stepElement = document.getElementById(step.id);
        
        // Activate current step
        stepElement.classList.add('active');
        
        // Update status text
        const statusText = document.getElementById('statusText');
        const statusDescription = document.getElementById('statusDescription');
        
        statusText.textContent = step.text + '...';
        statusDescription.textContent = 'Step ' + (index + 1) + ' of ' + steps.length;
        
        // Complete step after duration
        setTimeout(() => {
            stepElement.classList.remove('active');
            stepElement.classList.add('completed');
            
            // Move to next step
            currentStep++;
            processStep(currentStep);
        }, step.duration);
    }
    
    // Start processing after a short delay
    setTimeout(() => {
        processStep(0);
    }, 500);
    
    // Add random background particle effects
    function createParticle() {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = '#5865F2';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = '100%';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '0';
        
        document.body.appendChild(particle);
        
        const duration = Math.random() * 3000 + 2000;
        const distance = Math.random() * 300 + 200;
        
        particle.animate([
            { transform: 'translateY(0px)', opacity: particle.style.opacity },
            { transform: 'translateY(-' + distance + 'px)', opacity: 0 }
        ], {
            duration: duration,
            easing: 'ease-out'
        }).onfinish = () => particle.remove();
    }
    
    // Create particles periodically
    const particleInterval = setInterval(() => {
        if (currentStep < steps.length) {
            createParticle();
        } else {
            clearInterval(particleInterval);
        }
    }, 300);
});