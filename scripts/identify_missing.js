import fs from 'fs';

async function checkMissing() {
    try {
        const response = await fetch('https://api.spacexdata.com/v4/launches');
        const data = await response.json();
        const missing = data.filter(l => !l.links.patch.small && !l.links.patch.large);

        console.log(`Total missions: ${data.length}`);
        console.log(`Missions without patches: ${missing.length}`);

        console.log('\n--- Missing Patch Missions (Top 20 newer) ---');
        missing.reverse().slice(0, 20).forEach(l => {
            console.log(`- ${l.name} (${new Date(l.date_utc).toISOString().split('T')[0]})`);
        });
    } catch (e) {
        console.error(e);
    }
}

checkMissing();
