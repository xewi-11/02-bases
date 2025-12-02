
import { Component, computed, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { CharacterList } from "../components/dragonball/character-list/character-list";
import { AddCharacterComponent } from "../components/dragonball/draggonballadd-character/add-character";
import { DragonballService } from '../../services/dragonball.service';

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  selector: 'app-dragonball-super',
  templateUrl: './dragonball-super-page-component.html',
  imports: [ CharacterList, AddCharacterComponent],
})
export class DragonballSuperPageComponent {
     

  
  
  public dragonballService=inject(DragonballService);

  // characters = signal<Character[]>([
  //   {
  //     id: 1,
  //     name: 'Goku',
  //     power: 9001,
  //   },
  //   {
  //      id: 2,
  //      name: 'Vegeta',
  //     power: 8500,
  //   },
    
  // ]);
}
