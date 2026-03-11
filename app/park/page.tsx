import Link from 'next/link';
import Card from '@/components/layout/card';

export default function Park() {
    return (
        <section className='container ml-auto mr-auto mt-20 mb-20'>
            <h2 className='text-slate-900 font-bold text-5xl mb-10 ml-20'>Автопарк</h2>
            <div className='grid gap-8'>
                <div className='flex justify-between px-20'>
                    <div className='hidden
                    xl:flex gap-8'>
                        <Card />
                        <Card />
                        <Card />
                        </div>
                    <Card />
                </div>
                <div className='flex justify-between px-20'>
                    <div className='hidden
                    xl:flex gap-8'>
                        <Card />
                        <Card />
                        <Card />
                    </div>
                    <Card />
                </div>
                <div className='flex justify-between px-20'>
                    <div className='hidden
                    xl:flex gap-8'>
                        <Card />
                        <Card />
                        <Card />
                    </div>
                    <Card />
                </div>
                <Link href="/" className='ml-auto mr-auto bg-blue-600 px-12 py-2 rounded-lg'>Смотреть всё</Link>
            </div>
        </section>
    );
}