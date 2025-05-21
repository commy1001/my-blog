import { format } from 'date-fns';
import md5 from 'md5';
import { encode } from 'js-base64';
import requestInstance from '@/app/service/fetch';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { ironOptions } from '@/app/config/index';
import { ISession } from '@/app/api/index';

export async function POST(request: Request) {
  const session:ISession = await getIronSession(await cookies(), ironOptions);
  const { to = '', templateId = '1' } = await request.json(); // ✅ 解析请求体

  const AppId = '2c94811c946f6bfb0196ee3243ba79b5';
  const AccountId = '2c94811c946f6bfb0196ee32420079ae';
  const AuthToken = '938e38d197914c88901d9b3b31df0ecf'; //账户授权令牌
  const NowDate = format(new Date(), 'yyyyMMddHHmmss');
  const SigParameter = md5(`${AccountId}${AuthToken}${NowDate}`);
  const Authorization = encode(`${AccountId}:${NowDate}`);
  const verifyCode = Math.floor(Math.random() * (9999 - 1000)) + 1000;
  const expireMinute = '5';
  const url = `https://app.cloopen.com:8883/2013-12-26/Accounts/${AccountId}/SMS/TemplateSMS?sig=${SigParameter}`;

  console.log(222);
  console.log(to);
  console.log(templateId);

  console.log(NowDate);
  console.log(SigParameter);
  console.log(Authorization);
  const response = await requestInstance.post(
    url,
    {
      to,
      templateId,
      appId: AppId,
      datas: [verifyCode, expireMinute],
    },
    {
      headers: {
        Authorization,
      },
    }
  );
  console.log(response);
  const { statusCode,templateSMS,statusMsg } = response as any;
  if (statusCode === '000000') {
    console.log(statusMsg);
    session.verifyCode = verifyCode;
    await session.save();
    return Response.json({
      code: 0,
      msg: statusMsg,
      data:{
        templateSMS
      }
    })
  }else{
      return Response.json({
    code: statusCode,
    msg: statusMsg,
  });
  }

  
}
