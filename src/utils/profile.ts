import { apiRequest } from './api';

export interface ProfileResponse {
  profile: {
    user_id: number | string;
    name: string;
    email: string;
    company: string;
    status: 'empregado' | 'desempregado' | string;
    skills: string[];
    avatar_url: string;
    banner_url: string;
    updated_at: string | null;
  };
}

export async function getMyProfile(): Promise<ProfileResponse['profile']> {
  const data = await apiRequest<ProfileResponse>('/api/profile/me', { auth: true });
  return data.profile;
}

export async function updateMyProfile(input: Partial<ProfileResponse['profile']>): Promise<ProfileResponse['profile']> {
  const data = await apiRequest<ProfileResponse>('/api/profile', {
    method: 'PUT',
    body: input,
    auth: true,
  });
  return data.profile;
}
