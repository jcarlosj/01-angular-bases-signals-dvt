import { Component, signal, WritableSignal } from '@angular/core';

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  selector: 'app-dragonball',
  imports: [],
  templateUrl: './dragonball.html',
  styleUrl: './dragonball.css'
})
export class Dragonball {
  public characters: WritableSignal<Character[]> = signal<Character[]>([
    { id: 1, name: 'Goku', power: 2500 },
    { id: 2, name: 'Vegeta', power: 1400 },
    { id: 3, name: 'Piccolo', power: 1300 }
  ]);
}
