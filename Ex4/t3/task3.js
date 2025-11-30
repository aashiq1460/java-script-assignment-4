const form = document.getElementById("searchForm");
const queryInput = document.getElementById("query");
const resultsDiv = document.getElementById("results");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const value = queryInput.value.trim();
    if (value === "") return;

    const url = `https://api.tvmaze.com/search/shows?q=${value}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            resultsDiv.innerHTML = ""; // clear old results

            data.forEach(tvShow => {
                const show = tvShow.show;

                // Create <article>
                const article = document.createElement("article");

                // h2: Name
                const title = document.createElement("h2");
                title.textContent = show.name;
                article.appendChild(title);

                // a: Link with target="_blank"
                const link = document.createElement("a");
                link.href = show.url;
                link.target = "_blank";
                link.textContent = "Show Details";
                article.appendChild(link);

                // img: with fallback image if missing
                const img = document.createElement("img");
                img.src = show.image?.medium
                    ? show.image.medium
                    : "https://placehold.co/210x295?text=Not%20Found";
                img.alt = show.name;
                article.appendChild(img);

                // p: Summary (HTML already included)
                const summary = document.createElement("p");
                summary.innerHTML = show.summary || "No summary available.";
                article.appendChild(summary);

                // Add article to page
                resultsDiv.appendChild(article);
            });
        })
        .catch(error => console.error(error));
});