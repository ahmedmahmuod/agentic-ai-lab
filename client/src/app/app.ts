import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CopilotPopup } from '@copilotkit/angular';

@Component({
  imports: [CopilotPopup],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
