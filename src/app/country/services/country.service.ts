import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';

import { CountryResponse } from '../interfaces/country.interface';
import { CountryMapper } from '../mappers/country-mapper';
import { RESTCountry } from '../interfaces/res-country.interface';


const APIR_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private http = inject(HttpClient)

  searchByCapital(query: string): Observable<CountryResponse[]> {
    query = query.toLowerCase()
    return this.http.get<RESTCountry[]>(`${APIR_URL}/capital/${query}`).pipe(
      map((restCountries) => CountryMapper.mapRestCountryArrayToCountryArray(restCountries)),
      catchError(() => {
        return throwError(
          () => new Error(`No countries found for capital: ${query}`)
        );
      })
    )
  }

  searchByCountry(query: string): Observable<CountryResponse[]> {
    query = query.toLowerCase()
    return this.http.get<RESTCountry[]>(`${APIR_URL}/name/${query}`).pipe(
      map((restCountries) => CountryMapper.mapRestCountryArrayToCountryArray(restCountries)),
      catchError(() => {
        return throwError(
          () => new Error(`No countries found for country: ${query}`)
        );
      })
    )
  }

  searchCountryByAlphaCode(code: string): Observable<CountryResponse> {
    return this.http.get<RESTCountry[]>(`${APIR_URL}/alpha/${code}`).pipe(
      map((resp) => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      map(countries => countries[0] ?? []),
      catchError(() => {
        return throwError(
          () => new Error(`No se pudo obtener paises con ese query: ${code}`)
        );
      })
    )
  }

  searchByRegion(query: string | 'africa'): Observable<CountryResponse[]> {
    query = query.toLowerCase()
    return this.http.get<RESTCountry[]>(`${APIR_URL}/region/${query}`).pipe(
      map((restCountries) => CountryMapper.mapRestCountryArrayToCountryArray(restCountries)),
      catchError(() => {
        return throwError(
          () => new Error(`No countries found for region: ${query}`)
        );
      })
    )
  }
}
