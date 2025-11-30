const form = document.getElementById('searchForm');
const queryInput = document.getElementById('query');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const searchTerm = queryInput.value.trim();

    if (searchTerm === "") {
        console.log("Please type a TV series name.");
        return;
    }
    const url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(searchTerm)}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.clear();
            console.log("Search term:", searchTerm);
            console.log("Raw JSON result:", data);
            data.forEach((item, index) => {
                console.log(`\nResult ${index + 1}`);
                console.log("Name:", item.show.name);
                console.log("URL:", item.show.url);
            });
        })
        .catch(error => {
            console.error("Error fetching data:", error);
        });
});