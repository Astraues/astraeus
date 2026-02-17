document.addEventListener('DOMContentLoaded', function() {
    // FAQ accordion
    var faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(function(item) {
        var btn = item.querySelector('.faq-q');
        if (!btn) return;
        btn.addEventListener('click', function() {
            var isOpen = item.classList.contains('open');
            // Close all
            faqItems.forEach(function(i) { i.classList.remove('open'); });
            // Open clicked if it was closed
            if (!isOpen) item.classList.add('open');
        });
    });
});