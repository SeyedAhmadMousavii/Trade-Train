"use client";

import MainBanner from "./components/banner";
import Speciality from "./components/speciality";
import ProductSection from "./components/product";
import LiveCourses from "./components/liveCourses/item";
import Score from "./components/score/score";
import Besharat from "./components/besharat/besharat";
import Library from "./components/libraryBanner/library";
import Employment from "./components/employment";
import Maghalat from "./components/maghalat/maghalat";
import PodCastPage from "./components/podCasts/item";
import MaghalatPage from "./components/maghalat/item";

export default function Home() {
  return (
    <div className="py-4 px-4">
      <div className="container mx-auto">
      <MainBanner />
      <Speciality />
      <ProductSection  />
      {/* <LiveCourses /> */}
      <Library />
      <Score/>
      <Employment />
      <Besharat />
      {/* <PodCastPage />
      <MaghalatPage /> */}
      </div>
    </div>
  )
}
