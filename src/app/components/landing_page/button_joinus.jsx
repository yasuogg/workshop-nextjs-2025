import Link from "next/link";
import { IoArrowForwardCircle } from "react-icons/io5";

export default function ButtonJoinUs({params}) {

    return (
          <div className={`bg-[#1F6306] ${params ? ' hover:scale-150  p-4 px-6 ' : 'hover:scale-115 p-2 px-4  '}  hover:bg-green-700 duration-300   rounded-full `} >
                <Link href='/' className="text-white flex items-center space-x-2  font-bold "> 
               <span className={`${params ? 'text-2xl' : 'text-1xl'}`}>
               انضم معنا 
                  </span>

                <IoArrowForwardCircle className={`text-yellow-400 text-2xl ${params ? 'text-4xl' : ''}`}/>
                
                
                 </Link>

            </div>
    );
}