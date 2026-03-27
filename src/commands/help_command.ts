import { getCommands } from "./registry.js"

const commands = getCommands()

export async function helpCommand() {
    console.log('Welcome to the Pokedex!')
    console.log('Usage: \n')
    // console.log(`help: ${commands.help.description}`)
    // console.log(`exit: ${commands.exit.description}`)
    // console.log(`map: ${commands.map.description}`)
    // console.log(`mapb: ${commands.mapb.description}`)

    for (const [key, value] of Object.entries(commands)) {
        console.log(`${key}: ${value.description}`);
    }
}
