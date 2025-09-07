import { UpperCasePipe } from "@angular/common";
import { Component, computed, signal, WritableSignal } from "@angular/core";

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrls: ['./hero.css'],
  imports: [UpperCasePipe]
})
export class Hero {
  public title: WritableSignal<string> = signal( 'Hero Page' );
  public name: WritableSignal<string> = signal( 'Ironman' );
  public age: WritableSignal<number> = signal( 33 );

  changeHero() {
    this.name.set('Spiderman');
    this.age.set(22);
  }

  changeAge() {
    this.age.set( 60 );
  }

  public capitalizedName = computed( () => {
    return this.name().toUpperCase();
  });

  // Computed property similar to a getter
  public description = computed( () => {
    return `${ this.name() } - ${ this.age() }`;
  });

  resetForm() {
    this.name.set('Ironman');
    this.age.set(45);
  }

}
