import { Component, computed, signal } from '@angular/core';
import { NgClass } from '@angular/common';

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  selector: 'app-dragonball',
  templateUrl: './dragonball-page-component.html',
  imports: [NgClass],
})
export class DragonballPageComponent {
  name = signal('Gohan');
  power = signal(1000);

  characters = signal<Character[]>([
    {
      id: 1,
      name: 'Goku',
      power: 9001,
    }
    
  ]);
  addCharacter() {
    console.log(this.name(), this.power());
    if (this.name() === '' || this.power() <= 0) return;

    const newCharacter: Character = {
      id: this.characters().length + 1,
      name: this.name(),
      power: this.power(),
    };

    this.characters.update((list) => [...list, newCharacter]); 
    this.resetFields();
  }
  resetFields(){
    this.name.set('');
    this.power.set(0);
  }
}
