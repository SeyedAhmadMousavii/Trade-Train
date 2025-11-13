"use client";

import ErrorControl from "@/components/core/form/error";
import { TOAST_OPTIONS } from "@/constants/toast";
import useAuth from "@/hooks/useAuth";
import {
  AcademicCapIcon,
  ArrowRightIcon,
  BanknotesIcon,
} from "@heroicons/react/24/outline";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Checkbox,
  Typography,
  Input,
  Select,
  Option,
  Textarea,
} from "@material-tailwind/react";
import { useFormik } from "formik";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import * as Yup from "yup";

export default function Login() {
  const router = useRouter();
  const auth = useAuth();
  const formik = useFormik({
    initialValues: {
      username: "",
      lastname: "",
      natinalCode: "",
      category: "",
      birthDate: "",
      fatherName: "",
      place: "",
      certificate: "",
      picture: "",
      IDCard : "",
      cartificatePic : "",
      homeaddress : "",
      jobaddress : "",
      postCode : "",
      phoneNumber: "",
      houseNumber : "",
      email : "",
      job: "",
      telegramphone: "",
    },
    validationSchema: Yup.object().shape({
      username: Yup.string().required("نام کاربری اجباریست"),
      lastname: Yup.string().required("نام خانوادگی اجباریست"),
      natinalCode: Yup.string().required("کدملی اجباریست"),
      category: Yup.string().required("انتخاب دسته بندی اجباریست"),
      birthDate: Yup.string().required("تاریخ تولد اجباریست"),
      fatherName: Yup.string().required("نام پدر اجباریست"),
      place: Yup.string().required("محل صدور اجباریست"),
      certificate: Yup.string().required("آخرین مدرک تحصیلی اجباریست"),
      picture: Yup.string().required("تصویر اجباریست"),
      IDCard: Yup.string().required("تصویر شناسنامه اجباریست"),
      cartificatePic: Yup.string().required("تصویر مدرک تحصیلی اجباریست"),
      homeaddress: Yup.string().required("آدرس اجباریست"),
      jobaddress: Yup.string().required("آدرس اجباریست"),
      postCode: Yup.string().required("کدپستی اجباریست"),
      phoneNumber: Yup.string().required("شماراه همراه اجباریست"),
      houseNumber: Yup.string().required("تلفن ثابت اجباریست"),
      email: Yup.string().required("ایمیل اجباریست"),
      job: Yup.string().required("شغل اجباریست"),
      telegramphone: Yup.string().required("تلفن همراه اجباریست"),
    }),
    onSubmit: (data) => onLogin(data),
  });

  const onLogin = async (data) => {
    try {
      const result = await auth.Login(data);
      if (result.success) {
        router.push("/");
        toast("خوش آمدید", { type: "success", ...TOAST_OPTIONS });
      } else if (!result.success && result.code == 1) {
        toast(result.message, { type: "error", ...TOAST_OPTIONS });
      } else if (!result.success && result.code == 2) {
        toast(result.message, { type: "warning", ...TOAST_OPTIONS });
      } else {
        toast(result.message, { type: "warning", ...TOAST_OPTIONS });
      }
    } catch (error) {
      toast("خطایی رخ داد", { type: "warning", position: "top-center" });
    }
  };

  return (
    <div className="container mx-auto max-w-4xl h-[60%] w-full px-2 py-2 pb-20 flex flex-col justify-start lg:justify-center items-center">
      <div className="flex w-full pb-6">
        <Link href="/">
          <Button
            variant="text"
            color="blue-gray"
            className="font-fa text-base btn-flex"
          >
            <ArrowRightIcon className="w-7 h-7 " />
            بازگشت
          </Button>
        </Link>
      </div>
      <Card className="w-full max-w-md">
        <CardHeader
          floated={false}
          shadow={false}
          className="m-0 grid place-items-center rounded-b-none py-8 px-4 text-center bg-blue-900"
        >
          <div className="mb-4 rounded-full border border-white/10 bg-white/10 p-2 text-[#E5C405]">
            <img src="../assets/brand_purelogo.png" alt="brand-logo" className="w-20" />
          </div>
          <Typography className="font-fa text-3xl text-[#E5C405] font-extrabold">
            موسسه بین المللی ترید ترین
          </Typography>
        </CardHeader>
        <CardBody>
          <form onSubmit={formik.handleSubmit} className="mt-8 mb-2">
            <div dir="ltr" className="mb-4 flex flex-col gap-6">
              <div className="mb-2">
                <Input
                  name="username"
                  error={formik.errors.username && formik.touched.username}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  size="lg"
                  label="نام"
                />
                <ErrorControl name="username" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="lastname"
                  error={formik.errors.lastname && formik.touched.lastname}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  size="lg"
                  label="نام خانوادگی"
                />
                <ErrorControl name="username" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="natinalCode"
                  error={formik.errors.natinalCode && formik.touched.natinalCode}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="text"
                  size="lg"
                  label="کدملی"
                />
                <ErrorControl name="natinalCode" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="fatherName"
                  error={formik.errors.fatherName && formik.touched.fatherName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="text"
                  size="lg"
                  label="نام پدر"
                />
                <ErrorControl name="fatherName" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="birthDate"
                  error={formik.errors.birthDate && formik.touched.birthDate}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="date"
                  size="lg"
                  label="تاریخ تولد"
                />
                <ErrorControl name="birthDate" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="place"
                  error={formik.errors.place && formik.touched.place}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="text"
                  size="lg"
                  label="محل صدور"
                />
                <ErrorControl name="place" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="certificate"
                  error={formik.errors.certificate && formik.touched.certificate}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="text"
                  size="lg"
                  label="آخرین مدرک تحصیلی"
                />
                <ErrorControl name="certificate" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="picture"
                  error={formik.errors.picture && formik.touched.picture}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="file"
                  size="lg"
                  label="تصویر خود را آپلود کنید"
                />
                <ErrorControl name="picture" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="IDCard"
                  error={formik.errors.IDCard && formik.touched.IDCard}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="file"
                  size="lg"
                  label="تصویر شناسنامه خود را آپلود کنید"
                />
                <ErrorControl name="IDCard" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="cartificatePic"
                  error={formik.errors.cartificatePic && formik.touched.cartificatePic}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="file"
                  size="lg"
                  label="تصویر آخرین مدرک تحصیلی خود را آپلود کنید"
                />
                <ErrorControl name="cartificatePic" formik={formik} />
              </div>
              <div className="mb-2">
                <Textarea
                  name="homeaddress"
                  error={formik.errors.homeaddress && formik.touched.homeaddress}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="text"
                  size="lg"
                  label="آدرس منزل و کدپستی"
                />
                <ErrorControl name="homeaddress" formik={formik} />
              </div>
              <div className="mb-2">
                <Textarea
                  name="jobaddress"
                  error={formik.errors.jobaddress && formik.touched.jobaddress}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="text"
                  size="lg"
                  label="آدرس محل کار و کدپستی"
                />
                <ErrorControl name="jobaddress" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="phoneNumber"
                  error={formik.errors.phoneNumber && formik.touched.phoneNumber}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="text"
                  size="lg"
                  label="شماره همراه"
                />
                <ErrorControl name="phoneNumber" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="telegramphone"
                  error={formik.errors.telegramphone && formik.touched.telegramphone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="text"
                  size="lg"
                  label="شماره همراه جهت ارتباط در تلگرام"
                />
                <ErrorControl name="telegramphone" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="houseNumber"
                  error={formik.errors.houseNumber && formik.touched.houseNumber}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="text"
                  size="lg"
                  label="شماره ثابت"
                />
                <ErrorControl name="houseNumber" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="email"
                  error={formik.errors.email && formik.touched.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="email"
                  size="lg"
                  label="ایمیل"
                />
                <ErrorControl name="email" formik={formik} />
              </div>
              <div className="w-full">
                <Select label="دسته شغلی خود را مشخص کنید" error={formik.errors.category && formik.touched.category}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur} color="indigo">
                  <Option>کارآموزان آزاد</Option>
                  <Option>کارکنان</Option>
                  <Option>موسسات</Option>
                </Select>
                <ErrorControl name="category" formik={formik} />
              </div>
              <div className="mb-2">
                <Input
                  name="job"
                  error={formik.errors.job && formik.touched.job}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  color="indigo"
                  type="text"
                  size="lg"
                  label="شغل"
                />
                <ErrorControl name="job" formik={formik} />
              </div>

            </div>
            <Checkbox
              label={
                <Typography
                  variant="small"
                  color="gray"
                  className="flex items-center font-normal font-fa"
                >
                  من را بخاطر بسپار
                </Typography>
              }
              defaultChecked
              containerProps={{ className: "-mr-2.5" }}
            />
            <Button
              type="submit"
              className="font-fa text-base mt-6 bg-blue-900 text-[#E5C405]"
              fullWidth
            >
              ورود
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
