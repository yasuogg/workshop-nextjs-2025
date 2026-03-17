import Link from "next/link";
import ButtonJoinUs from "./button_joinus";
import Navbar from "./navbar";
import { IoArrowForwardCircle } from "react-icons/io5";

export default function Hero() {
    return (
        <section className=" bg-[url('/images/landing_page/hero/hero_background.png')]   h-screen bg-cover bg-no-repeat">
            <div className="bg-green-800/30 h-screen ">
                <div className="bg-black/30 h-screen ">
                    <Navbar />

                    <div className="flex flex-col h-[90%] justify-evenly items-center">


                        <div className=" border-2 border-yellow-300 px-8 py-2 rounded-full">
                            <h1 className="text-yellow-400 text-xl font-bold">نحو مستقبل مستدام لبلادنا</h1>
                        </div>

                        <div className="flex flex-col text-center space-y-7">
                            <h1 className="text-9xl text-white font-bold">الجزائر الخضراء </h1>
                            <p className="text-white text-center font-bold text-2xl mt-4 max-w-3xl">“الجزائر الخضراء” هي مبادرة بيئية تهدف إلى إعادة إحياء الطبيعة في الجزائر من خلال حملات التشجير، تنظيف الأحياء، ونشر ثقافة الاستدامة بين الشباب.</p>
                        </div>

<div className="flex space-x-5">
    <ButtonJoinUs params={true} />
    <Link href='' className="border-yellow-300 hover:bg-yellow-300 hover:text-black duration-300 border-2 flex items-center space-x-2 text-yellow-300 px-5 py-4 rounded-full ">
    
    <span className="text-2xl">اكتشف المبادرة</span>
                <IoArrowForwardCircle className="text-yellow-400 text-4xl"/>

    </Link>
</div>

                    </div>

                </div>
            </div>
        </section>
    );
}