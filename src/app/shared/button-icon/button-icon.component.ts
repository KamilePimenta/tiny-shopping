import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button-icon',
  standalone: true,
  imports: [NgClass],
  templateUrl: './button-icon.component.html',
  styleUrl: './button-icon.component.scss'
})
export class ButtonIconComponent {
  @Input() customId: string = '';
  @Input() text: string = '';
  @Input() isLoading: boolean = false;
  @Input() isDisabled: boolean = false;
  @Input() mode: 'primary' | 'secondary' | 'cancel' = 'primary';
  @Output() clickEvent: EventEmitter<void> = new EventEmitter();
}
