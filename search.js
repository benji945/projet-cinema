const CLE = "603fd583";
const champ = document.getElementById("recherche");
const liste = document.getElementById("films");
const bouton = document.getElementById("plus");
let page = 1;
let texte = "avengers";

async function charger() {
    const reponse = await fetch(`https://www.omdbapi.com/?apikey=${CLE}&s=${texte}&type=movie&page=${page}`);
    const data = await reponse.json();
    if (data.Response === "False") {
        bouton.hidden = true;
        return;
    }
    for (const film of data.Search) {
        const carte = document.createElement("div");
        carte.className = "card";

        const image = document.createElement("img");
        image.src = film.Poster;
        image.alt = film.Title;

        const titre = document.createElement("h3");
        titre.textContent = film.Title;

        const lien = document.createElement("a");
        lien.href = "movie.html?id=" + film.imdbID;
        lien.textContent = "En savoir plus";

        carte.append(image, titre, lien);
        liste.append(carte);
    }
    bouton.hidden = false;
    page++;
}

champ.addEventListener("input", () => {
    texte = champ.value.trim();
    page = 1;
    liste.innerHTML = "";
    bouton.hidden = true;
    if (texte.length >= 2) charger();
});

bouton.addEventListener("click", charger);