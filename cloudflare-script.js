document.addEventListener('DOMContentLoaded', function() {
    const checkbox = document.getElementById('verifyCheckbox');
    const checkboxCustom = document.getElementById('checkboxCustom');
    const verificationBox = document.getElementById('verificationBox');
    const successMessage = document.getElementById('successMessage');

    // Generate realistic Ray ID
    function generateRayId() {
        const chars = 'abcdef0123456789';
        let id = '';
        for (let i = 0; i < 16; i++) {
            id += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return id;
    }

    // Set Ray ID
    const rayIdElement = document.getElementById('rayId');
    if (rayIdElement) {
        rayIdElement.textContent = generateRayId();
    }

    // Fetch and DISPLAY real IP — client-side only
    // This IP is shown to the visitor only. It is never stored, logged, or sent anywhere.
    // We cannot see it. Only the person visiting can see their own IP.
    const userIpElement = document.getElementById('userIp');
    if (userIpElement) {
        fetch('https://api.ipify.org?format=json')
            .then(function(res) { return res.json(); })
            .then(function(data) {
                userIpElement.textContent = data.ip;
            })
            .catch(function() {
                // Fallback to IPv6 endpoint
                fetch('https://api64.ipify.org?format=json')
                    .then(function(res) { return res.json(); })
                    .then(function(data) {
                        userIpElement.textContent = data.ip;
                    })
                    .catch(function() {
                        userIpElement.textContent = 'Unavailable';
                    });
            });
    }

    // Checkbox verification logic
    if (checkbox) {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                // Phase 1: show spinner
                checkboxCustom.classList.add('checking');
                verificationBox.classList.add('verifying');

                // Phase 2: after 2.5s, mark verified
                setTimeout(function() {
                    checkboxCustom.classList.remove('checking');
                    checkboxCustom.classList.add('verified');
                    verificationBox.classList.remove('verifying');
                    verificationBox.classList.add('verified');

                    // Phase 3: after 0.5s more, show success + redirect
                    setTimeout(function() {
                        verificationBox.style.display = 'none';
                        successMessage.classList.add('show');

                        // Save verification (so returning visitors skip it for 1 hour)
                        localStorage.setItem('astraeus_verified', 'true');
                        localStorage.setItem('astraeus_verify_time', new Date().toISOString());

                        // Redirect to main site after 2s
                        setTimeout(function() {
                            window.location.href = 'index.html';
                        }, 2000);
                    }, 500);
                }, 2500);
            }
        });
    }

    // If already verified within the last hour, skip straight through
    const verified = localStorage.getItem('astraeus_verified');
    const verifyTime = localStorage.getItem('astraeus_verify_time');

    if (verified === 'true' && verifyTime) {
        const hoursDiff = (new Date() - new Date(verifyTime)) / (1000 * 60 * 60);
        if (hoursDiff < 1) {
            if (verificationBox) verificationBox.style.display = 'none';
            if (successMessage) successMessage.classList.add('show');
            setTimeout(function() {
                window.location.href = 'index.html';
            }, 1000);
        }
    }

    // Prevent multiple clicks while verifying
    let isVerifying = false;
    const checkboxLabel = document.querySelector('.checkbox-label');
    if (checkboxLabel) {
        checkboxLabel.addEventListener('click', function(e) {
            if (isVerifying) {
                e.preventDefault();
                return false;
            }
            if (checkbox && checkbox.checked) {
                isVerifying = true;
            }
        });

        checkboxLabel.addEventListener('mouseenter', function() {
            if (checkboxCustom && !checkbox.checked && !checkboxCustom.classList.contains('checking')) {
                checkboxCustom.style.transform = 'scale(1.05)';
                checkboxCustom.style.transition = 'all 0.2s ease';
            }
        });

        checkboxLabel.addEventListener('mouseleave', function() {
            if (checkboxCustom) {
                checkboxCustom.style.transform = 'scale(1)';
            }
        });
    }

    // Subtle shield pulse
    const shieldIcon = document.querySelector('.shield-icon');
    if (shieldIcon) {
        setInterval(function() {
            shieldIcon.style.transform = 'scale(1.05)';
            shieldIcon.style.transition = 'transform 0.2s ease';
            setTimeout(function() {
                shieldIcon.style.transform = 'scale(1)';
            }, 200);
        }, 4000);
    }

    // Animate background grid
    let offset = 0;
    const pattern = document.querySelector('.background-pattern');
    if (pattern) {
        setInterval(function() {
            offset += 0.5;
            pattern.style.backgroundPosition = offset + 'px ' + offset + 'px';
        }, 50);
    }

    // Console branding only — no data is sent anywhere
    console.log('%c🛡️ Astraeus Security', 'color: #5865F2; font-weight: bold; font-size: 16px;');
    console.log('%cVerification System Active — No data collected.', 'color: #6b7280; font-size: 12px;');
});