import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { BallDto } from '../Models/ball-dto';

@Injectable({
  providedIn: 'root',
})
export class PhysicsService {
  private connection: signalR.HubConnection;
  public latestFrame: BallDto[] = [];
  // A raw reference for the high-speed loop to access without overhead
  constructor() {
    this.connection = new signalR.HubConnectionBuilder()
      .withUrl('http://localhost:5000/physicsHub')
      .build();
    this.connection.on('UpdateFrame', (frame: { balls: BallDto[] }) => {
      this.latestFrame = frame.balls;
    });
    this.connection
      .start()
      .catch((error) => console.error('SignalR connection failed: ', error));
  }
}
