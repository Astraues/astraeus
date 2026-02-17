document.addEventListener('DOMContentLoaded', function() {
    var search  = document.getElementById('cmdSearch');
    var grid    = document.getElementById('cmdGrid');
    var cards   = grid ? Array.from(grid.querySelectorAll('.cmd-card')) : [];
    var countEl = document.getElementById('cmdCount');
    var filters = document.querySelectorAll('.filter-btn');
    var activeFilter = 'all';

    function updateCount() {
        var visible = cards.filter(function(c) { return !c.classList.contains('hidden'); }).length;
        if (countEl) countEl.textContent = visible;
    }

    function applyFilters() {
        var query = search ? search.value.toLowerCase().trim() : '';
        cards.forEach(function(card) {
            var code = (card.querySelector('.cmd-card-code') || {}).textContent || '';
            var desc = (card.querySelector('.cmd-card-desc') || {}).textContent || '';
            var cat  = card.getAttribute('data-cat') || '';

            var matchFilter = activeFilter === 'all' || cat.includes(activeFilter);
            var matchSearch = !query || code.toLowerCase().includes(query) || desc.toLowerCase().includes(query);

            card.classList.toggle('hidden', !(matchFilter && matchSearch));
        });
        updateCount();
    }

    if (search) {
        search.addEventListener('input', applyFilters);
    }

    filters.forEach(function(btn) {
        btn.addEventListener('click', function() {
            filters.forEach(function(b) { b.classList.remove('active'); });
            this.classList.add('active');
            activeFilter = this.getAttribute('data-filter');
            applyFilters();
        });
    });

    // Click-to-copy command
    cards.forEach(function(card) {
        card.addEventListener('click', function() {
            var code = (card.querySelector('.cmd-card-code') || {}).textContent;
            if (!code) return;
            navigator.clipboard.writeText(code).then(function() {
                var el = card.querySelector('.cmd-card-code');
                var orig = el.textContent;
                el.textContent = '✓ Copied!';
                el.style.color = '#57F287';
                setTimeout(function() {
                    el.textContent = orig;
                    el.style.color = '';
                }, 1400);
            });
        });
        card.title = 'Click to copy command';
    });

    updateCount();
});