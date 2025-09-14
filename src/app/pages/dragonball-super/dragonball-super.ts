import { NgClass } from '@angular/common';
import { Component, computed, inject, signal, WritableSignal } from '@angular/core';
import { CharacterList } from "../../components/dragonballsuper/character-list/character-list";
import { Character } from '../../interfaces/character.interface';
import { CharacterForm } from "../../components/dragonballsuper/character-form/character-form";
import { DragonballSuperService } from '../../services/dragonball-super.service';


@Component({
  selector: 'app-dragonball-super',
  templateUrl: './dragonball-super.html',
  styleUrl: './dragonball-super.css',
  imports: [CharacterList, CharacterForm]
})
export class DragonballSuper {
  public dragonballSuperService = inject( DragonballSuperService );
  // constructor( private dragonballService: dragonballSuperService ) {}

  public addCharacter( newCharacter: Character ) {
    this.dragonballSuperService.addCharacter( newCharacter );
  }

}
