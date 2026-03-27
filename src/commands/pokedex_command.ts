import { State } from "src/state.js";

export async function pokedexCommand(state : State,) {
    console.log('Your Pokedex:')
    for(const [key] of Object.entries(state.pokedex)) {
        console.log(` - ${key}`)
    }
}
