const pokemonName = document.querySelector('.pokemon_name')
const pokemonNumber = document.querySelector('.pokemon_number')
const pokemonImage = document.querySelector('.pokemon_image')

const form = document.querySelector('.form')
const input = document.querySelector('.searchPokes')
const buttonPrev = document.querySelector('.prev')
const buttonNext = document.querySelector('.next')

let searchPokemon = 1;

const fetchPokemon  = async (pokemon) => {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
    if(response.status === 200){
        const data = await response.json();
        return data;
    }
}

const renderPokemon = async (pokemon) => {
    
    pokemonName.innerHTML = 'Loading...'
    pokemonNumber.innerHTML = ''

    const data = await fetchPokemon(pokemon);
    if(data) {
        pokemonName.innerHTML = data.name;
        pokemonNumber.innerHTML = data.id
        pokemonImage.src = data['sprites']['versions']['generation-v']['black-white']['animated']['front_default']
        input.value = ''
        searchPokemon = data.id
    }else{
        pokemonName.innerHTML = 'Not Found'
        pokemonNumber.innerHTML = ''
        pokemonImage.src = ''
    }
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    renderPokemon(input.value.toLowerCase())
})

buttonPrev.addEventListener('click', () => {
    if(searchPokemon > 1)
        searchPokemon -= 1;
    renderPokemon(searchPokemon)
})

buttonNext.addEventListener('click', () => {
    searchPokemon += 1;
    renderPokemon(searchPokemon )
});
renderPokemon(searchPokemon)