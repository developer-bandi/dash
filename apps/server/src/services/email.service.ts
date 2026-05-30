import nodemailer from 'nodemailer';

let transporter: nodemailer.Transporter | null = null;

/**
 * 개발용 메일 발송 서비스 (Ethereal Email 사용)
 */
export async function sendVerificationEmail(to: string, verificationCode: string) {
  // 처음 메일 발송 시 테스트 계정 생성
  if (!transporter) {
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
    console.log('[Email] Ethereal 테스트 메일 서버가 초기화되었습니다.');
  }

  const info = await transporter.sendMail({
    from: '"Form 서비스" <noreply@example.com>',
    to,
    subject: '[Form] 회원가입 이메일 인증 번호',
    html: `
      <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 8px;">
        <h2 style="color: #333; text-align: center;">이메일 인증 번호</h2>
        <p style="color: #555; text-align: center; margin-bottom: 30px;">
          회원가입을 완료하려면 아래 6자리 인증 번호를 진행 중인 화면에 입력해 주세요.
        </p>
        <div style="text-align: center; margin: 20px 0;">
          <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #000; background-color: #f5f5f5; padding: 15px 30px; border-radius: 8px;">
            ${verificationCode}
          </span>
        </div>
        <p style="color: #999; font-size: 12px; text-align: center; margin-top: 30px;">
          본 인증 번호는 10분 후 만료됩니다. 본인이 요청한 것이 아니라면 이 메일을 무시해 주세요.
        </p>
      </div>
    `,
  });

  console.log('==============================================');
  console.log(`✉️  가상 이메일이 발송되었습니다! (수신자: ${to})`);
  console.log(`👉 메일 확인 링크: ${nodemailer.getTestMessageUrl(info)}`);
  console.log(`🔑 인증 번호: ${verificationCode}`);
  console.log('==============================================');
}
