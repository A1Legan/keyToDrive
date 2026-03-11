import Link from 'next/link';
import Image from 'next/image';

import Home from '@/public/images/icons/home.png';
import Truck from '@/public/images/icons/truck.png';
import Nav from '@/public/images/icons/navigation.png';
import User from '@/public/images/icons/user.png';

export default function MainFooter() {
    return (
        <footer>
            <section className="container grid gap-10 ml-auto mr-auto justify-center
        xl:flex flex-row-reverse bg-slate-100 text-slate-500 py-10">
            <div className='flex ml-auto mr-auto gap-10'>
                    <Link href='/'>Автопарк</Link>
                    <Link href='/'>Контакты</Link>
                </div>
                <p className='max-w-80 xl:max-w-200 text-center'>Мы предлагаем аренду автомобилей, идеально подходящих на любой вкус</p>
                <p className='ml-auto mr-auto'>© 2023-2024 ООО “KeyToDrive”</p>
            </section>
            <section className='flex bg-white p-4 text-slate-500 justify-between xl:hidden'>
                <Link href="/" className='flex flex-col items-center'>
                <Image
                    src={Home}
                    width={24}
                    alt="alt"
                />
                <p>Главная</p>
                </Link>
                <Link href="/" className='flex flex-col items-center'>
                <Image
                    src={Truck}
                    width={24}
                    alt="alt"
                />
                <p>Автопарк</p>
                </Link>
                <Link href="/" className='flex flex-col items-center'>
                <Image
                    src={Nav}
                    width={24}
                    alt="alt"
                />
                <p>Контакты</p>
                </Link>
                <Link href="/" className='flex flex-col items-center'>
                <Image
                    src={User}
                    width={24}
                    alt="alt"
                />
                <p>Профиль</p>
                </Link>
            </section>
        </footer>
    );
}