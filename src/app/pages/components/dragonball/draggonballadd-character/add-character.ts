import { Component, EventEmitter, OnInit, output, signal } from '@angular/core';
import { Character } from '../../../../interfaces/character.interface';
import { CharacterList } from "../character-list/character-list";

@Component({
    selector: 'app-add-character',
    templateUrl: 'add-character.html',
})

export class AddCharacterComponent  {


name=signal('');
power=signal(0);

 newCharacter=output<Character>();
    
addCharacter() {
 
    if (this.name() === '' || this.power() <= 0) return;

    const newCharacter: Character = {
    id:Math.floor(Math.random()*10000),
      name: this.name(),
      power: this.power(),
    };
     this.newCharacter.emit(newCharacter);
    // this.characters.update((list) => [...list, newCharacter]); 
    this.resetFields();
  }

  resetFields(){
    this.name.set('');
    this.power.set(0);
  }
}