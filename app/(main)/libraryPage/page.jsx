export default function LibraryPage() {
  const data = [
    {
      label: "Web",
      value: "Web",
      options: [
        {
          id: 1,
          img: "assets/libraryPics/icdl1.jpg",
          title: "کتبی ICDL",
          href: "assets/file/icdl.pdf",
        },
        {
          id: 2,
          img: "assets/libraryPics/icdl2.jpg",
          title: "عملی ICDL",
          href: "assets/file/icdlA.pdf",
        },
        {
          id: 3,
          img: "assets/libraryPics/icdl3.jpg",
          title: "تقسیم بندی ICDL",
          href: "assets/file/سوال بشارت  (1).pdf",
        },
        {
          id: 4,
          img: "assets/libraryPics/photoshop1.jpg",
          title: "کتبی فتوشاپ",
          href: "assets/file/photoshopt.pdf",
        },
        {
          id: 5,
          img: "assets/libraryPics/photoshop2.jpg",
          title: "عملی فتوشاپ",
          href: "assets/file/photoshopa.pdf",
        },
        {
          id: 6,
          img: "assets/libraryPics/web.jpg",
          title: "طراحی وب",
          href: "assets/file/web.pdf",
        },
        // {
        //   id: 7,
        //   img: "assets/libraryPics/digital.jpg",
        //   title: "ارز دیجیتال",
        //   hrefassets/file/: "",
        // },
        // {
        //   id: 8,
        //   img: "assets/libraryPics/accounting1.jpg",
        //   title: "کتبی حسابداری",
        //   href: "",
        // },
        // {
        //   id: 9,
        //   img: "assets/libraryPics/accounting2.jpg",
        //   title: "عملی حسابداری",
        //   href: "",
        // },
      ]
    },
  ];
  return (
    <div>
      <div id="custom-animation" value="Web">
        <div>
          {data.map(({ value, options }) => (
            <div key={value} value={value} className="mt-14">
              <div className="container mx-auto flex flex-wrap justify-center items-center w-9/12 gap-8 pt-8 pb-16 md:py-16">
                {options
                  ? options.map(({ id, img, title, href }) =>
                  <a href={href} download key={id}>
                    <div className="flex-col justify-between align-middle bg-white rounded-2xl w-28 h-28 p-2 hover:shadow-lg hover:scale-105 hover:shadow-gray-300/50 cursor-pointer transition-all" key={id}>
                    <div className="rounded-2xl w-16 mx-auto mb-3">
                      <img src={img} alt="questions" className="rounded-2xl w-full" />
                    </div>
                    <h2 className="font-bold flex justify-center m-auto text-xs">{title}</h2>
                    
                  </div>
                  </a>
                )
                  : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
