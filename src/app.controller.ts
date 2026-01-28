import { Controller, Get, Query } from '@nestjs/common';
import { RtcTokenBuilder, RtcRole } from 'agora-access-token';

@Controller()
export class AppController {

  @Get('agora/token')
  getAgoraToken(@Query('channelName') channelName: string) {

    const appID = process.env.AGORA_APP_ID!;
    const appCertificate = process.env.AGORA_APP_CERTIFICATE!;

    const uid = Math.floor(Math.random() * 100000);
    const role = RtcRole.PUBLISHER;
    const expirationTimeInSeconds = 3600;

    const currentTime = Math.floor(Date.now() / 1000);
    const privilegeExpireTime = currentTime + expirationTimeInSeconds;


    console.log('AGORA_APP_ID:', process.env.AGORA_APP_ID);
    console.log('AGORA_APP_CERTIFICATE:', process.env.AGORA_APP_CERTIFICATE);


    const token = RtcTokenBuilder.buildTokenWithUid(
      appID,
      appCertificate,
      channelName,
      uid,
      role,
      privilegeExpireTime,
    );

    return {
      token,
      uid,
      channelName,
    };
  }
}
