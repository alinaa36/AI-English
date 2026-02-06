import { Module } from '@nestjs/common';
import { AppConfig } from 'src/config/app/app.config';
import { FirebaseProvider } from './providers/firebase.provider';

@Module({
  imports: [AppConfig],
  providers: [FirebaseProvider],
  exports: [],
})
export class FirebaseModule {}
