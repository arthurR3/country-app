import { Component, inject, resource, signal } from '@angular/core';
import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { CountryList } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'by-country-page',
  imports: [SearchInputComponent, CountryList],
  templateUrl: './by-country-page.html',
})
export class ByCountryPageComponent {

  countryService = inject(CountryService)

  query = signal<string>('');

  countryResource = resource({
    request: () => ({ query: this.query() }),
    loader: async ({ request }) => {
      if (!request.query) return []

      return await firstValueFrom(this.countryService.searchByCountry(request.query));
    }
  })


}
