fetch("https://api.chucknorris.io/jokes/random")
    .then(response => response.json())
    .then(data => {
        console.log("Random Chuck Norris Joke:");
        console.log(data.value);
    })
    .catch(error => console.error("Error:", error));