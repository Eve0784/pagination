console.log('pagination');
const fetcher = new DataFetcher();

fetcher.getData().then(displayPokemon);

function displayPokemon(pokeArray) {
    const container = document.getElementById('pokemon-container');
    container.innerHTML = '';
    for (const pokemon of pokeArray) {
        const pokeP = document.createElement('p');
        pokeP.appendChild(document.createTextNode(pokemon.name));
        container.appendChild(pokeP);
    }
}
//---------------------------si aggiunge l'azione ai bottoni-------------------------//

const previousBtn = document.getElementById('previous-btn');
previousBtn.addEventListener('click', previousBtnClicked);
function previousBtnClicked() {
    fetcher.previousPage().then(displayPokemon);
}

const nextBtn = document.getElementById('next-btn');
nextBtn.addEventListener('click', nextBtnClicked);
function nextBtnClicked() {
    fetcher.nextPage().then(displayPokemon);
}