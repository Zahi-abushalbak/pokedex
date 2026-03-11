import type { State } from "./state.js";

export async function commandPokedex(state: State, args: string[]): Promise<void> {
  if (Object.keys(state.pokedex).length === 0) {
    console.log("You have not caught any pokemon yet!");
    return;
  }
  console.log("Your Pokedex:");
  for (const pokemonName of Object.keys(state.pokedex)) {
    console.log(` - ${pokemonName}`);
  }
}
