import { CountryResponse } from '../interfaces/country.interface';
import { RESTCountry } from '../interfaces/res-country.interface';
export class CountryMapper {
    static mapRestCountryToCountry(restCountry: RESTCountry): CountryResponse {
        return {
            cca2: restCountry.cca2,
            flag: restCountry.flag,
            flagSvg: restCountry.flags.svg,
            nameOficial: restCountry.translations['spa']?.official,
            name: restCountry.translations['spa']?.common,
            capital: restCountry.capital?.join(' - '),
            population: restCountry.population,
            region: restCountry.region,
            subregion: restCountry.subregion,
            languages: this.mapLanguages(restCountry.languages),
            currencies: Object.values(restCountry.currencies)[0]
        }
    }

    static mapRestCountryArrayToCountryArray(restCountry: RESTCountry[]): CountryResponse[] {
        return restCountry.map(country => this.mapRestCountryToCountry(country));
    }


    private static mapLanguages(
        languages?: Record<string, string>
    ): string[] {
        return languages ? Object.values(languages) : [];
    }

}