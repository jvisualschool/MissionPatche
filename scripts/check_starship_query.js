
async function checkStarshipLaunches() {
    // Starship ID: 5e9d0d96eda699382d09d1ee
    const response = await fetch('https://api.spacexdata.com/v4/launches/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: { rocket: '5e9d0d96eda699382d09d1ee' },
            options: { limit: 10 }
        })
    });
    const data = await response.json();
    console.log('Starship Launches found by ID:', data.docs.length);
    data.docs.forEach(l => console.log(`- ${l.name}`));
}
checkStarshipLaunches();

