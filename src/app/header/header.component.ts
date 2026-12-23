import { DropdownDirective } from '../shared/dropdown.directive';
import { Component, EventEmitter, Output } from "@angular/core";

@Component({
    selector: 'app-header',
    imports: [DropdownDirective],
    templateUrl: './header.component.html'
})
export class HeaderComponent {
    @Output() featureSelected = new EventEmitter<String>();

    onSelect(feature: string) {
        this.featureSelected.emit(feature);
    }

}