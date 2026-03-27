import { Cache } from "./pokecache.js";

const pokeCache = new Cache(600000)

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}


  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const fullURL = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area`

    const cachedData = pokeCache.get(fullURL)

    if(cachedData) {
      return cachedData.val
    }

     try {
        const res = await fetch(fullURL)
        const data = await res.json()

        pokeCache.add(fullURL,data)

        return data
     } catch(err) {
         console.error(err)
         throw new Error('Cannot get pokemon area locations.')
     }
  }

  async fetchPokemonsInLocation(location : string) : Promise<string[]> {
    const fullURL = `https://pokeapi.co/api/v2/location-area/${location}`

    const cachedData = pokeCache.get(fullURL)

    if(cachedData) {
      return cachedData.val
    }

     try {
        const res = await fetch(fullURL)
        const data : CityDetails = await res.json()
        const pokemonEncounters = data.pokemon_encounters.map(pokemon => pokemon.pokemon.name)

        pokeCache.add(fullURL,pokemonEncounters)

        return pokemonEncounters
     } catch(err) {
         console.error(err)
         throw new Error('Cannot get pokemons in given area.')
     }
  }

  async getPokemonDetails(pokemonname : string) : Promise<Pokemon> {
    const fullURL = `https://pokeapi.co/api/v2/pokemon/${pokemonname}`

    const cachedData = pokeCache.get(fullURL)

    if(cachedData) {
      return cachedData.val
    }

     try {
        const res = await fetch(fullURL)
        const data : Pokemon = await res.json()

        pokeCache.add(fullURL,data)

        return data
     } catch(err) {
         console.error(err)
         throw new Error('Cannot get pokemon details.')
     }
  }


}

export type ShallowLocations = {
  count : number,
  next : string,
  previous : string,
  results : Array<Location>
};

export type Location = {
  // add properties here
  name :string,
  url : string
};

export type CityDetails = {
  encounter_method_rates : any[],
  game_index : number,
  id: number,
  location : Location,
  name : string,
  names : any[],
  pokemon_encounters : EncounteredPokemon[]
}

export type EncounteredPokemon = {
  pokemon : {
    name : string,
    url : string
  },
  version_details : any[]
}

export type Pokemon = {
  abilities : any[],
  base_experience : number,
  cries : {},
  forms : any[],
  game_indices : any[],
  height : number,
  held_items : any[],
  id : number,
  is_default : boolean,
  location_area_encounters : string,
  moves : any[],
  name : string,
  order : number,
  past_abilities : any[],
  past_stats : any[],
  past_types : any[],
  species : {},
  sprites : {},
  stats : any[],
  types : any[],
  weight : number
}
