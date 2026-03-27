import { State } from "src/state.js"

export async function exitCommand({readline} : State) {
    console.log('Closing the Pokedex... Goodbye!')
    readline.close()
    process.exit(0)
}
