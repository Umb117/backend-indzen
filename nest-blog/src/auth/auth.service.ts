import { Injectable, Inject, UnauthorizedException } from '@nestjs/common';
import * as supertokens from "supertokens-node";
import Session from "supertokens-node/recipe/session";
import EmailPassword from "supertokens-node/recipe/emailpassword";

@Injectable()
export class AuthService {
  constructor() {
    supertokens.init({
      supertokens: {
        connectionURI: "https://st-dev-8417f5d1-3e4e-11f1-b872-4728922c0f3a.aws.supertokens.io",
        apiKey: "GJ840XMvF4U2Hp2ZRKtshxmBqT",
      },
      appInfo: {
        appName: "InDzen",
        apiDomain: "http://45.131.41.158:3000",
        websiteDomain: "http://45.131.41.158:3000",
        apiBasePath: "/auth",
        websiteBasePath: "/auth",
      },
      recipeList: [
        EmailPassword.init(),
        Session.init({
          getTokenTransferMethod: () => "cookie",
          cookieSecure: false,
          cookieSameSite: "lax",
          antiCsrf: "NONE",
        }),
      ],
    });
  }
}
