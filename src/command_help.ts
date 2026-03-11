import type { State } from "./state.js";

export async function commandHelp(state: State, args: string[]): Promise<void> {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:\n");
  for (const command of Object.values(state.commands)) {
    console.log(`${command.name}: ${command.description}`);
  }
  console.log("");
}
