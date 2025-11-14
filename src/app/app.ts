import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from './user';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 public topics = ['Angular','React', 'Vue'];

 userModel = new User('Collins', 'mak@gmail.com', 254745083702, '', 'morning', true);
}
