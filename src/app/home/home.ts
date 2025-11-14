import { Component, inject } from '@angular/core';
import { HousingLocations } from '../housing-location';
import { Housing } from '../housing';
import { HousingLocation } from '../housing-location/housing-location';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule, HousingLocation],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  housingLocationList: HousingLocations [] = [];
  housingService : Housing = inject(Housing);

  filteredLoactionList: HousingLocations[] = [];

  constructor () {
    this.housingService.getAllHousingLocations().then((housingLocationList) => {
      this.housingLocationList = housingLocationList;
      this.filteredLoactionList = housingLocationList;
    });
  }

  filterResults(text: string){
    if(!text) {this.filteredLoactionList = this.housingLocationList;}

    this.filteredLoactionList = this.housingLocationList.filter(
      housingLocation => housingLocation?.city.toLowerCase().includes(text.toLowerCase())
    )

  }
}
