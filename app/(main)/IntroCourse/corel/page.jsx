import {
  ClockIcon,
  PresentationChartLineIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";
const IntroCorel = () => {
  return (
    <div className="p-2">
      <div className="p-4 md:flex md:justify-around md:align-middle container mb-12">
        <div className="flex-col justify-center p-2 w-full">
          <h1 className="font-bold text-3xl mb-12 flex justify-center">
            Corel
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
      <p>نرم‌افزار CorelDRAW یک ویرایشگر گرافیکی و برداری است که توسط شرکت Corel توسعه یافته و به عنوان یکی از ابزارهای پیشرو در طراحی گرافیک شناخته می‌شود. این برنامه به طراحان اجازه می‌دهد تا با استفاده از ابزارهای متنوع، تصاویر و طراحی‌های خلاقانه‌ای را ایجاد و ویرایش کنند.</p>
      <p>ویژگی‌های کلیدی CorelDRAW:</p>
      <ol>
        <li>طراحی برداری: CorelDRAW بر پایه‌ی گرافیک‌های برداری عمل می‌کند، به این معنی که می‌توان تصاویر را بدون افت کیفیت در هر اندازه‌ای تغییر داد.</li>
        <li>بزارهای ویرایش پیشرفته: این نرم‌افزار شامل ابزارهایی برای ویرایش دقیق رنگ، شکل، و بافت است که به طراحان کمک می‌کند تا جزئیات دقیقی را در آثار خود لحاظ کنند.
        </li>
        <li>پشتیبانی از فرمت‌های مختلف: CorelDRAW از انواع فرمت‌های فایل گرافیکی پشتیبانی می‌کند، از جمله AI، PSD، JPG، PNG و بسیاری دیگر، که امکان تبادل فایل با دیگر نرم‌افزارها را فراهم می‌آورد.</li>
        <li>تولید کد QR: یکی از قابلیت‌های جالب CorelDRAW امکان تولید کدهای QR است که می‌تواند برای تبلیغات، بازاریابی و ارتباطات دیجیتال مورد استفاده قرار گیرد.</li>
        <li>طراحی چند صفحه‌ای: این نرم‌افزار به کاربران اجازه می‌دهد تا پروژه‌های چند صفحه‌ای را مدیریت کنند، که برای طراحی کاتالوگ‌ها، بروشورها و مجلات بسیار مفید است.</li>
        <li> کتابخانه‌های طراحی: CorelDRAW شامل کتابخانه‌هایی از اشکال، الگوها و تصاویر آماده است که طراحان می‌توانند برای تسریع در فرآیند طراحی از آن‌ها استفاده کنند.</li>
        <li>امکانات چاپ و خروجی حرفه‌ای: این نرم‌افزار ابزارهایی برای آماده‌سازی فایل‌ها برای چاپ حرفه‌ای دارد، به طوری که کیفیت نهایی کار تضمین شود.</li>
      </ol>
      <p>کاربردها:</p>
      <ul>
        <li>طراحی لوگو: ایجاد لوگوهای منحصر به فرد برای برندها.</li>
        <li>تبلیغات و بازاریابی: طراحی بنرها، پوسترها و بروشورها.</li>
        <li>طراحی بسته‌بندی: ایجاد طرح‌های جذاب برای بسته‌بندی محصولات.</li>
        <li>گرافیک وب: طراحی عناصر گرافیکی برای وب‌سایت‌ها و شبکه‌های اجتماعی.</li>
      </ul>
      <p>در مجموع، CorelDRAW یک ابزار جامع و قابل اعتماد برای طراحان گرافیک است که امکانات وسیعی را برای ایجاد آثار هنری خلاقانه فراهم می‌آورد.</p>
    </div>
  );
};

export default IntroCorel;
