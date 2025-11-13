import {
  ClockIcon,
  PresentationChartLineIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";
const IntroPremier = () => {
  return (
    <div className="p-2">
      <div className="p-4 md:flex md:justify-around md:align-middle container mb-12">
        <div className="flex-col justify-center p-2 w-full">
          <h1 className="font-bold text-3xl mb-12 flex justify-center">
            Premiere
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
    <p>دوره آموزشی Adobe Premiere در موسسه آموزشی بین‌المللی ترید ترین به عنوان ابزاری قدرتمند برای ویرایش و ساخت تصاویر و ویدیوهای خلاقانه طراحی شده است. این دوره به شما امکان می‌دهد تا به‌راحتی و با کارایی بالا، عکس‌ها و ویدیوها را ویرایش کنید و مهارت‌های لازم برای خلق محتوای بصری جذاب را بدست آورید.
    </p>
    <p>ویژگی‌های دوره:</p>
    <p>ویرایش حرفه‌ای و خلاقانه: شما یاد خواهید گرفت که چگونه از ابزارهای پیشرفته Premiere برای ویرایش ویدیوها و ایجاد جلوه‌های بصری استفاده کنید و تصاویر را به صورت خلاقانه طراحی کنید.</p>
    <p>فرصت‌های شغلی: با تسلط بر این مهارت، درها به روی شما باز خواهد شد و فرصت‌های شغلی متعددی برای کار در حوزه‌های مختلف همچون تولید محتوای دیجیتال، تبلیغات، رسانه و سینما برای شما فراهم می‌شود.</p>
    <p>پرورش خلاقیت: با یادگیری تکنیک‌های ویرایش، شما قادر به پرورش خلاقیت خود خواهید بود و می‌توانید نتایج شگفت‌انگیزی از فعالیت‌های خود به‌دست آورید.</p>
    <p>مزایای یادگیری:</p>
    <p>مدت زمان کوتاه آموزش: این دوره به گونه‌ای طراحی شده که در زمان کوتاهی، شما را با تمامی مبانی و امکانات Premiere آشنا کند.</p>
    <p>انعطاف‌پذیری: نرم‌افزار Premiere  به دلیل امکانات متنوع و انعطاف‌پذیرش، این امکان را برای شما فراهم می‌آورد که با سبک و سیاق خود کار کنید و پروژه‌های منحصر به فرد خلق کنید.</p>
    <p>آموزش توسط مربیان خبره: موسسه آموزشی بین‌المللی ترید ترین این دوره را تحت نظر بهترین و خبره‌ترین مربیان در سطح بین‌المللی ارائه می‌دهد، که به شما کمک می‌کنند تا از تجربیات عملی و تخصصی آنها بهره‌مند شوید.</p>
    <p>با پایان این دوره، شما قادر خواهید بود به بازار کار وارد شوید و به صورت حرفه‌ای در زمینه ویرایش تصویر و ویدیو فعالیت کنید. ما در موسسه آموزشی بین‌المللی ترید ترین متعهد به ارتقاء مهارت‌های شما هستیم و به شما در مسیر کسب درآمد از خلاقیت‌هایتان یاری خواهیم رساند. 
    </p>
    <p>به ما بپیوندید و قدم اول را در مسیر تبدیل شدن به یک ویرایشگر حرفه‌ای بردارید!</p>
    </div>
  );
};

export default IntroPremier;
