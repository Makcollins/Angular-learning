import { Injectable } from '@angular/core';
import { HousingLocations } from './housing-location';

@Injectable({
  providedIn: 'root',
})
export class Housing {
  url = 'http://localhost:3000/locations';

  constructor(){}

  async getAllHousingLocations() : Promise<HousingLocations []>{
    const data = await fetch(this.url);
    return await data.json() ?? [];
  }

  async getHousingLocationById(id: number) : Promise<HousingLocations | undefined>{
    const data = await fetch(`${this.url}/${id}`);
    return await data.json()?? [];
  }

  submitApplication(firstName : string, lastName : string, email: string){
    console.log(firstName, lastName, email)
  }
}
