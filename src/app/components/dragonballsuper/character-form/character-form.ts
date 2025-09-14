import { Component, input, output, signal, WritableSignal } from '@angular/core';
import { Character } from '../../../interfaces/character.interface';

@Component({
  selector: 'dragonball-character-form',
  templateUrl: './character-form.html'
})
export class CharacterForm {
  public formName = input<string>('Form');
  public characters = input.required<Character[]>();

  public name: WritableSignal<string> = signal( '' );
  public power: WritableSignal<number> = signal( 0 );

  public newCharacter = output<Character>();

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

    console.log( newCharacter );

    // this.characters.update( list => [ ...list, newCharacter ]);
    this.newCharacter.emit( newCharacter );
    this.resetFields();
  }

  private resetFields() {
    this.name.set( '' );
    this.power.set( 0 );
  }

}
