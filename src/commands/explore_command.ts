import { State } from "src/state.js";

export async function exploreCommand(state : State, ...args : string[]) {

    const locationName = args[1]

    console.log(`Exploring ${locationName}...`)

    const pokemons = await state.pokeApi.fetchPokemonsInLocation(locationName)

    pokemons.map(pokemon => console.log(pokemon))

}
