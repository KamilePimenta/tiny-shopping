import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [NgClass],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent {

  @Input() customId: string = '';
  @Input() text: string = '';
  @Input() isLoading: boolean = false;
  @Input() isDisabled: boolean = false;
  @Input() mode: 'primary' | 'secondary' | 'cancel' = 'primary';
  @Output() clickEvent: EventEmitter<void> = new EventEmitter();

}
