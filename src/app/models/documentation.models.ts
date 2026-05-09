export type ProjectType = 'backend' | 'frontend';

export interface GenerateRequest {
  repoUrl: string;
  pat: string;
  projectType: ProjectType;
}

export interface GenerateResponse {
  success: boolean;
  markdown: string | null;
  error: string | null;
  filesAnalyzed: number;
}