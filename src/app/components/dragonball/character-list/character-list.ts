import { Component, input } from '@angular/core';

import type { Character } from '../../../interfaces/character.interface';   // Es opcional usar type, pero es buena práctica para interfaces y tipos

@Component({
  selector: 'dragonball-character-list',
  templateUrl: './character-list.html'
})
export class CharacterList {
  public listName = input<string>('Lista');
  public characters = input.required<Character[]>();
}
