import { Component, inject, input, linkedSignal, resource, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';

import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { CountryList } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';

@Component({
  selector: 'by-capital-page',
  imports: [CountryList, SearchInputComponent],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPageComponent {

  countryService = inject(CountryService)
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';

  query = linkedSignal(() => this.queryParam)

  countryResource = rxResource({

    request: () => (
      console.log({ query: this.queryParam }),
      { query: this.query() }
    ),
    loader: ({ request }) => {
      if (!request.query) return of([]);

      this.router.navigate(['country/by-capital'], {
        queryParams: {
          query: request.query
        }
      });
      return this.countryService.searchByCapital(request.query);
    }
  });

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
