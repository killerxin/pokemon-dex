/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Centered helper to resolve accurate, high-quality images for Pokémon.
 * Specifically maps Zygarde's various form IDs to stable official artwork from Pokémon Database
 * since some forms are not standard playable Pokémon (like Zygarde Core or Cell) and lack PokeAPI sprites,
 * or have wrong IDs.
 */
export function getPokemonImageUrl(id: number, isShiny: boolean = false, isCustom: boolean = false): string {
  if (isCustom) {
    return 'https://img.icons8.com/color/180/egg-pokemon.png';
  }

  // Zygarde Core (10115) & Cell (10116) special overrides since they are not standard species in PokeAPI
  if (id === 10115) {
    return 'https://img.pokemondb.net/artwork/large/zygarde-core.jpg';
  }
  if (id === 10116) {
    return 'https://img.pokemondb.net/artwork/large/zygarde-cell.jpg';
  }

  // Mega Sableye (10066) official artwork override
  if (id === 10066) {
    return 'https://img.pokemondb.net/artwork/large/sableye-mega.jpg';
  }

  // Tatsugiri Curly Mega (10322) and Tatsugiri Droopy Mega (10323) do not have official-artwork in PokeAPI, use standard sprites
  if (id === 10322 || id === 10323) {
    return `https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/${isShiny ? 'shiny/' : ''}${id}.png`;
  }

  // Mega Meowstic Female (10326) is completely missing from PokeAPI's assets, fallback to Meowstic Female (10025)
  if (id === 10326) {
    return `https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/other/official-artwork/${isShiny ? 'shiny/' : ''}10025.png`;
  }

  // All forms including Zygarde's other forms (10%, 50%, Complete, Mega)
  // are fully supported in PokeAPI's high-quality transparent PNG official artwork repository,
  // for both normal and shiny variants.
  return `https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/other/official-artwork/${isShiny ? 'shiny/' : ''}${id}.png`;
}
