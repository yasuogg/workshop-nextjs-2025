import Link from "next/link";

export default function Posts() {
 return(
    <main className=" container mx-auto" >
        <h1 className="font-bold text-4xl mb-12 ">Posts Page</h1>
<div className=" flex gap-4">


        <div className="bg-green-700 p-4">
           <h1>post 1 </h1> 
           <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
           <Link href="/posts/1" className="bg-white font-bold rounded-2xl px-2 mt-4 ">Check Out</Link>
        </div>

           <div className="bg-green-700 p-4">
           <h1>post 2 </h1> 
           <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
           <Link href="/posts/2" className="bg-white font-bold rounded-2xl px-2 mt-4 ">Check Out</Link>
        </div>

           <div className="bg-green-700 p-4">
           <h1>post 3 </h1> 
           <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
           <Link href="/posts/3" className="bg-white font-bold rounded-2xl px-2 mt-4 ">Check Out</Link>
        </div>

           <div className="bg-green-700 p-4">
           <h1>post 4 </h1> 
           <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
           <Link href="/posts/4" className="bg-white font-bold rounded-2xl px-2 mt-4 ">Check Out</Link>
        </div>

        
</div>
      

    </main>
 )
}