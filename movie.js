const CLE = "603fd583";
const id = new URLSearchParams(location.search).get("id");
const conteneur = document.getElementById("film");

function dateFr(texte) {
    if (!texte || texte === "N/A") return "Non disponible";
    const mois = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const [jour, m, annee] = texte.split(" ");
    const numero = String(mois.indexOf(m) + 1).padStart(2, "0");
    return `${jour.padStart(2, "0")}/${numero}/${annee}`;
}


function creer(balise, texte) {
    const element = document.createElement(balise);
    element.textContent = texte;
    return element;
}


function ligne(libelle, valeur) {
    const p = document.createElement("p");
    const gras = creer("b", libelle + " : ");
    p.append(gras, valeur);
    return p;
}

async function afficher() {
    const reponse = await fetch(`https://www.omdbapi.com/?apikey=${CLE}&i=${id}&plot=full`);
    const film = await reponse.json();

    const image = document.createElement("img");
    image.src = film.Poster;
    image.alt = film.Title;

    const liste = document.createElement("ul");
    for (const note of film.Ratings) {
        liste.append(creer("li", note.Source + " : " + note.Value));
    }

    conteneur.innerHTML = "";
    conteneur.append(
        image,
        creer("h1", film.Title),
        ligne("Genre", film.Genre),
        ligne("Acteurs", film.Actors),
        ligne("Sortie DVD", dateFr(film.DVD)),
        creer("p", film.Plot),
        liste
    );
}

afficher();