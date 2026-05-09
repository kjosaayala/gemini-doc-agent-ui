import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { GenerateRequest, GenerateResponse } from '../models/documentation.models';

@Injectable({ providedIn: 'root' })
export class DocumentationService {
  private http = inject(HttpClient);

  generate(req: GenerateRequest): Observable<GenerateResponse> {
    return this.http.post<GenerateResponse>(`${environment.apiUrl}/documentation/generate`, req);
  }
}
