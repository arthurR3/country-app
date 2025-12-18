import { Component, inject, input, resource, signal } from '@angular/core';
import { CountryList } from "../../components/country-list/country-list.component";
import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { CountryService } from '../../services/country.service';
import { CountryResponse } from '../../interfaces/country.interface';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'by-capital-page',
  imports: [CountryList, SearchInputComponent],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPageComponent {
  countryService = inject(CountryService)
  query = signal<string>('');
  error = signal<string | null>(null);
  countryResource = resource({
    request: () => ({query: this.query()}),
    loader: async ({request}) => {
      if(!request.query) return []

      return await firstValueFrom(this.countryService.searchByCapital(request.query));
    }
  })

  /* isLoading = signal(false);
  hasError = signal<string | null>(null);
  countries = signal<CountryResponse[]>([]);


  onSearch(query: string) {
    if (!query) return alert('Please enter a capital city to search');
    if (this.isLoading()) return;

    this.isLoading.set(true);
    this.hasError.set(null);

    this.countryService.searchByCapital(query).subscribe({
      next: (countries) => {
        this.isLoading.set(false);
        this.countries.set(countries);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.countries.set([]);
        this.hasError.set(err);
      }
    })
  } */
}
