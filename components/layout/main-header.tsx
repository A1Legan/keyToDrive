import Link from 'next/link';
import Image from 'next/image';
import logoImage from '@/public/images/Logo.svg';
import phoneImage from '@/public/images/icons/phone.png'; 


export default function MainHeader() {
    return (
        <header className="flex text-black p-4 container ml-auto mr-auto bg-white">
            <nav className="container flex items-center gap-12">
                <Link href="/" className='flex items-center'>
                    <Image
                        src={logoImage}
                        width={28}
                        alt='Logo'
                    />
                    <div className='
                    font-extrabold hidden 
                    xl:flex'>
                        <p className='text-black'>KeyTo</p>
                        <p className='text-blue-600'>Drive</p>
                    </div>
                </Link>
                <div className='hidden
                xl:flex gap-6'>
                    <Link href="/park" className="hover:underline">Автопарк</Link>
                    <Link href="/contacts" className="hover:underline">Контакты</Link>
                </div>
            </nav>
            <div className='flex gap-10'>
                <div className='flex items-center gap-2'>
                    <Image
                        src={phoneImage}
                        width={20}
                        alt='phone'
                    />
                    <p className='w-40 text-blue-700'>7 (999) 999 99 99</p>
                </div>
                <Link href="/login" className='hidden
                xl:block bg-slate-100 px-8 py-3 rounded-lg'>Войти</Link>
            </div>
        </header>
    );
}