
async function checkRockets() {
    try {
        const response = await fetch('https://api.spacexdata.com/v4/rockets');
        const data = await response.json();
        console.log('Available Rockets:');
        data.forEach(r => console.log(`- ${r.name} (ID: ${r.id})`));

        console.log('\nChecking logic...');
        const starshipId = data.find(r => r.name === 'Starship')?.id;
        console.log('Starship ID:', starshipId);
    } catch (e) { console.error(e); }
}
checkRockets();
