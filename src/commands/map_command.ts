import { ShallowLocations } from "src/pokeapi.js";
import { State } from "src/state.js";

export async function mapCommand(state : State) {
    let data : ShallowLocations

    if(state.nextLocationsURL) {
          data = await state.pokeApi.fetchLocations(state.nextLocationsURL)

    } else {
         data = await state.pokeApi.fetchLocations()
    }

    data.results.map(area => console.log(area.name))
    state.nextLocationsURL = data.next
    state.previousLocationURL = data.previous
}
