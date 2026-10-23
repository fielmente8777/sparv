// "use client";
// import { contactData } from "@/db/data";
// import { navLink } from "@/db/navLink";
// import { OutlinePhoneIcon } from "@/icons/icons";
// import Image from "next/image";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useEffect, useState } from "react";
// import { IoCloseSharp, IoMenu, IoPricetagOutline } from "react-icons/io5";
// import Logo from "../../public/images/logo.png";
// import Container from "../Container";

// const WebsiteNavbar = () => {
//     const pathname = usePathname();
//       const [open, setOpen] = useState(false);
//       const [navbar, setNavbar] = useState(false);

//       useEffect(() => {
//         const changBg = () => setNavbar(window.scrollY >= 9);

//         window.addEventListener("scroll", changBg);
//         document.body.style.overflow = open ? "hidden" : "auto";

//         return () => {
//           document.body.style.overflow = "auto";
//           window.removeEventListener("scroll", changBg);
//         };
//       }, [open]);

//       const connect = [
//         {
//           icon: <IoPricetagOutline />,
//           name: "info@sparvhospitality.com",
//           link: "mailto:info@sparvhospitality.com",
//         },
//         {
//           icon: <OutlinePhoneIcon />,
//           name: "7410112890",
//           link: "tel:7410112890",
//         },
//       ];
//     return (
//         <header
//           className={`lg:py-4 ${navbar ? "bg-blue-primary " : "bg-transparent lg:border-b "} max-md:bg-blue-primary duration-700 transition ease-out lg:fixed lg:top-0 w-full flex items-center justify-center lg:z-50`}
//         >
//           <div className="w-full">
//             <Container>
//               {/* navbar top */}
//               <nav
//                 className={`${navbar ? "hidden" : "flex justify-between items-center"} max-md:hidden transition ease-out`}
//               >
//                 {/* navbar left */}
//                 <ul className="flex items-center justify-center gap-3">
//                   {contactData.map((item) => (
//                     <li key={item.label} className="">
//                       <Link
//                         href={item.href || ""}
//                         target="_blank"
//                         rel="noreferrer"
//                         aria-label={item.label}
//                         className="text-white text-base py-3 pe-3 flex hover:scale-110 duration-300 justify-center items-center gap-2"
//                       >
//                         {item.icon}
//                         <span className="sr-only">{item.label}</span>
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//                 {/* navbar right */}
//                 <ul className="flex items-center justify-center gap-3">
//                   {connect.map((link) => (
//                     <li key={link.name}>
//                       <Link
//                         href={link.link}
//                         aria-label={link.name}
//                         className="text-white text-base py-3 ps-3 flex hover:scale-105 transition ease-linear  justify-center items-center gap-2"
//                       >
//                         <span className="sr-only">{link.name}</span>
//                         {link.icon}
//                         {link.name}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </nav>

//               {/* navbar bottom */}
//               <nav className="flex justify-between items-center relative">
//                 {/* navbar left */}
//                 <ul className="hidden lg:flex items-center gap-3">
//                   {navLink.slice(0, 4).map((link) => (
//                     <li key={link.name} className="py-3">
//                       <Link
//                         href={link.link}
//                         className={`${pathname === link.link ? "border-b border-white" : ""} hover:border-b text-sm flex hover:border-white hover:scale-95 duration-300 text-white uppercase `}
//                       >
//                         {link.name}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>

//                 {/* logo */}
//                 {navbar ? (
//                   <div className="absolute top-[90%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 duration-700 transition ease-out lg:block hidden">
//                     <Link
//                       href="/"
//                       className="relative aspect-[1/1] lg:w-[110px] w-[55px] block"
//                     >
//                       <Image
//                         src="/images/logo.png"
//                         alt="Logo"
//                         priority={true}
//                         quality={100}
//                         fill
//                         className="object-contain"
//                       />
//                     </Link>
//                   </div>
//                 ) : (
//                   <div className="absolute top-1 left-1/2 -translate-x-1/2 -translate-y-1/2 duration-700 transition ease-out max-md:hidden">
//                     <Link
//                       href="/"
//                       className="relative aspect-[1/1] lg:w-[150px] w-[5rem] block"
//                     >
//                       <Image
//                         src="/images/log2.png"
//                         alt="Logo2"
//                         priority={true}
//                         quality={100}
//                         fill
//                         className="object-contain"
//                       />
//                     </Link>
//                   </div>
//                 )}
//                 <div className="lg:hidden duration-700 transition ease-out">
//                   <Link
//                     href="/"
//                     className="relative aspect-[1/1] lg:w-[150px] w-[5rem] block"
//                   >
//                     <Image
//                       src="/images/log2.png"
//                       alt="Logo2"
//                       priority={true}
//                       quality={100}
//                       fill
//                       className="object-contain"
//                     />
//                   </Link>
//                 </div>
//                 {/* navbar right */}
//                 <ul className="hidden lg:flex items-center gap-3">
//                   {navLink.slice(4, navLink.length).map((link) => (
//                     <li key={link.name} className="py-3">
//                       <Link
//                         href={link.link}
//                         className={`${pathname === link.link ? "border-b border-white" : ""} hover:border-b hover:border-white flex hover:scale-95 duration-300 text-white uppercase text-sm`}
//                       >
//                         {link.name}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>

