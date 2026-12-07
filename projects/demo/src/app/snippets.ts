import { DemoFile } from './demo-tabs.component';

/*
 * Code shown in the "Code" tab of each example: a standalone component that gives the same result.
 * Written with templateUrl so the TypeScript needs no template literal.
 */

const binding: DemoFile[] = [
  {
    name: 'example.component.html',
    code: String.raw`<ngx-rich-text-editor [(value)]="html" [labels]="fr" placeholder="Écris quelque chose…" />

<h3>HTML émis</h3>
<pre>{{ html() }}</pre>
<button type="button" (click)="html.set(sample)">Réinjecter un HTML d'exemple</button>`,
  },
  {
    name: 'example.component.ts',
    code: String.raw`import { Component, signal } from '@angular/core';
import { RTE_LABELS_FR, RichTextEditorComponent } from '@biliboobrian/ngx-rich-text-editor';

@Component({
  selector: 'app-example',
  imports: [RichTextEditorComponent],
  templateUrl: './example.component.html',
})
export class ExampleComponent {
  readonly fr = RTE_LABELS_FR; // textes en français

  // Le HTML entrant est nettoyé : <script> et onerror disparaissent.
  readonly sample =
    '<h2>Bonjour 👋</h2>' +
    '<p>Ceci est un <strong>éditeur</strong> de <em>texte riche</em> qui prend du <u>HTML</u> en entrée.</p>' +
    '<ul><li>Listes</li><li>Liens : <a href="https://angular.dev">angular.dev</a></li></ul>' +
    '<img src="x" onerror="alert(1)"><script>alert(1)</script>';

  readonly html = signal(this.sample);
}`,
  },
];

const forms: DemoFile[] = [
  {
    name: 'example.component.html',
    code: String.raw`<ngx-rich-text-editor [formControl]="control" [toolbar]="compact" minHeight="100px" />

<label><input type="checkbox" (change)="toggleDisabled($event)" /> désactiver le contrôle</label>
— dirty: {{ control.dirty }} / touched: {{ control.touched }}

<pre>{{ control.value }}</pre>`,
  },
  {
    name: 'example.component.ts',
    code: String.raw`import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RichTextEditorComponent, RteToolbarItem } from '@biliboobrian/ngx-rich-text-editor';

@Component({
  selector: 'app-example',
  imports: [RichTextEditorComponent, ReactiveFormsModule],
  templateUrl: './example.component.html',
})
export class ExampleComponent {
  readonly control = new FormControl('<p>Contenu initial du <b>formulaire</b></p>', { nonNullable: true });

  // '|' = séparateur
  readonly compact: RteToolbarItem[] = [
    'bold', 'italic', 'underline', '|',
    'unorderedList', 'orderedList', '|',
    'link',
  ];

  toggleDisabled(event: Event): void {
    (event.target as HTMLInputElement).checked ? this.control.disable() : this.control.enable();
  }
}`,
  },
];

const showcase: DemoFile[] = [
  {
    name: 'example.component.html',
    code: String.raw`<!-- Barre complète par défaut (RTE_DEFAULT_TOOLBAR) -->
<ngx-rich-text-editor [(value)]="html" [labels]="fr" />

<button type="button" (click)="html.set(initial)">Réinitialiser le document de test</button>
<pre>{{ html() }}</pre>`,
  },
  {
    name: 'example.component.ts',
    code: String.raw`import { Component, signal } from '@angular/core';
import { RTE_LABELS_FR, RichTextEditorComponent } from '@biliboobrian/ngx-rich-text-editor';

@Component({
  selector: 'app-example',
  imports: [RichTextEditorComponent],
  templateUrl: './example.component.html',
})
export class ExampleComponent {
  readonly fr = RTE_LABELS_FR;

  // N'importe quel HTML : titres, couleurs, alignements, listes imbriquées, images, tableaux…
  readonly initial =
    '<h1>Titre 1 — h1</h1>' +
    '<p><b>Gras</b> · <i>italique</i> · <u>souligné</u> · <s>barré</s> · H<sub>2</sub>O · E = mc<sup>2</sup></p>' +
    '<p style="text-align: center"><span style="color: #c92a2a">Texte centré en rouge</span></p>' +
    '<ul><li>Puce niveau 1<ul><li>Puce niveau 2</li></ul></li></ul>' +
    '<table><tbody><tr><th>Gauche</th><th>Droite</th></tr><tr><td>a</td><td>b</td></tr></tbody></table>';

  readonly html = signal(this.initial);
}`,
  },
];

