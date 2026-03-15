'use client';
import { useParams } from 'next/navigation';



export default function Posts() {
      const params = useParams();
      const slug= params.id;

  return (
   <main>
    <h1 className='font-bold text-4xl mt-12'>welcome to post <span className='bg-green-600 rounded-3xl p-4'>{slug}</span>  </h1>
    </main>
  );
}