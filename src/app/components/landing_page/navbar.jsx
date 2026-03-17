import { Span } from "next/dist/trace";
import Image from "next/image";
import Link from "next/link";
import { IoArrowForwardCircle } from "react-icons/io5";
import ButtonJoinUs from "./button_joinus";

export default function Navbar() {
    return (
       <nav className="flex items-center pt-4 justify-evenly flex-row ">
          <div>
            <Image src="/images/logo/logo.svg" alt="logo" width={100} height={100} />
          </div>

          <div className="flex space-x-12 text-1xl text-white font-bold">
          <Link href="/" className="hover:text-green-600 duration-300   ">الرئيسية</Link>
          <Link href="/" className="hover:text-green-600 duration-300">مهمتنا</Link>
          <Link href="/" className="hover:text-green-600 duration-300">منشورتنا</Link>
          <Link href="/" className="hover:text-green-600 duration-300">تواصل معنا</Link>
          </div>

         <ButtonJoinUs />
          
       </nav>
    );
}