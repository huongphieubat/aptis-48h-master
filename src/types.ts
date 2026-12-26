export type TabId =
  | 'plan'
  | 'story'
  | 'listening'
  | 'speaking'
  | 'writing'
  | 'reading'
  | 'grammar'

export interface UserProfile {
  name: string
  fullName: string
  city: string
  job: string
  family: string
  friendName: string
  favoritePlace: string
  hobby: string
  targetBand: 'B1' | 'B2' | 'C1'
}

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Hieu',
  fullName: 'Nguyen Hong Hieu',
  city: 'Ho Chi Minh City',
  job: 'an office worker',
  family: 'my parents, my wife, and my six-year-old son',
  friendName: 'Phong',
  favoritePlace: 'Vung Tau beach',
  hobby: 'walking in the local park and reading books',
  targetBand: 'B2',
}

export function fillProfile(text: string, profile: UserProfile): string {
  return text
    .replaceAll('{{name}}', profile.name)
    .replaceAll('{{fullName}}', profile.fullName)
    .replaceAll('{{city}}', profile.city)
    .replaceAll('{{job}}', profile.job)
    .replaceAll('{{family}}', profile.family)
    .replaceAll('{{friendName}}', profile.friendName)
    .replaceAll('{{favoritePlace}}', profile.favoritePlace)
    .replaceAll('{{hobby}}', profile.hobby)
}
