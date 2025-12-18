import { Component, inject } from '@angular/core';
import { CountryService } from '../../services/country.service';
import { CountryList } from "../../components/country-list/country-list.component";

@Component({
  selector: 'by-region-page',
  imports: [CountryList],
  templateUrl: './by-region-page.html',
})
export class ByRegionPageComponent {

  countryService = inject(CountryService)
  
}
