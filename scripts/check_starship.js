
async function checkStarship() {
    try {
        const response = await fetch('https://api.spacexdata.com/v4/launches');
        const data = await response.json();

        // Check for ANY mention of Starship in name or details, or rocket ID if necessary
        const starships = data.filter(l =>
            l.name.toLowerCase().includes('starship') ||
            (l.details && l.details.toLowerCase().includes('starship'))
        );

        console.log(`Found ${starships.length} Starship related launches:`);
        starships.forEach(l => console.log(`- ${l.name}`));
    } catch (e) { console.error(e); }
}
checkStarship();
