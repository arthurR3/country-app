import { Component, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';

import { CountryService } from '../../services/country.service';
import { CountryList } from "../../components/country-list/country-list.component";
import { Region } from '../../interfaces/region-type';
import { ActivatedRoute, Router } from '@angular/router';

function validateQueryParam(queryParams: string) {
  const validRegion: Record<string, Region> = {
    africa: 'Africa',
    americas: 'Americas',
    asia: 'Asia',
    europe: 'Europe',
    oceania: 'Oceania',
    antarctic: 'Antarctic'
  };

  return validRegion[queryParams.toLowerCase()] ?? 'Africa';
}


@Component({
  selector: 'by-region-page',
  imports: [CountryList],
  templateUrl: './by-region-page.html',
})
export class ByRegionPageComponent {

  constructor() {
    
  }

  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic'
  ];

  countryService = inject(CountryService)
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  query = signal<string>('');

  queryParam = this.activatedRoute.queryParamMap.subscribe(params => {
    this.query.set(params.get('query') || 'Africa');
  })
  selectedRegion = linkedSignal<Region>(() => validateQueryParam(this.query()));

  countryResource = rxResource({
    request: () => ({ region: this.selectedRegion() }),
    loader: ({ request }) => {
      if (!request.region) return of([]);

      return this.countryService.searchByRegion(request.region);
    },
  });


  onSelectRegion(region: Region) {
    this.router.navigate([], {
      queryParams: { query: region }
    });
  }
}
