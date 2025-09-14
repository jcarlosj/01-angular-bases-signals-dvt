import { NgClass } from '@angular/common';
import { Component, computed, signal, WritableSignal } from '@angular/core';
import { CharacterList } from "../../components/dragonball/character-list/character-list";
import { Character } from '../../interfaces/character.interface';


@Component({
  selector: 'app-dragonball-super',
  templateUrl: './dragonball-super.html',
  styleUrl: './dragonball-super.css',
  imports: [CharacterList]
})
export class DragonballSuper {
  public name: WritableSignal<string> = signal( '' );
  public power: WritableSignal<number> = signal( 0 );

  public characters: WritableSignal<Character[]> = signal<Character[]>([
    { id: 1, name: 'Goku', power: 2500 },
    // { id: 2, name: 'Vegeta', power: 1500 },
    // { id: 3, name: 'Piccolo', power: 1300 },
    // { id: 4, name: 'Yamcha', power: 700 },
    // { id: 5, name: 'Krillin', power: 600 },
  ]);

  // public powerAverageClass = ( power: number ) => {
  //   return ( power >= 2000 )
  //     ? 'text-danger'
  //     : ( power <= 2000 && power >= 1500 )
  //       ? 'text-warning'
  //       : 'text-primary';
  // }

  // Alternative using computed
  public powerAverageClasesComputed = computed(() => {
    return this.characters().map( character => {
      const power = character.power;

      return power >= 2000
        ? 'text-danger'
        : (power <= 2000 && power >= 1500)
          ? 'text-warning'
          : 'text-primary';
    });
  });

  public addCharacter() {
    // console.log( this.name(), this.power() );

    if( !this.name() || !this.power() || this.power() <= 0 ) {
      return;
    }

    const newCharacter: Character = {
      id: this.characters().length + 1,
      name: this.name(),
      power: this.power()
    }

    this.characters.update( list => [ ...list, newCharacter ]);
    this.resetFields();
  }

  private resetFields() {
    this.name.set( '' );
    this.power.set( 0 );
  }

}
