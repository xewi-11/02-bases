import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponet } from "./pages/components/shared/navbar/navbar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponet],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('bases');
}
