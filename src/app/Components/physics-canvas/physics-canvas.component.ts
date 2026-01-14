import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  NgZone,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { PhysicsService } from '../../Services/physics.service';

@Component({
  selector: 'app-physics-canvas',
  standalone: true,
  imports: [],
  template: `
    <div class="container">
      <canvas #physicsCanvas width="800" height="600"></canvas>
    </div>
  `,
  styles: `
    .container {
      display: flex;
      justify-content: center;
      margin-top: 2rem;
    }
    canvas {
      background: #fafafa;
      border: 2px solid #333;
      border-radius: 8px;
    }
  `,
})
export class PhysicsCanvasComponent implements AfterViewInit, OnDestroy {
  @ViewChild('physicsCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private physicsService = inject(PhysicsService);
  private zone = inject(NgZone);
  private animationId?: number;
  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // IMPORTANT: Run the loop outside of Angular's Zone.js
    // This prevents Angular from running change detection on every frame.
    this.zone.runOutsideAngular(() => {
      const render = () => {
        this.draw(ctx, canvas.width, canvas.height);
        this.animationId = requestAnimationFrame(render);
      };
      this.animationId = requestAnimationFrame(render);
    });
  }
  private draw(ctx: CanvasRenderingContext2D, width: number, height: number) {
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = '#e74c3c';
    const balls = this.physicsService.latestFrame;

    for (const ball of balls) {
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, 2 * Math.PI);
      ctx.fill();
      ctx.closePath();
    }
  }
  ngOnDestroy(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }
}
