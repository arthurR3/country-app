import { Component, input, signal } from '@angular/core';
import { CountryResponse } from '../../interfaces/country.interface';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'country-list',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './country-list.component.html',
})
export class CountryList {

  countries = input.required<CountryResponse[]>();
  error = input<string | unknown | null>(null);
  isLoading = input<boolean>(false);
  isEmpty = input<boolean>(false);

}
