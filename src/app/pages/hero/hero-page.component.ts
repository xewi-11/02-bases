import { Component, computed, signal } from "@angular/core";
import { UpperCasePipe } from "@angular/common";
@Component({
    templateUrl:'./hero-page.component.html',
    styleUrls: ['./hero-page.component.css'],
    imports:[UpperCasePipe]
})
export default  class HeroPageComponent {
    name=signal('Iroman');
    age=signal(45);

    herodescription=computed(()=>{
        const descripcion=`${this.name()} - ${this.age()}`;
        return descripcion;
    })

    capitalizedName=computed(()=>{
        return this.name().toUpperCase();
    })

    getHeroDescripcion(){
        return `${this.name()} - ${this.age()}`;;
    } 

    changeHero(){
        this.name.set('Spiderman');
        this.age.set(22);
    }
    resetForm(){
        this.name.set('Iroman');
        this.age.set(45);
    }
    changeAge(){
        this.age.set(60);
    }
}