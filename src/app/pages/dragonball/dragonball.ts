import { NgClass } from '@angular/common';
import { Component, computed, signal, WritableSignal } from '@angular/core';

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  selector: 'app-dragonball',
  templateUrl: './dragonball.html',
  styleUrl: './dragonball.css',
  imports: [NgClass]
})
export class Dragonball {
  public characters: WritableSignal<Character[]> = signal<Character[]>([
    { id: 1, name: 'Goku', power: 2500 },
    { id: 2, name: 'Vegeta', power: 1500 },
    { id: 3, name: 'Piccolo', power: 1300 },
    { id: 4, name: 'Yamcha', power: 700 },
    { id: 5, name: 'Krillin', power: 600 },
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
}
