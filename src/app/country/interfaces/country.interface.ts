
export interface CountryResponse {
    cca2: string;
    flag: string;
    flagSvg: string;
    nameOficial: string
    name: string;
    capital: string;
    population: number;
    region: string;
    subregion?: string;
    languages?: string[];
    currencies?: {
        name: string;
        symbol: string;
    };
}