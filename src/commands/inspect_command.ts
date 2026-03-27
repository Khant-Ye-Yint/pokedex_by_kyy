import { State } from "src/state.js";

export async function inspectCommand(state : State, ...args : string[]) {

    const pokemonName = args[1]
    const pokemon = state.pokedex[pokemonName]

    if(!pokemon) {
        console.log(`you have not caught that pokemon`)
        state.readline.prompt()
        return
    }

    console.log(`Name: ${pokemon.name}`)
    console.log(`Height: ${pokemon.height}`)
    console.log(`Weight: ${pokemon.weight}`)
    console.log('Stats:')
    pokemon.stats.map(stat => console.log(`  -${stat.stat.name}: ${stat.base_stat}`))
    console.log('Types:')
    pokemon.types.map(type => console.log(`  - ${type.type.name}`))
}
