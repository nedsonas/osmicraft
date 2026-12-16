(() => {
    const endpoint = 'https://xshhxhziklvxkeropewc.supabase.co/rest/v1/server_status?id=eq.1&select=*';
    const key = 'sb_publishable_HaqsnH3XYuEh79MOw46dnw_4484MkX-';
    const el = id => document.getElementById('ss-' + id);
    const dialog = el('dialog');
    el('open').addEventListener('click', () => dialog.showModal());
    el('close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
    let previousPlayers;
    function render(row, failed = false) {
        const age = row ? Date.now() - Date.parse(row.updated_at) : Infinity;
        const online = !failed && !!row && age < 90000;
        el('dot').className = 'ss-dot ' + (failed || !row ? '' : online ? 'online' : 'offline');
        el('label').textContent = failed || !row ? 'Serverio būsena nežinoma' : online ? `${row.online_count} / ${row.max_players} žaidėjų` : 'Serveris nepasiekiamas';
        el('record').hidden = !row;
        if (row) el('record').textContent = 'Žaidėjų rekordas: ' + row.peak_players;
        const players = online && Array.isArray(row.players) ? row.players : [];
        // Avoid rebuilding identical rows while a player profile is open.
        const signature = JSON.stringify([online, players]);
        if (signature === previousPlayers) return;
        previousPlayers = signature;
        el('players').replaceChildren();
        for (const player of players) {
            const li = document.createElement('li');
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'ss-player-button';
            button.setAttribute('aria-haspopup', 'dialog');
            button.setAttribute('aria-controls', 'lb-profile');
            button.addEventListener('click', () => window.OsmiPlayerProfile.open({
                player_name: player.name,
                player_uuid: player.uuid || player.player_uuid,
                level: player.level
            }, null, null, 'online'));
            const name = document.createElement('span');
            name.textContent = player.name;
            const identity = document.createElement('span');
            identity.className = 'ss-identity';
            const head = document.createElement('img');
            head.className = 'ss-head';
            head.alt = '';
            head.width = 40;
            head.height = 40;
            head.referrerPolicy = 'no-referrer';
            head.src = 'https://mc-heads.net/avatar/' + encodeURIComponent(player.name) + '/40';
            head.addEventListener('error', () => { head.hidden = true; }, {once: true});
            identity.append(head, name);
            button.append(identity);
            if (player.level != null) {
                const level = document.createElement('span');
                level.className = 'ss-level';
                level.textContent = 'Lvl. ' + player.level;
                if (Number(player.level) >= 25) level.style.color = '#ff7777';
                button.append(level);
            }
            li.append(button);
            el('players').append(li);
        }
        if (!players.length) {
            const li = document.createElement('li'); li.textContent = online ? 'Nėra prisijungusių žaidėjų' : 'Serveris nepasiekiamas'; el('players').append(li);
        }
    }
    let last = null;
    async function refresh() {
        try {
            const response = await fetch(endpoint, {headers: {apikey: key}, cache: 'no-store', signal: AbortSignal.timeout(8000)});
            if (!response.ok) throw new Error('HTTP ' + response.status);
            const rows = await response.json();
            last = rows[0] || null;
            render(last);
        } catch { render(last, true); }
        finally { setTimeout(refresh, 10000); }
    }
    refresh();
})();
