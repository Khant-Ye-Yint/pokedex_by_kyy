import { State } from "./state.js";

export function cleanInput(input: string) : Array<string> {
    const inputArr = input.toLowerCase().trim().split(' ')
    return inputArr
}

export function startREPL(state: State) {
    const {readline,commands} = state
    console.log('Welcome to the Pokedex!')

    readline.prompt()
    readline.on('line', async (line) => {
        if(line.length === 0) {
            readline.prompt()
            return
        }

        const inputs = cleanInput(line)
        const commandName = inputs[0]
        const cmd = commands[commandName]

        if(!cmd) {
            console.log(`Unknown command: "${commandName}". Type "help" for a list of commands.`)
            readline.prompt()
            return
        }

        try {
            await cmd.callback(state,...inputs)
        } catch(err) {
            console.log('Somcthing went wrong.')
            console.error(err)
        }

        readline.prompt()

    })
}
