import {
  ClockIcon,
  PresentationChartLineIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";
const IntroWebP = () => {
  return (
    <div className="p-2">
      <div className="p-4 md:flex md:justify-around md:align-middle container mb-12">
        <div className="flex-col justify-center p-2 w-full">
          <h1 className="font-bold text-3xl mb-12 flex justify-center">
            طراحی وب مقدماتی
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
            src="https://tradetrainglobal.com/media/videos/computer.mp4"
            controls
            className="w-full rounded-3xl"
          ></video>
        </div>
      </div>
      <p>معرفی دوره:</p>
      <p>دوره طراحی وب مقدماتی موسسه بین‌المللی ترید ترین، فرصتی عالی برای افرادی است که می‌خواهند به دنیای طراحی وب وارد شوند. این دوره به شما مهارت‌های اساسی لازم برای ایجاد و مدیریت وب‌سایت‌ها را آموزش می‌دهد و به شما کمک می‌کند تا با مفاهیم پایه‌ای طراحی وب آشنا شوید.</p>
      <p>محتوای دوره:</p>
      <p>زبان‌های پایه طراحی وب:</p>
      <p>HTML (HyperText Markup Language): </p>
      <p>یادگیری ساختار صفحات وب با استفاده از تگ‌های HTML. شما با نحوه تعریف عناوین، پاراگراف‌ها و لینک‌ها آشنا خواهید شد.</p>
      <p>CSS (Cascading Style Sheets):</p>
      <p> تسلط بر طراحی ظاهری صفحات وب و ایجاد استایل‌های جذاب. شما یاد خواهید گرفت که چگونه رنگ‌ها، فونت‌ها و فاصله‌ها را تنظیم کنید و طراحی پاسخگو (Responsive Design) را پیاده‌سازی کنید.</p>
      <p>توسعه فرانت‌اند و بک‌اند:</p>
      <p>فرانت‌اند (Front-End):</p>
      <p>آشنایی با اجزای قابل مشاهده وب‌سایت و تکنیک‌های تعاملی با استفاده از JavaScript و فریم‌ورک‌های محبوب مانند React و Vue.js.</p>
      <p>بک‌اند (Back-End):</p>
      <p>درک اصول کار با سرور، پایگاه داده و منطق تجاری. شما با زبان‌های برنامه‌نویسی مانند PHP و Python آشنا خواهید شد.</p>
      <p>طراحی تجربه کاربری (UX) و رابط کاربری (UI):</p>
      <p>UX Design:</p>
      <p> یادگیری روش‌های تحقیق کاربر و طراحی پروتوتایپ برای ایجاد تجربه‌ای مثبت و کاربرپسند.</p>
      <p> UI Design:</p>
      <p>تسلط بر طراحی بصری وب‌سایت، انتخاب رنگ‌ها و عناصر گرافیکی با استفاده از ابزارهایی مانند Figma و Adobe XD.</p>
      <p> استفاده از سیستم‌های مدیریت محتوا (CMS):</p>
      <p> آشنایی با سیستم‌های مدیریت محتوا مانند WordPress که به شما این امکان را می‌دهد که بدون نیاز به دانش برنامه‌نویسی عمیق، وب‌سایت‌های خود را بسازید و مدیریت کنید.</p>
      <p>نتیجه‌گیری:</p>
      <p>در پایان این دوره، شما قادر خواهید بود تا وب‌سایت‌هایی جذاب و کاربرپسند ایجاد کنید که تجربه‌ای مثبت برای بازدیدکنندگان فراهم کنند. با یادگیری ترکیبی از مهارت‌های فنی و خلاقیت، شما به یک طراح وب حرفه‌ای تبدیل خواهید شد.</p>
      <p>مزایای شرکت در دوره:</p>
      <p> تدریس توسط اساتید مجرب و حرفه‌ای</p>
      <p>ارائه مدرک معتبر پس از پایان دوره</p>
      <p>دسترسی به منابع آموزشی و پروژه‌های عملی</p>
      <p>با شرکت در دوره طراحی وب مقدماتی موسسه بین‌المللی ترید ترین، گام اول خود را به سوی دنیای جذاب طراحی وب بردارید!</p>
      
      </div>
    
  );
};

export default IntroWebP;
