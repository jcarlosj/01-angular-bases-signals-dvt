import { effect, Injectable, signal, WritableSignal } from '@angular/core';
import { Character } from '../interfaces/character.interface';

// Obtiene todos los valores almacenados en el LocalStorage
const loadFromLocalStorage = () : Character[] => {
  const characters = localStorage.getItem( 'characters' );

  return characters ? JSON.parse( characters ) : [];
}

@Injectable({
  providedIn: 'root'
})
export class DragonballSuperService {
  public characters: WritableSignal<Character[]> = signal<Character[]>( loadFromLocalStorage() );

  // Effect: Operación que se ejecuta al menos una ves. Si usa alguna señal y esta cambia el efecto se vuelve a ejecutar.
  //         Es importante que un efecto haga solo una tarea
  saveToLocalStorage = effect( () => {
    console.log( `Character count: ${ this.characters().length }` );
    localStorage.setItem( 'characters', JSON.stringify( this.characters() ) );    // Guarda los personajes en el LocalStorage
  } );

  public addCharacter( newCharacter: Character ) {
    this.characters.update( list => [ ...list, newCharacter ]);
  }
}
