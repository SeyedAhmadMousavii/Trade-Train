import Link from "next/link";

const contactWays = [
    { image: "assets/instagram.png", title: "اینستاگرام", href: "https://www.instagram.com/Tradetrainglobal" },
    { image: "assets/telegram.png", title: "کانال تلگرام", href: "https://t.me/Tradetrainglobal" },
    { image: "assets/location.png", title: "لوکیشن", href: "https://www.google.com/maps/search/35.784435,+51.415247?coh=219680&entry=tts&g_ep=EgoyMDI0MTAxNC4wIPu8ASoASAFQAw%3D%3D" },
    { image: "assets/call.png", title: "تماس", href: "tel:+905378516609" },
    { image: "assets/gmail.webp", title: "ایمیل", href: "mailto: Tradetrainglobal@gmail.com" },
];

export default function ContactPage() {
    return (
        <>
            <div className="container mx-auto flex flex-wrap justify-center items-center w-9/12 gap-8 pt-8 pb-28 md:py-28">
                {contactWays.map((contactWay, it) => (
                    <Link className="w-[200px]" href={contactWay.href ?? ""} key={it}>
                        <div className="z-30 block w-full relative movement-animation">
                            <div className="absolute top-0 bottom-0 start-0 end-0">
                                <div className="-z-10 w-full h-full bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-400 rounded-full blur-2xl opacity-70"></div>
                            </div>

                            <div className="z-20 bg-white text-center flex flex-col justify-around align-middle p-2 mt-5 hover:shadow-lg hover:scale-105 hover:shadow-gray-300/50 hover:rotate-3 transform transition duration-300 rounded-xl">
                                <div className="w-[100px] h-[100px] m-auto p-1 flex justify-center items-end">
                                    <img className="" src={contactWay.image} alt="contactWayImage" />
                                </div>
                                <p className="text-gray-700 font-bold text-center mt-4">{contactWay.title}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </>
    )
}
