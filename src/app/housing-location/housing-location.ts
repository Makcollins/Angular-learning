import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HousingLocations } from '../housing-location';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-housing-location',
  imports: [CommonModule, RouterLink],
  templateUrl: './housing-location.html',
  styleUrl: './housing-location.css',
})
export class HousingLocation {
  @Input() housingLocation! : HousingLocations;
}
