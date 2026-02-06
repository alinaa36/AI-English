import { Inject, Injectable } from '@nestjs/common';
import { app } from 'firebase-admin';

@Injectable()
export class FirebaseRepository {
    private auth;
  constructor(
    @Inject('FIREBASE_PROVIDER') private readonly firebaseApp: app.App,
  ) {
     this.auth = this.firebaseApp.auth();
  }

  async verify(token:string) {
    return this.auth().verifyIdToken(token);
  }
 
}
