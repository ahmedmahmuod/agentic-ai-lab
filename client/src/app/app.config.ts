import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideCopilotKit } from '@copilotkit/angular';
import { HttpAgent } from '@ag-ui/client';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideCopilotKit({
      enableInspector: false,
      suggestionsConfig: [
        {
          available: 'before-first-message',
          suggestions: [
            { title: 'اشرح لي SSE', message: 'اشرح لي Server-Sent Events ببساطة' },
            { title: 'كيف يعمل CopilotKit؟', message: 'اشرح لي كيف يتصل CopilotKit بالـ Agent في هذا المشروع' },
            { title: 'ما هو AG-UI؟', message: 'ما هو بروتوكول AG-UI وما علاقته بـ SSE؟' },
          ],
        },
      ],
      selfManagedAgents: {
        default: new HttpAgent({ url: 'http://localhost:3001/api/agent' }),
      },
    }),
  ]
};
