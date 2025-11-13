"use client";
import 'animate.css';
import { Button } from "@material-tailwind/react";
import Link from 'next/link';

export default function Besharat() {
  return (
    <div className="pt-10 px-4 mx-6 my-16">
      <div className="flex flex-col-reverse md:flex-row gap-4 justify-between container mx-auto">
        <div className="flex-col justify-around">
          <h1 className="text-2xl md:text-3xl font-extrabold mb-4 text-center md:text-start text-[#0e2adf] flex justify-center">
          آغاز مسیر نوین سرمایه‌گذاری
          </h1>
          <h1 className="text-[#0e2adf] m-auto text-lg md:text-xl text-center md:text-start flex justify-center mb-1">
          با پیوستن ترید ترین به بشارت، خدمات و راهکارهای نوین
          </h1>
          <h1 className="text-[#0e2adf] m-auto text-lg md:text-xl text-center mb-1">
          سرمایه‌گذاری را با کیفیتی بهتر از همیشه تجربه کنید.
          </h1>
          <h1 className="text-[#0e2adf] m-auto text-lg md:text-xl text-center md:text-start mb-5">
          برای اطلاعات بیشتر و بهره‌مندی از خدمات، روی لینک زیر کلیک کنید.
          </h1>
          <div className="flex flex-col md:flex-row items-stretch align-middle px-2 gap-4">
            <a href="https://besharatacademy.com" className='w-full' target='_blank'>
            <Button size="md" className="flex-grow font-fa text-base border-2 w-full rounded-3xl border-[#ffd700] text-black bg-[#f0d850] hover:bg-[#ffd700] hover:text-[#020621]">
            ادامه...
            </Button>
            </a>
          </div>
        </div>
        <div className="relative">
          <img
            src="/assets/besharatLogo.png"
            className="w-[400px] m-2 md:-mt-20 rounded-lg"
            alt="main-banner"
          />
        </div>
      </div>
    </div>
  );
}
