import { Component, signal } from "@angular/core";

@Component({
  selector: 'app-counter',
  templateUrl: './counter.html',
  styleUrls: ['./counter.css']
})
export class CounterPage {
  public title: string = 'Counter Page';
  public counter: number = 0;
  public counterSignal = signal(0);

  change( value: number ) {
    this.counter += value;
    // this.counterSignal.set( this.counter = this.counter + value );
    this.counterSignal.update( current => current + value );
  }

  reset() {
    this.counter = 0;
    this.counterSignal.set(0);
  }
}
