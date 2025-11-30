const form = document.getElementById('searchForm');
const queryInput = document.getElementById('query');

form.addEventListener('submit', function (event) {
    event.preventDefault(); // stop form from loading the API page

    const value_from_input = queryInput.value.trim();

    if (value_from_input === "") {
        console.log("Please enter a TV series name.");
        return;
    }

    const url = `https://api.tvmaze.com/search/shows?q=${value_from_input}`;
    console.log("Fetching:", url);

    fetch(url)
        .then(response => response.json())
        .then(result => {
            console.clear();
            console.log("Search results for:", value_from_input);
            console.log(result); // FULL JSON printed to console
        })
        .catch(error => console.error("Error:", error));
});