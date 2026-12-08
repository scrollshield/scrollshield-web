export type PlayStoreState = 'COMING_SOON' | 'LIVE' | 'TEMPORARILY_UNAVAILABLE';

export interface ReleaseConfig {
  packageName: string;
  versionName: string;
  versionCode: number;
  apkUrl: string;
  apkFilename: string;
  apkSizeBytes: number;
  apkSha256: string;
  releaseDate: string;
  playStoreUrl: string;
  playStoreState: PlayStoreState;
  minimumAndroidVersion: string;
  signingCertificateSha256: string;
  officialDomain: string;
  supportEmail: string;
  companyName: string;
}

export const SCROLLSHIELD_RELEASE: ReleaseConfig = {
  packageName: 'com.scrollshield.peerlynk',
  versionName: '1.0.0',
  versionCode: 1,
  apkUrl: process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL || '/downloads/ScrollShield-v1.0.0.apk',
  apkFilename: 'ScrollShield-v1.0.0.apk',
  apkSizeBytes: 61640540,
  apkSha256: '6a3eb15f68be8444ebd633d1c93c73c52e2dc66b490ff849864b63b746b95e06',
  releaseDate: 'December 2026',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.scrollshield.peerlynk',
  playStoreState: 'COMING_SOON',
  minimumAndroidVersion: 'Android 8.0 (API level 26)',
  signingCertificateSha256: '30:3E:6F:29:8A:4C:FE:D7:A7:C1:51:41:1C:98:F3:85:6E:75:A7:56:0D:1F:E2:79:FF:A9:4A:38:54:64:B7:E2',
  officialDomain: 'https://scrollshield.peerlynk.com',
  supportEmail: 'support@peerlynk.com',
  companyName: 'Peerlynk',
};

export const PLAY_STORE = {
  url: SCROLLSHIELD_RELEASE.playStoreUrl,
  state: SCROLLSHIELD_RELEASE.playStoreState,
};