//                 {/* hamburger menu */}
//                 <div className="lg:hidden z-30" onClick={() => setOpen(!open)}>
//                   <button
//                     className={`${open ? "rotate-180" : ""} w-8 aspect-[1/1] transform duration-500 transition-all ease-in-out flex justify-center items-center text-white`}
//                     aria-label="Toggle menu"
//                     aria-expanded={open}
//                   >
//                     {open ? (
//                       <IoCloseSharp className="w-8 h-8 transition-transform duration-300 rotate-180" />
//                     ) : (
//                       <IoMenu className="w-8 h-8 transition-transform duration-300" />
//                     )}
//                   </button>
//                 </div>
//               </nav>
//             </Container>
//           </div>

//           {/* Mobile menu */}
//           <div
//             className={`w-full fixed top-20 left-0 h-max lg:hidden bg-blue-primary z-10 transform ${
//               open ? "-translate-x-0 " : "translate-x-full"
//             } transition-transform duration-500 ease-in-out`}
//           >
//             <MobileNavBar pathname={pathname} setOpen={setOpen} />
//           </div>
//         </header>
//     );
// }

// export default WebsiteNavbar;

// const MobileNavBar = ({
//   pathname,
//   setOpen,
// }: {
//   pathname: string;
//   setOpen: React.Dispatch<React.SetStateAction<boolean>>;
// }) => {
//   return (
//     <Container>
//       <nav className="w-full h-[50vh] bg-blue-primary">
//         <ul className="flex flex-col mt-5 justify-center gap-1">
//           {navLink.map((link) => (
//             <li key={link.name} className="p-2">
//               <Link
//                 href={link.link}
//                 className={`${pathname === link.link ? "border-b border-white" : ""} hover:border-b hover:border-white hover:scale-50 duration-300 text-white uppercase text-sm`}
//                 onClick={() => setOpen(false)}
//               >
//                 {link.name}
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </nav>
//     </Container>
//   );
// };

"use client";
import { contactData } from "@/db/data";
import { navLink } from "@/db/navLink";
import { OutlinePhoneIcon } from "@/icons/icons";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IoCloseSharp, IoMenu, IoPricetagOutline } from "react-icons/io5";
import Logo from "../../public/images/logo.png";
import Container from "../Container";

const REAL_ESTATE_URL = "https://www.sparvgroup.com/";

const isRealEstate = (name: string) =>
  name.trim().toLowerCase() === "real estate";

