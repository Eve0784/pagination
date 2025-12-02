class DataFetcher {
    constructor(limit = 20) {
        this.limit = limit;
        this.offset = 0;
        this.pokemonUrl = 'https://pokeapi.co/api/v2/pokemon?offset=' + this.offset + '&limit=' + this.limit;
    }
    getData() {
       // const pokemonUrl = 'https://pokeapi.co/api/v2/pokemon?offset=' + this.offset + '&limit=' + this.limit;

        return fetch(this.pokemonUrl)
            .then(res => res.json())
            .then((result) => this.prepareData(result))
            .catch(err => console.log(err));
    }
    prepareData(fetcherData) {
        this.nextPageUrl = fetcherData.next;
        this.previousPageUrl = fetcherData.previous;
        return fetcherData.results;
    }
    previousPage() {
        if (this.previousPageUrl) {
            this.pokemonUrl = this.previousPageUrl;
            return this.getData();
            // return fetch(this.previousPageUrl)
            //     .then(res => res.json())
            //     .then((result) => this.prepareData(result))
            //     .catch(err => console.log(err));
        }
    }
    nextPage() {
        if (this.nextPageUrl) {
            this.pokemonUrl = this.nextPageUrl;
            return this.getData();
            // return fetch(this.nextPageUrl)
            //     .then(res => res.json())
            //     .then((result) => this.prepareData(result))
            //     .catch(err => console.log(err));
        }
    }
}