import {
  ClockIcon,
  PresentationChartLineIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";
const IntroSalary = () => {
  return (
    <div className="p-2">
      <div className="p-4 md:flex md:justify-around md:align-middle container mb-12">
        <div className="flex-col justify-center p-2 w-full">
          <h1 className="font-bold text-3xl mb-12 flex justify-center">
            حسابداری حقوق و دستمزد
          </h1>
          <div className="flex justify-around w-full">
            <div className="flex-col justify-between align-middle m-auto">
              <ClockIcon className="text-[#ffd700] w-12" />
              <p>24 ساعت</p>
            </div>
            <div className="flex-col justify-between align-middle m-auto">
              <PresentationChartLineIcon className="text-[#ffd700] w-12" />
              <p>12 جلسه</p>
            </div>
            <div className="flex-col justify-between align-middle m-auto">
              <AcademicCapIcon className="text-[#ffd700] w-12 flex justify-center m-auto" />
              <p className="ml-1">+1000 دانشجو</p>
            </div>
          </div>
        </div>
        <div className="w-[600px] rounded-3xl">
          <video
            src="https://tradetrainglobal.com/media/videos/accounting.mp4"
            controls
            className="w-full rounded-3xl"
          ></video>
        </div>
      </div>
      <p>حسابداری حقوق و دستمزد یکی از ارکان اساسی هر واحد اقتصادی است و مدیریت صحیح آن تأثیر مستقیم بر کنترل هزینه‌ها، رعایت قوانین کار و ارتباط با سازمان‌های بیمه و مالیاتی دارد. موسسه آموزشی بین‌المللی ترید ترین با طراحی دوره‌ای جامع و کاربردی، به شما کمک می‌کند تا مهارت‌های لازم در این حوزه را کسب کنید.</p>
      <p>سرفصل‌های دوره حسابداری حقوق و دستمزد</p>
      <p>صدور اسناد حسابداری:</p>
      <p>نحوه صدور و ثبت اسناد مربوط به حقوق و دستمزد.</p>
      <p>معافیت‌ها و جرائم بیمه و مالیات:</p>
      <p>شناسایی انواع معافیت‌ها و جرائم مرتبط با حقوق و دستمزد.</p>
      <p>محاسبه بیمه و مالیات:</p>
      <p> روش‌های محاسبه دقیق بیمه و مالیات بر اساس قوانین جاری</p>
      <p>کسورات، اضافات و مزایا:</p>
      <p>تعیین و محاسبه کسورات (مانند بیمه و مالیات) و اضافات (مانند پاداش‌ها).</p>
      <p>مفاهیم پایه‌ای حقوق و دستمزد:</p>
      <p>نوبت‌کاری، تعریف انواع حقوق‌بگیران، و محاسبه آن‌ها.</p>
      <p>مرخصی‌ها:</p>
      <p> آشنایی با انواع مرخصی (استعلاجی، استحقاقی، اضطراری) و نحوه محاسبه آن‌ها.</p>
      <p>نرم‌افزارهای حسابداری:</p>
      <p>آموزش عملی نرم‌افزارهای مرتبط با لیست بیمه تامین اجتماعی و مالیات حقوق.</p>
      <p>تهیه لیست بیمه و حقوق:</p>
      <p>نحوه تهیه لیست‌های بیمه کارکنان برای ارسال به سازمان‌های مربوطه.</p>
      <p>قوانین کار و تامین اجتماعی:</p>
      <p>آشنایی با قوانین جاری در زمینه کار و تامین اجتماعی.</p>
      <p>نتیجه‌گیری</p>
      <p>دوره‌ حسابداری حقوق و دستمزد موسسه آموزشی بین‌المللی ترید ترین، با تمرکز بر نیازهای روز بازار کار طراحی شده‌اند. این دوره‌ها به شما کمک می‌کنند تا مهارت‌های لازم را کسب کرده و در زمینه‌های تخصصی خود به موفقیت دست یابید. اگر به دنبال ارتقاء دانش و مهارت‌های خود هستید، همین امروز اقدام کنید!</p>
    </div>
  );
};

export default IntroSalary;
