import { Injectable, signal, WritableSignal } from '@angular/core';
import { Character } from '../interfaces/character.interface';

@Injectable({
  providedIn: 'root'
})
export class DragonballSuperService {
  public characters: WritableSignal<Character[]> = signal<Character[]>([
    { id: 1, name: 'Goku', power: 2500 },
    { id: 2, name: 'Vegeta', power: 1500 },
    { id: 3, name: 'Piccolo', power: 1300 },
  //   { id: 4, name: 'Yamcha', power: 700 },
  //   { id: 5, name: 'Krillin', power: 600 },
  ]);

  public addCharacter( newCharacter: Character ) {
    this.characters.update( list => [ ...list, newCharacter ]);
  }
}
