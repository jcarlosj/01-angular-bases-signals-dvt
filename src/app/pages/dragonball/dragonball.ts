import { Component, computed, signal, WritableSignal } from '@angular/core';
import { NgClass } from '@angular/common';

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  selector: 'app-dragonball',
  imports: [NgClass],
  templateUrl: './dragonball.html',
  styleUrl: './dragonball.css'
})
export class Dragonball {
  public characters: WritableSignal<Character[]> = signal<Character[]>([
    { id: 1, name: 'Goku', power: 2500 },
    { id: 2, name: 'Vegeta', power: 1500 },
    { id: 3, name: 'Piccolo', power: 1300 }
  ]);

  public powerAverage ( power: number ) {
    return {
      'text-danger': power > 2000,
      'text-warning': power <= 2000 && power >= 1500,
      'text-primary': power < 1500
    };
  }
}