const toolbar: DemoFile[] = [
  {
    name: 'example.component.html',
    code: String.raw`@for (option of hideOptions; track option) {
  <label>
    <input type="checkbox" [checked]="hidden().includes(option)" (change)="toggleHidden(option)" />
    {{ option }}
  </label>
}

<ngx-rich-text-editor
  class="dark"
  [(value)]="html"
  [labels]="fr"
  [hide]="hidden()"
  [toolbar]="toolbar"
  [icons]="icons"
  (customButtonClick)="lastTool.set($event.label)"
  minHeight="120px"
>
  <!-- icône d'un bouton personnalisé (par son id) -->
  <ng-template rteIcon="date"><span class="ico">📅</span></ng-template>

  <!-- icônes des boutons natifs -->
  <ng-template rteIcon="bold"><span class="ico">𝐁</span></ng-template>
  <ng-template rteIcon="italic"><span class="ico">𝑰</span></ng-template>
  <ng-template rteIcon="underline"><span class="ico">U̲</span></ng-template>
  <ng-template rteIcon="undo"><span class="ico">↶</span></ng-template>
  <ng-template rteIcon="redo"><span class="ico">↷</span></ng-template>
  <ng-template rteIcon="link"><span class="ico">🔗</span></ng-template>
  <ng-template rteIcon="image"><span class="ico">🖼️</span></ng-template>
  <ng-template rteIcon="table"><span class="ico">▦</span></ng-template>
  <ng-template rteIcon="textColor" let-color="color">
    <span class="ico" [style.border-bottom]="'3px solid ' + color">A</span>
  </ng-template>
  <ng-template rteIcon="openLink"><span>↗</span></ng-template>
</ngx-rich-text-editor>

<p>Dernier bouton personnalisé : {{ lastTool() ?? '—' }}</p>`,
  },
  {
    name: 'example.component.ts',
    code: String.raw`import { Component, signal } from '@angular/core';
import {
  RTE_DEFAULT_TOOLBAR,
  RTE_LABELS_FR,
  RichTextEditorComponent,
  RteHideable,
  RteIconDirective,
  RteToolbarItem,
} from '@biliboobrian/ngx-rich-text-editor';

@Component({
  selector: 'app-example',
  imports: [RichTextEditorComponent, RteIconDirective],
  templateUrl: './example.component.html',
  styleUrl: './example.component.css',
})
export class ExampleComponent {
  readonly fr = RTE_LABELS_FR;
  readonly html = signal('<h2>Barre personnalisée</h2><p>Du <b>gras</b> et un <a href="https://angular.dev">lien</a>.</p>');

  // Commandes et fonctionnalités désactivables
  readonly hideOptions: RteHideable[] = [
    'image', 'table', 'source', 'code', 'blockquote', 'imageResize', 'imageMove', 'imageDrop',
    'columnResize', 'cellSelection', 'linkOpen', 'tableToolbar',
  ];
  readonly hidden = signal<RteHideable[]>(['source', 'code']);

  readonly focusMode = signal(false);
  readonly lastTool = signal<string | null>(null);

  // Barre par défaut + trois boutons personnalisés
  readonly toolbar: RteToolbarItem[] = [
    ...RTE_DEFAULT_TOOLBAR,
    '|',
    {
      id: 'signature',
      label: 'Insérer la signature',
      icon: '<svg viewBox="0 0 24 24"><path d="M3 17c3-6 5-7 6-2s3 1 5-2 3 1 7 1M3 21h18" /></svg>',
      action: (editor) => editor.insertHtml('<p><em>— L’équipe</em></p>'),
    },
    {
      id: 'date', // icône donnée par <ng-template rteIcon="date">
      label: 'Insérer la date du jour',
      action: (editor) => editor.insertHtml(new Date().toLocaleDateString('fr-FR')),
    },
    {
      id: 'focus',
      label: 'Mode focus',
      icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" /><path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5" /></svg>',
      action: () => this.focusMode.update((on) => !on),
      active: () => this.focusMode(), // aspect enfoncé
    },
  ];

  // Icône d'un bouton natif en SVG, sans template
  readonly icons = {
    strikeThrough: '<svg viewBox="0 0 24 24"><path d="M4 12h16M16 6a4 3 0 0 0-8 0c0 4 8 2 8 6a4 3 0 0 1-8 0" /></svg>',
  };

  toggleHidden(option: RteHideable): void {
    this.hidden.update((list) => (list.includes(option) ? list.filter((o) => o !== option) : [...list, option]));
  }
}`,
  },
  {
    name: 'example.component.css',
    code: String.raw`/* Thème sombre : tout passe par des variables CSS */
ngx-rich-text-editor.dark {
  --nrte-bg: #0d1117;
  --nrte-text: #e6edf3;
  --nrte-muted: #7d8590;
  --nrte-border: #30363d;
  --nrte-code-bg: #161b22;
  --nrte-accent: #f78166;
  --nrte-accent-bg: rgba(247, 129, 102, 0.15);
  --nrte-radius: 12px;
  --nrte-toolbar-bg: #161b22;
  --nrte-toolbar-padding: 8px 10px;
  --nrte-toolbar-gap: 6px;
  --nrte-btn-size: 36px;
  --nrte-btn-radius: 50%;
  --nrte-btn-color: #c9d1d9;
  --nrte-btn-hover-bg: #30363d;
  --nrte-btn-active-bg: #f78166;
  --nrte-btn-active-color: #0d1117;
  --nrte-icon-size: 20px;
  --nrte-icon-stroke: 1.5;
  --nrte-sep-color: transparent;
}

.ico {
  font-size: 18px;
  line-height: 1;
}`,
  },
];

