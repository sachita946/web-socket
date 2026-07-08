// we will all the code here, both utilization and configuration of nodemailer
// in general production code, we should have sensitive information like email credentail in environment variable or secure vaults
// and configs should be in separate config files
// we will write a simple function to send an email using nodemailer those kinds of functions should
// also be in the service layer of the application
// for demonstration purposes, we will hardcode some values here

 import nodemailer from 'nodemailer';

 //create a trnsporter object using SMTP transport
 const transporter = nodemailer.createTransport({
  host:"smtp.gmail.com",//replace with your smtp server
  port:587,//repalce with your smtp
  secure:false,
  auth:{
    user:'dahalsachita85@gmail.com',
    pass:'exrs eqtp lqsi jqka'
  }
 });

 //function to send the email
 export const sendEmail = async(to:string,subject:string,text:string,cc?:string)=>{
  const mailOptions={
    from:'"Test App"<dahalsachita85@gmail.com>',
    to, //list of receiver
    cc:cc,
    subject,
    text,//plain text body
  };
  try{
    const info = await transporter.sendMail(mailOptions);
    console.log('Message sent:%s',info.messageId);
  }catch(error){
    console.log('error sending email:',error);
  }
 };