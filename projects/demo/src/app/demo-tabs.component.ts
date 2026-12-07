import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';

/** A file shown in the "Code" tab. */
export interface DemoFile {
  /** Tab name, e.g. `example.component.ts`. */
  name: string;
  code: string;
}

/**
 * "Résultat" / "Code" tabs around an example. The result stays in the DOM while the code is shown,
 * so the editor keeps its state.
 */
@Component({
  selector: 'demo-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="tabs" role="tablist">
      <button type="button" role="tab" [class.on]="tab() === 'result'" [attr.aria-selected]="tab() === 'result'" (click)="tab.set('result')">
        Résultat
      </button>
      <button type="button" role="tab" [class.on]="tab() === 'code'" [attr.aria-selected]="tab() === 'code'" (click)="tab.set('code')">
        Code
      </button>
    </div>

    <div class="panel" role="tabpanel" [hidden]="tab() !== 'result'">
      <ng-content />
    </div>

    @if (tab() === 'code') {
      <div class="panel code" role="tabpanel">
        <div class="files">
          @for (file of files(); track file.name; let i = $index) {
            <button type="button" class="file" [class.on]="i === fileIndex()" (click)="fileIndex.set(i)">{{ file.name }}</button>
          }
          <button type="button" class="copy" (click)="copy()">{{ copied() ? 'Copié ✓' : 'Copier' }}</button>
        </div>
        <pre><code>{{ current().code }}</code></pre>
      </div>
    }
  `,
  styles: `
    :host { display: block; }
    .tabs { display: flex; gap: 4px; border-bottom: 1px solid #d0d7de; margin-bottom: 12px; }
    .tabs button {
      margin: 0 0 -1px; padding: 6px 14px; border: 1px solid transparent; border-radius: 6px 6px 0 0;
      background: none; font: inherit; font-size: 14px; color: #57606a; cursor: pointer;
    }
    .tabs button.on { border-color: #d0d7de; border-bottom-color: #f6f8fa; background: #f6f8fa; color: #1f2328; font-weight: 600; }
    .code { border-radius: 8px; overflow: hidden; background: #0d1117; }
    .files { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; padding: 6px 8px; background: #161b22; border-bottom: 1px solid #30363d; }
    .file, .copy {
      margin: 0; padding: 4px 10px; border: 0; border-radius: 6px; background: none;
      font: 12px ui-monospace, SFMono-Regular, Menlo, monospace; color: #8b949e; cursor: pointer;
    }
    .file:hover, .copy:hover { color: #e6edf3; background: #30363d; }
    .file.on { color: #e6edf3; background: #30363d; }
    .copy { margin-left: auto; font-family: inherit; }
    pre {
      margin: 0; padding: 14px 16px; border: 0; border-radius: 0; background: none; color: #e6edf3;
      font: 12.5px/1.55 ui-monospace, SFMono-Regular, Menlo, monospace; white-space: pre; overflow-x: auto; word-break: normal;
    }
  `,
})
export class DemoTabsComponent {
  /** Files of the "Code" tab. */
  readonly files = input.required<readonly DemoFile[]>();

  protected readonly tab = signal<'result' | 'code'>('result');
  protected readonly fileIndex = signal(0);
  protected readonly copied = signal(false);
  protected readonly current = computed(() => this.files()[Math.min(this.fileIndex(), this.files().length - 1)]);

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.current().code);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1500);
    } catch {
      // clipboard unavailable (insecure context): the code can still be selected by hand
    }
  }
}
