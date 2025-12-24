import { Component, input, linkedSignal, output } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './search-input.component.html',
})
export class SearchInputComponent { 
  placeholder = input<string>('Buscar...');
  initialValue = input<string>('');
  value = output<string>()

  inputValue = linkedSignal<string>(() => this.initialValue() ?? '');

  
}
