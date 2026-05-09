import { Component, signal, computed, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { Clipboard } from '@angular/cdk/clipboard';
import { MarkdownModule } from 'ngx-markdown';
import { DocumentationService } from '../../services/documentation.service';
import { ProjectType } from '../../models/documentation.models';

@Component({
  selector: 'app-doc-generator',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatCardModule,
    MatSnackBarModule,
    MatDividerModule,
    MarkdownModule,
  ],
  templateUrl: './doc-generator.html',
  styleUrl: './doc-generator.scss',
})
export class DocGenerator {
  private docService = inject(DocumentationService);
  private clipboard = inject(Clipboard);
  private snack = inject(MatSnackBar);

  loading = signal(false);
  markdown = signal<string>('');
  filesAnalyzed = signal(0);
  errorMessage = signal<string>('');

  hasResult = computed(() => this.markdown().length > 0);
  showPreview = signal(true);

  form = new FormGroup({
    repoUrl: new FormControl('', {
      validators: [Validators.required, Validators.pattern(/github\.com/)],
      nonNullable: true,
    }),
    pat: new FormControl('', {
      validators: [Validators.required, Validators.minLength(20)],
      nonNullable: true,
    }),
    projectType: new FormControl<ProjectType>('backend', {
      validators: [Validators.required],
      nonNullable: true,
    }),
  });

  generate(): void {
    if (this.form.invalid || this.loading()) return;

    this.loading.set(true);
    this.errorMessage.set('');
    this.markdown.set('');

    const req = this.form.getRawValue();
    this.docService.generate(req).subscribe({
      next: (res) => {
        if (res.success && res.markdown) {
          this.markdown.set(res.markdown);
          this.filesAnalyzed.set(res.filesAnalyzed);
          this.snack.open(`Docs generated from ${res.filesAnalyzed} files`, 'OK', {
            duration: 3000,
          });
        } else {
          this.errorMessage.set(res.error ?? 'Unknown error');
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage.set(err.error?.error ?? err.message ?? 'Network error');
        this.loading.set(false);
      },
    });
  }

  copyMarkdown(): void {
    if (this.clipboard.copy(this.markdown())) {
      this.snack.open('Copied to clipboard', 'OK', { duration: 2000 });
    }
  }

  clearAll(): void {
    this.form.reset({ repoUrl: '', pat: '', projectType: 'backend' });
    this.markdown.set('');
    this.errorMessage.set('');
    this.filesAnalyzed.set(0);
  }

  togglePreview(): void {
    this.showPreview.update((v) => !v);
  }
}
