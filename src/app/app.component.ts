import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonComponent } from './shared/button/button.component';
import { StoreComponent } from "./features/store/store.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent, RouterOutlet, StoreComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'tiny-shopping';
}
