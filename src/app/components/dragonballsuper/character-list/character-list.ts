import { Component, computed, input } from '@angular/core';

import type { Character } from '../../../interfaces/character.interface';
import { NgClass } from '@angular/common';

@Component({
  selector: 'dragonball-character-list',
  templateUrl: './character-list.html',
  imports: [NgClass]
})
export class CharacterList {
  public listName = input<string>('List');
  public characters = input.required<Character[]>();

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
}