const comments: DemoFile[] = [
  {
    name: 'example.component.html',
    code: String.raw`@for (user of users; track user.id) {
  <label><input type="radio" name="user" [checked]="me() === user" (change)="me.set(user)" /> {{ user.name }}</label>
}
<label><input type="radio" name="user" [checked]="me() === null" (change)="me.set(null)" /> aucun (lecture seule)</label>

<!-- sans currentUser, les commentaires sont en lecture seule -->
<ngx-rich-text-editor
  [(value)]="html"
  [(comments)]="comments"
  [(commentsPanel)]="panelOpen"
  [currentUser]="me()"
  [labels]="fr"
  minHeight="560px"
/>

<!-- les commentaires sont stockés à part du HTML -->
<pre>{{ comments() | json }}</pre>`,
  },
  {
    name: 'example.component.ts',
    code: String.raw`import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { RTE_LABELS_FR, RichTextEditorComponent, RteComment, RteUser } from '@biliboobrian/ngx-rich-text-editor';

@Component({
  selector: 'app-example',
  imports: [RichTextEditorComponent, JsonPipe],
  templateUrl: './example.component.html',
})
export class ExampleComponent {
  readonly fr = RTE_LABELS_FR;

  readonly users: RteUser[] = [
    { id: 'u1', name: 'Pierre Hanauer' },
    { id: 'u2', name: 'Léa Martin', color: '#c92a2a' },
    { id: 'u3', name: 'Karim Benali', color: '#2b8a3e' },
  ];
  readonly me = signal<RteUser | null>(this.users[0]);
  readonly panelOpen = signal(true);

  // Le texte commenté est marqué par data-comment="<id du commentaire>"
  readonly html = signal(
    '<h1>Rapport trimestriel — T3 2026</h1>' +
    '<p>Le chiffre d’affaires a <span data-comment="c1">progressé de 12 %</span> sur le trimestre.</p>',
  );

  readonly comments = signal<readonly RteComment[]>([
    {
      id: 'c1',
      author: this.users[1],
      date: '2026-11-02T09:15:00.000Z',
      text: 'Source du chiffre ?',
      resolved: false,
      replies: [
        { id: 'r1', author: this.users[0], date: '2026-11-02T10:02:00.000Z', text: 'Tableau de bord finance, onglet T3.' },
      ],
    },
  ]);
}`,
  },
];

export const SNIPPETS = { binding, forms, showcase, toolbar, comments } as const;
