import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { I18nService, Language } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-main-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './main-shell.html',
  styleUrl: './main-shell.scss'
})
export class MainShell {
  protected readonly i18n = inject(I18nService);
  protected readonly languageOptions: Language[] = ['es', 'en'];

  protected onLanguageChange(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    const value = target?.value;

    if (value === 'es' || value === 'en') {
      this.i18n.setLanguage(value);
    }
  }
}
