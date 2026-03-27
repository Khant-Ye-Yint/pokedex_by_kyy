import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands/registry.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type State = {
    readline: Interface,
    commands : Record<string,CLICommand>
    pokeApi : PokeAPI
    pokedex : Record<string,Pokemon>
    nextLocationsURL : string | null
    previousLocationURL : string | null
}

export type CLICommand = {
    name : string,
    description : string,
    callback : (state : State, ...args : string[]) => Promise<void>
}

export function initState() : State {
    const readline  = createInterface({
    input : process.stdin,
    output : process.stdout,
    prompt : "Pokedex > "
})
    const commands = getCommands()

    const pokeApi = new PokeAPI()

    let nextLocationsURL = null
    let previousLocationURL = null

    const pokedex = {}

    return {
        readline,commands,pokeApi,pokedex,nextLocationsURL,previousLocationURL
    }
}
