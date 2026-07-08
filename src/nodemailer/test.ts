import {sendEmail} from './nodemailer';
async function main(){
  //user sendEmail function here
  await sendEmail(
    'dahalsachita233@gmail.com',
    'Test Subject',
    'This is a test email body',
  );
  console.log('email send successfully');
}
main();