"use client";
import 'animate.css';

import { ChatBubbleOvalLeftEllipsisIcon } from "@heroicons/react/24/outline";
import { Button } from "@material-tailwind/react";

export default function MainBanner() {
  return (
    <div className="pt-10 px-4 mt-6 md:-mb-20">
      <div className="flex flex-col-reverse md:flex-row gap-4 justify-between container mx-auto">
        <div className="flex-col justify-around mt-9">
          <h1 className="text-2xl md:text-2xl font-extrabold mb-4 text-center md:text-start text-[#0e2adf]">
          موسسه آموزشی بین المللی فنی و حرفه‌ای ترید تـــــــــــــــرین
          </h1>
          <h1 className="m-auto text-lg md:text-xl text-center md:text-start">
          پیشرو در آموزش تخصصی ارزهای دیجیتال و مهارت‌های کامپیوتری
          </h1>
          <h1 className="m-auto text-lg md:text-xl text-center md:text-start">
        با بهره‌گیری از اساتید مجرب و سال‌ها تجربه، از مبتدی تا پیشرفته</h1>
          <h1 className="m-auto text-lg md:text-xl text-center md:text-start mb-4">
           با ما همراه باشـــــــــــــید.
          </h1>
          <div className="flex flex-col md:flex-row items-stretch align-middle px-2 gap-4">
            <a href="https://t.me/+90 537 8516609" className='w-full'>
            <Button size="md" className="flex-grow font-fa text-base btn-flex bg-[#f0d850] border-[#0e2adf] border-2 text-bg-900 text-[#0e2adf] w-full">
              <ChatBubbleOvalLeftEllipsisIcon className="w-6 h-6" />
              مشاوره!
            </Button>
            </a>
            <a href="courses" className='w-full'>
            <Button size="md" variant="outlined" className="flex-grow font-fa text-base border-2 border-[#0e2adf] text-[#0e2adf] w-full">
            دوره های آموزشی
            </Button>
            </a>
          </div>
        </div>
        <div className="relative">
          <img
            src="/assets/main_section_banner.png"
            className="w-[500px] -mt-28 -mb-16 md:mb-0"
            alt="main-banner"
          />
        </div>
      </div>
    </div>
  );
}
