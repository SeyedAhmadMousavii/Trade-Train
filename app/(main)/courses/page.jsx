// /courses/Page.jsx
"use client";
import React, { useState, useEffect } from "react";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import CourseCard from "./courseCard.jsx";

export default function Page() {
  const data = [
    {
      label: "کامپیوتر",
      value: "کامپیوتر",
      courses: [
        {
          id: 1,
          image: "/assets/coursesBanner/icdl.jpg",
          title: "ICDL",
          price: "4,500,000 تومان",
          href: "/IntroCourse/icdl",
          teacher: "سارا سوری",
        },
        {
          id: 2,
          image: "assets/coursesBanner/preliminarily-web.jpg",
          title: "طراحی وب مقدماتی",
          price: "8,300,000 تومان",
          href: "/IntroCourse/webP",
          teacher: "مریم حشمتی",
        },
        {
          id: 3,
          image: "assets/coursesBanner/complimentary-web.jpg",
          title: "طراحی وب تکمیلی",
          price: "7,030,000 تومان",
          href: "/IntroCourse/webC",
          teacher: "مریم حشمتی",
        },
        {
          id: 4,
          image: "assets/coursesBanner/AI.jpg",
          title: "هوش مصنوعی",
          price: "8,300,000 تومان",
          href: "/IntroCourse/AI",
          teacher: "سیداحمد موسوی",
        },
        {
          id: 5,
          image: "assets/coursesBanner/photoshop.jpg",
          title: "Photoshop",
          price: "6,170,000 تومان",
          href: "/IntroCourse/photoshop",
          teacher: "مریم حشمتی",
        },
        {
          id: 6,
          image: "assets/coursesBanner/premier.jpg",
          title: "Premiere",
          price: "4,430,000 تومان",
          href: "/IntroCourse/premiere",
          teacher: "ایلیا درخشان",
        },
        {
          id: 7,
          image: "assets/coursesBanner/office.jpg",
          title: "Office",
          price: "4,500,000 تومان",
          href: "/IntroCourse/office",
          teacher: "ساغر عموِيی",
        },
        {
          id: 8,
          image: "assets/coursesBanner/corel.jpg",
          title: "Corel",
          price: "4,140,000 تومان",
          href: "/IntroCourse/corel",
          teacher: "سارا سوری",
        },
      ],
    },
    {
      label: "حسابداری",
      value: "حسابداری",
      courses: [
        {
          id: 9,
          image: "assets/coursesBanner/preliminarily-accounting.jpg",
          title: "حسابداری مقدماتی",
          price: "6.000,000 تومان",
          href: "/IntroCourse/accountingP",
          teacher: "سوگند سودبخش",
        },
        {
          id: 10,
          image: "assets/coursesBanner/accounting.jpg",
          title: "کمک حسابدار",
          price: "5,000,000 تومان",
          href: "/IntroCourse/assistA",
          teacher: "سوگند سودبخش",
        },
        {
          id: 11,
          image: "assets/coursesBanner/accounting.jpg",
          title: "حسابداری حقوق و دستمزد",
          price: "3,200,000 تومان",
          href: "/IntroCourse/salary",
          teacher: "سوگند سودبخش",
        },
        {
          id: 12,
          image: "assets/coursesBanner/accounting.jpg",
          title: "حسابداری بهای تموم شده",
          price: "6,000,000 تومان",
          href: "/IntroCourse/bahayeTamam",
          teacher: "سوگند سودبخش",
        },
        {
          id: 13,
          image: "assets/coursesBanner/accounting.jpg",
          title: "کمک متصدی تنظیم اسناد مالی",
          price: "6,280,000 تومان",
          href: "/IntroCourse/assistMali",
          teacher: "سوگند سودبخش",
        },
      ],
    },
    {
      label: "ارز دیجیتال",
      value: "ارز دیجیتال",
      courses: [
        {
          id: 14,
          image: "assets/coursesBanner/digitalCurrency.jpg",
          title: "ارز دیجیتال",
          price: "12,000,000 تومان",
          href: "/IntroCourse/cryptoCurrency",
          teacher: "ساناز فراهانی",
        },
      ],
    },
    {
      label: "نقشه کشی",
      value: "نقشه کشی",
      courses: [
        {
          id: 15,
          image: "assets/coursesBanner/v-ray.jpg",
          title: "V-ray",
          price: "6,730,000 تومان",
          href: "/IntroCourse/Vray",
          teacher: "مریم علیزاده",
        },
        {
          id: 16,
          image: "assets/coursesBanner/3dMax.jpg",
          title: "3D MAX",
          price: "5,500,000 تومان",
          href: "/IntroCourse/3dmax",
          teacher: "مریم علیزاده",
        },
        {
          id: 17,
          image: "assets/coursesBanner/Autocad.jpg",
          title: "Autocad",
          price: "8,200,000 تومان",
          href: "/IntroCourse/Autocad",
          teacher: "مریم علیزاده",
        },
      ],
    },
    {
      label: "سایر",
      value: "سایر",
      courses: [
        {
          id: 18,
          image: "assets/coursesBanner/goldsmithing.jpg",
          title: "طلاسازی",
          price: "8,200,000 تومان",
          href: "/IntroCourse/goldsmithing",
          teacher: "ساناز فراهانی",
        },
        {
          id: 19,
          image: "assets/coursesBanner/nutrition.jpg",
          title: "تغذیه",
          price: "8,200,000 تومان",
          href: "/IntroCourse/nutrition",
          teacher: "ساناز فراهانی",
        },
        {
          id: 20,
          image: "assets/coursesBanner/tourism.jpg",
          title: "گردشگری",
          price: "8,200,000 تومان",
          href: "/IntroCourse/tourism",
          teacher: "ساناز فراهانی",
        },
        {
          id: 21,
          image: "assets/coursesBanner/management.jpg",
          title: "مدیریت",
          price: "8,200,000 تومان",
          href: "/IntroCourse/management",
          teacher: "ساناز فراهانی",
        },
        {
          id: 22,
          image: "assets/coursesBanner/negotiation.jpg",
          title: "مهارت نرم",
          price: "8,200,000 تومان",
          href: "/IntroCourse/negotiation",
          teacher: "ساناز فراهانی",
        },
      ],
    },
  ];

  const [buttonIds, setButtonIds] = useState([]);

  useEffect(() => {
    const storedIds = localStorage.getItem("buttonIds");
    if (storedIds) {
      setButtonIds(JSON.parse(storedIds));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("buttonIds", JSON.stringify(buttonIds));
    localStorage.setItem("buttonIdsLength", buttonIds.length);
  }, [buttonIds]);

  const handleButtonClick = (id) => {
    setButtonIds((prevIds) => [...prevIds, id]);
    window.location.reload();
  };

  return (
    <div className="mx-auto px-10 m-2 min-h-screen">
      <Tabs id="custom-animation" value="کامپیوتر">
        <TabsHeader>
          {data.map(({ label, value }) => (
            <Tab key={value} value={value} className="font-fa bg-[#f0d850] font-bold h-auto">
              {label}
            </Tab>
          ))}
        </TabsHeader>
        <TabsBody>
          {data.map(({ value, courses }) => (
            <TabPanel key={value} value={value} className="mt-6">
              <div className="w-full md:flex md:justify-around md:align-middle font-fa flex-wrap">
                {courses.map(({ image, title, price, href, teacher, id }) => (
                  <CourseCard
                    key={id}
                    title={title}
                    href={href}
                    price={price}
                    image={image}
                    teacher={teacher}
                    id={id}
                    onButtonClick={handleButtonClick}
                  />
                ))}
              </div>
            </TabPanel>
          ))}
        </TabsBody>
      </Tabs>
    </div>
  );
}
