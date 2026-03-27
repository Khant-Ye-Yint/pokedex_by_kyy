import { State } from "src/state.js";

export async function catchCommand(state : State, ...args : string[]) {

    const pokemonName = args[1]

    console.log(`Throwing a Pokeball at ${pokemonName}...`)

    // const pokemons = await state.pokeApi.fetchPokemonsInLocation(locationName)
    const pokemonDetails = await state.pokeApi.getPokemonDetails(pokemonName)
    const random_number = Math.floor(Math.random() * 700 - 36 + 1) + 36;

    if(random_number > pokemonDetails.base_experience) {
        console.log(`${pokemonName} was caught!`)
        console.log('You may now inspect it with the inspect command.')
        state.pokedex[pokemonName] = pokemonDetails
    } else {
        console.log(`${pokemonName} escaped!`)
    }


    // pokemons.map(pokemon => console.log(pokemon))

}