const RealEstateButton = ({ onClick }: { onClick?: () => void }) => (
  <Link
    href={REAL_ESTATE_URL}
    target="_blank"
    rel="noreferrer"
    onClick={onClick}
    className="inline-flex items-center justify-center whitespace-nowrap rounded-sm px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white
               bg-gradient-to-r from-[#d4af37] to-[#a97c10]
               shadow-[0_6px_16px_rgba(169,124,16,0.35)]
               transition duration-300 hover:scale-105 hover:brightness-110"
  >
    Visit Real Estate
  </Link>
);

const WebsiteNavbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [navbar, setNavbar] = useState(false);

  useEffect(() => {
    const changBg = () => setNavbar(window.scrollY >= 9);

    window.addEventListener("scroll", changBg);
    document.body.style.overflow = open ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("scroll", changBg);
    };
  }, [open]);

  const connect = [
    {
      icon: <IoPricetagOutline />,
      name: "info@sparvhospitality.com",
      link: "mailto:info@sparvhospitality.com",
    },
    {
      icon: <OutlinePhoneIcon />,
      name: "7410112890",
      link: "tel:7410112890",
    },
  ];
  return (
    <header
      className={`lg:py-4 ${navbar ? "bg-blue-primary " : "bg-transparent lg:border-b "} max-md:bg-blue-primary duration-700 transition ease-out lg:fixed lg:top-0 w-full flex items-center justify-center lg:z-50`}
    >
      <div className="w-full">
        <Container>
          {/* navbar top */}
          <nav
            className={`${navbar ? "hidden" : "flex justify-between items-center"} max-md:hidden transition ease-out`}
          >
            {/* navbar left */}
            <ul className="flex items-center justify-center gap-3">
              {contactData.map((item) => (
                <li key={item.label} className="">
                  <Link
                    href={item.href || ""}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="text-white text-base py-3 pe-3 flex hover:scale-110 duration-300 justify-center items-center gap-2"
                  >
                    {item.icon}
                    <span className="sr-only">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {/* navbar right */}
            <ul className="flex items-center justify-center gap-3">
              {connect.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.link}
                    aria-label={link.name}
                    className="text-white text-base py-3 ps-3 flex hover:scale-105 transition ease-linear  justify-center items-center gap-2"
                  >
                    <span className="sr-only">{link.name}</span>
                    {link.icon}
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* navbar bottom */}
          <nav className="flex justify-between items-center relative">
            {/* navbar left */}
            <ul className="hidden lg:flex items-center gap-3">
              {navLink.slice(0, 4).map((link) => (
                <li key={link.name} className="py-3 flex items-center gap-3">
                  {isRealEstate(link.name) && <RealEstateButton />}
                  <Link
                    href={link.link}
                    className={`${pathname === link.link ? "border-b border-white" : ""} hover:border-b text-sm flex hover:border-white hover:scale-95 duration-300 text-white uppercase `}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* logo */}
            {navbar ? (
              <div className="absolute top-[90%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 duration-700 transition ease-out lg:block hidden">
                <Link
                  href="/"
                  className="relative aspect-[1/1] lg:w-[110px] w-[55px] block"
                >
                  <Image
                    src="/images/logo.png"
                    alt="Logo"
                    priority={true}
                    quality={100}
                    fill
                    className="object-contain"
                  />
                </Link>
              </div>
            ) : (
              <div className="absolute top-1 left-1/2 -translate-x-1/2 -translate-y-1/2 duration-700 transition ease-out max-md:hidden">
                <Link
                  href="/"
                  className="relative aspect-[1/1] lg:w-[150px] w-[5rem] block"
                >
                  <Image
                    src="/images/log2.png"
                    alt="Logo2"
                    priority={true}
                    quality={100}
                    fill
                    className="object-contain"
                  />
                </Link>
              </div>
            )}
            <div className="lg:hidden duration-700 transition ease-out">
              <Link
                href="/"
                className="relative aspect-[1/1] lg:w-[150px] w-[5rem] block"
              >
                <Image
                  src="/images/log2.png"
                  alt="Logo2"
                  priority={true}
                  quality={100}
                  fill
                  className="object-contain"
                />
              </Link>
            </div>
            {/* navbar right */}
            <ul className="hidden lg:flex items-center gap-3">
              {navLink.slice(4, navLink.length).map((link) => (
                <li key={link.name} className="py-3 flex items-center gap-3">
                  {isRealEstate(link.name) && <RealEstateButton />}
                  <Link
                    href={link.link}
                    className={`${pathname === link.link ? "border-b border-white" : ""} hover:border-b hover:border-white flex hover:scale-95 duration-300 text-white uppercase text-sm`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* hamburger menu */}
            <div className="lg:hidden z-30" onClick={() => setOpen(!open)}>
              <button
                className={`${open ? "rotate-180" : ""} w-8 aspect-[1/1] transform duration-500 transition-all ease-in-out flex justify-center items-center text-white`}
                aria-label="Toggle menu"
                aria-expanded={open}
              >
                {open ? (
                  <IoCloseSharp className="w-8 h-8 transition-transform duration-300 rotate-180" />
                ) : (
                  <IoMenu className="w-8 h-8 transition-transform duration-300" />
                )}
              </button>
            </div>
          </nav>
        </Container>
      </div>

      {/* Mobile menu */}
      <div
        className={`w-full fixed top-20 left-0 h-max lg:hidden bg-blue-primary z-10 transform ${
          open ? "-translate-x-0 " : "translate-x-full"
        } transition-transform duration-500 ease-in-out`}
      >
        <MobileNavBar pathname={pathname} setOpen={setOpen} />
      </div>
    </header>
  );
};

export default WebsiteNavbar;

const MobileNavBar = ({
  pathname,
  setOpen,
}: {
  pathname: string;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <Container>
      <nav className="w-full min-h-[50vh] bg-blue-primary">
        <ul className="flex flex-col mt-5 justify-center gap-1">
          {navLink.map((link) => (
            <li key={link.name} className="p-2">
              <Link
                href={link.link}
                className={`${pathname === link.link ? "border-b border-white" : ""} hover:border-b hover:border-white duration-300 text-white uppercase text-sm`}
                onClick={() => setOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="p-2 pt-4 pb-6">
          <RealEstateButton onClick={() => setOpen(false)} />
        </div>
      </nav>
    </Container>
  );
};
