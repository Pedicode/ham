import { Body, Controller, Headers, Post, Req, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Request, Response as ExpressResponse } from 'express';
import { UAParser } from 'ua-parser-js';
import { Throttle } from '@nestjs/throttler';
import { SinginDto } from './dto/singin.dto';
import { IRefreshToken } from './dto/refresh.dto';

@Controller({ path: 'auth', version: '1' })
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('singin')
  @Throttle({ short: { limit: 2, ttl: 10000 } })
  async singin(
    @Body() signinDto: SinginDto,
    @Req() req: Request,
    @Res() res: ExpressResponse,
  ) {
    const ip =
      req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'];
    const parser = new UAParser();

    parser.setUA(userAgent);
    const systemInfo = parser.getResult(); // Parse the User-Agent string
    const system = `${systemInfo.os.name} ${systemInfo.os.version} - ${systemInfo.browser.name} ${systemInfo.browser.version}`;
    const result = await this.authService.signIn({
      ip: ip[0],
      system: system,
      username: signinDto.username,
      password: signinDto.password,
    });
    res.cookie('token', result.accessToken, {
      httpOnly: true,
      secure: true, // Ensure this is true only in production
      maxAge: 60 * 60 * 24 * 100 * 1000, // 7 days in milliseconds
      path: '/',
      domain: 'hamfix.ir',
      sameSite: 'none', // Required for cross-site cookies
    });

    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: true, // Ensure this is true only in production
      maxAge: 60 * 60 * 24 * 200 * 1000, // 100 days in milliseconds
      path: '/',
      domain: 'hamfix.ir',
      sameSite: 'none', // Required for cross-site cookies
    });
    return res.status(200).json(result);
  }

  // @Post('vertification')
  // @Throttle({ short: { limit: 2, ttl: 10000 } })
  // async vertification(
  //   @Body() vertificationDto: VertificationDto,
  //   @Res() res: ExpressResponse,
  // ) {
  //   const result = await this.authService.verifyCode(vertificationDto, res);
  //   res.cookie('token', result.accessToken, {
  //     httpOnly: true,
  //     secure: true, // Ensure this is true only in production
  //     maxAge: 60 * 60 * 24 * 7 * 1000, // 7 days in milliseconds
  //     path: '/',
  //     sameSite: 'none', // Required for cross-site cookies
  //   });

  //   res.cookie('refreshToken', result.refreshToken, {
  //     httpOnly: true,
  //     secure: true, // Ensure this is true only in production
  //     maxAge: 60 * 60 * 24 * 100 * 1000, // 100 days in milliseconds
  //     path: '/',
  //     sameSite: 'none', // Required for cross-site cookies
  //   });
  //   return res.status(200).json(result);
  // }

  @Throttle({ short: { limit: 1, ttl: 10000 } })
  @Post('refresh-token')
  async refreshToken(
    @Body() body: IRefreshToken,
    @Headers('cookie') cookie: string,
    @Res() res: ExpressResponse,
  ) {
    if (cookie) {
      const tokenCookie = cookie?.trim()?.split(';');
      const refressToken = tokenCookie
        .filter((d) => d.includes('refreshToken'))[0]
        .trim()
        .split('refreshToken=')[1];

      if (refressToken) {
        return this.authService.refreshToken(refressToken);
      }
    }

    const result = await this.authService.refreshToken(body.refreshToken);
    res.cookie('token', result.accessToken, {
      httpOnly: true,
      secure: true, // Ensure this is true only in production
      maxAge: 60 * 60 * 24 * 7 * 1000, // 7 days in milliseconds
      domain: 'hamfix.ir',
      path: '/',

      sameSite: 'none', // Required for cross-site cookies
    });
    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: true, // Ensure this is true only in production
      maxAge: 60 * 60 * 24 * 100 * 1000, // 100 days in milliseconds
      domain: 'hamfix.ir',
      path: '/',
      sameSite: 'none', // Required for cross-site cookies
    });
    return res.status(200).json(result);
  }
}
