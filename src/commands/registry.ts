import { exitCommand } from "./exit_command.js"
import { helpCommand } from "./help_command.js"
import { type CLICommand } from "src/state.js"
import { mapCommand } from "./map_command.js"
import { mapbCommand } from "./mapb_command.js"
import { exploreCommand } from "./explore_command.js"
import { catchCommand } from "./catch_command.js"
import { inspectCommand } from "./inspect_command.js"
import { pokedexCommand } from "./pokedex_command.js"

export function getCommands(): Record<string,CLICommand> {
    return {
        exit: {
            name :'exit',
            description : 'exit the program',
            callback : exitCommand
        },
        help : {
            name : 'help',
            description : 'guide user to use the repl',
            callback : helpCommand
        },
        map: {
            name : 'map',
            description: 'Show 20 pokemon locations area. \n     Run map command repetitively to get next 20 locations.',
            callback : mapCommand
        },
        mapb: {
            name: 'mapb',
            description : 'Show the previous 20 location area.',
            callback : mapbCommand
        },
        explore : {
            name : 'explore',
            description : 'Explore the area and find out what pokemons can you encounter in that area.',
            callback : exploreCommand
        },
        catch : {
            name :'catch',
            description : 'Catch your dream pokemon.',
            callback : catchCommand
        },
        inspect : {
            name : 'inspect',
            description : 'Check pokemon details that you have caught.',
            callback : inspectCommand
        },
        pokedex: {
            name : 'pokedex',
            description : 'Check your pokedex.',
            callback : pokedexCommand
        }
    }
}
