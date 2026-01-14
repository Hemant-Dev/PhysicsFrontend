import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PhysicsCanvasComponent } from './Components/physics-canvas/physics-canvas.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PhysicsCanvasComponent],
  template: `
    <app-physics-canvas></app-physics-canvas>
    <router-outlet />
  `,
})
export class AppComponent {
  title = 'PhysicsFrontend';
}
