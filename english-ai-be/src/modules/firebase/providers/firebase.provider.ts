import { AppConfig } from 'src/config/app/app.config';
import * as admin from 'firebase-admin';

export const FirebaseProvider = {
  provide: 'FIREBASE_PROVIDER',
  injct: [AppConfig],
  useFactory: async (configService: AppConfig) => {
    const firebaseConfig = {
      type: 'service_account',
      projectId: configService.firebase.projectId,
      privateKeyId: configService.firebase.privatekeyId,
      privateKey: configService.firebase.privateKey.replace(/\\n/g, '\n'),
      clientEmail: configService.firebase.clientEmail,
      clientId: configService.firebase.clientId,
      authUri: configService.firebase.authUri,
      tokenUri: configService.firebase.tokenUri,
      authProviderX509CertUrl: configService.firebase.authProviderX509CertUrl,
      clientX509CertUrl: configService.firebase.clientX509CertUrl,
    };

    return admin.initializeApp({
      credential: admin.credential.cert(firebaseConfig),
    });
  },
};
