document.addEventListener('DOMContentLoaded', function() {
    // Generate uptime blocks (90 days)
    function makeBlocks(containerId, downChance) {
        var container = document.getElementById(containerId);
        if (!container) return;
        for (var i = 0; i < 90; i++) {
            var block = document.createElement('div');
            block.className = 'uptime-block';
            var rand = Math.random();
            if (rand < downChance) block.classList.add('down');
            else if (rand < downChance * 2) block.classList.add('partial');
            block.title = 'Day ' + (90 - i) + ' ago';
            container.appendChild(block);
        }
    }

    makeBlocks('botBlocks', 0.005);
    makeBlocks('apiBlocks', 0.008);
    makeBlocks('cmdBlocks', 0.002);
    makeBlocks('dbBlocks',  0.004);
    makeBlocks('webBlocks', 0.001);

    // Simulate live latency
    function fakePing() {
        return Math.floor(Math.random() * 40 + 30);
    }

    function updateLatency() {
        var ping = fakePing();
        var botEl   = document.getElementById('botLatency');
        var apiEl   = document.getElementById('apiLatency');
        var liveEl  = document.getElementById('liveLatency');
        if (botEl)  botEl.textContent  = ping + 'ms';
        if (apiEl)  apiEl.textContent  = (ping + Math.floor(Math.random()*20+5)) + 'ms';
        if (liveEl) liveEl.innerHTML   = ping + '<span style="font-size:1rem">ms</span>';
    }

    updateLatency();
    setInterval(updateLatency, 5000);
});