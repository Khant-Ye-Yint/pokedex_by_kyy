import { ShallowLocations } from "src/pokeapi.js";
import { State } from "src/state.js";

export async function mapbCommand(state : State) {
    let data : ShallowLocations

    if(state.previousLocationURL) {
          data = await state.pokeApi.fetchLocations(state.previousLocationURL)

    } else {
        console.log("There is no previous locations.")
         console.log('Run "map" command to see the pokemon area locations.')
         state.readline.prompt()
         return
    }

    data.results.map(area => console.log(area.name))
    state.nextLocationsURL = data.next
    state.previousLocationURL = data.previous
}
