import nodemailer from "nodemailer";

export const genMailTemplate = async (data) => {
  const templ = `
                <p>نام: ${data.name} </p>
                <p>ایمیل: ${data.email} </p>
                <p>شماره: ${data.phone} </p>
                <p>توضیحات: ${data.description} </p>
                `;

  return templ;
};

export const genTransporter = async () => {
  const username = process.env.NEXT_PUBLIC_EMAIL_USERNAME;
  const password = process.env.NEXT_PUBLIC_EMAIL_PASSWORD;

  const transporter = nodemailer.createTransport({
    service: "Gmail",
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: username,
      pass: password,
    },
  });

  return transporter;
};

export const sendEmail = async (fromMail, toMail, title, body) => {
  try {
    const transporter = await genTransporter();
    const mail = await transporter.sendMail({
      from: fromMail,
      to: toMail,
      subject: `${title}`,
      html: `${body}`,
    });

    return true;
  } catch (e) {
    console.log(e);

    return false;
  }
};

export const emailOrderReport = async (data) => {
  const title = "سفارش";
  const myEmail = process.env.NEXT_PUBLIC_EMAIL_USERNAME;
  const reciever = process.env.NEXT_PUBLIC_PERSONAL_EMAIL;
  let templ = await genMailTemplate(data);

  const success = await sendEmail(myEmail, reciever, title, templ);

  return success;
};

export const emailHireReport = async (data) => {
  const title = "درخواست استخدام";
  const myEmail = process.env.NEXT_PUBLIC_EMAIL_USERNAME;
  const reciever = process.env.NEXT_PUBLIC_PERSONAL_EMAIL;

  let templ = await genMailTemplate(data);


  const success = await sendEmail(myEmail, reciever, title, templ);

  return success;
};

export const emailHireNotification = async (data) => {
  const title = "ثبت درخواست استخدام";
  const myEmail = process.env.NEXT_PUBLIC_EMAIL_USERNAME;

  let templ = `
     کاربر گرامی
     <p>درخواست استخدام با موفقیت ثبت شد!</p>
  `;

  const success = await sendEmail(myEmail, data.email, title, templ);

  return success;
};

export const emailOrderNotification = async (data) => {
  const title = "ثبت سفارش";
  const myEmail = process.env.NEXT_PUBLIC_EMAIL_USERNAME;

  let templ = `
        کاربر گرامی
        <p>سفارش موفقیت ثیت شد!</p>
     `;

  const success = await sendEmail(myEmail, data.email, title, templ);

  return success;
};
