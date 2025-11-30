const form = document.getElementById("jokeForm");
const input = document.getElementById("query");
const resultsDiv = document.getElementById("results");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const value_from_input = input.value.trim();
    if (value_from_input === "") return;

    const url = `https://api.chucknorris.io/jokes/search?query=${value_from_input}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            resultsDiv.innerHTML = "";

            if (data.result.length === 0) {
                resultsDiv.innerHTML = "<p>No jokes found.</p>";
                return;
            }

            data.result.forEach(jokeObj => {
                const article = document.createElement("article");

                const p = document.createElement("p");
                p.textContent = jokeObj.value;

                article.appendChild(p);
                resultsDiv.appendChild(article);
            });
        })
        .catch(error => console.error(error));
});