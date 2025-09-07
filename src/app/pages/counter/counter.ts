import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

@Component({
  selector: 'app-counter',
  templateUrl: './counter.html',
  styleUrls: ['./counter.css'],
  changeDetection: ChangeDetectionStrategy.Default    // ← Ignora a Zone.js. Por defecto es ChangeDetectionStrategy.Default que verifica todo el tiempo usando Zone.js.
                                                      //   Si el proyecto ha sido inicializado usando Zoneless, entonces no tiene sentido usar changeDetection: ChangeDetectionStrategy.OnPush, esto solo funcionaria para habilitar Zoneless en un proyecto inicializado como Zone.js
                                                      //   Si el proyecto es grande, puede afectar el rendimiento.
})
export class CounterPage {
  public title: string = 'Counter Page';
  public counter: number = 0;
  public counterSignal = signal(0);
  private intervalId!: any;

  ngOnInit() {
    this.startInterval();
    this.startTemporizator();
  }

  ngOnDestroy() {
    this.stopInterval();
  }

  startInterval() {
    this.intervalId = setInterval( () => {
      this.counter = this.counter + 1;
      this.counterSignal.update( current => current + 1 );    // Cada 3 segundos incrementa el contador en 1, usando signals
      console.log( `Tick ${ this.counter }` );                // Tick number
      console.log( `Tick ${ this.counterSignal }` );          // Tick [Signal number]
    }, 3000);
  }

  startTemporizator() {
    setTimeout( () => {
      this.stopInterval();
      console.log('⏲️ Temporizador finalizado, intervalo detenido, pasado 30 segundos, no se incrementa más el contador');
    }, 30000);
  }

  stopInterval() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      console.log('✅ Intervalo detenido');
    }
  }

  change( value: number ) {
    this.counter += value;
    // this.counterSignal.set( this.counter = this.counter + value );
    this.counterSignal.update( current => current + value );
  }

  reset() {
    this.counter = 0;
    this.counterSignal.set(0);
    this.stopInterval();
  }
}
