import Link from 'next/link';
import Image from 'next/image';
import carImage from '@/public/images/Car.png';
import Card from '@/components/layout/card';

import First from '@/public/images/icons/alert-circle.png';
import Second from '@/public/images/icons/Feather Icon.png';
import Third from '@/public/images/icons/map.png';
import Fourth from '@/public/images/icons/clipboard.png';
import Fifth from '@/public/images/icons/refresh-ccw.png';
import Sixth from '@/public/images/icons/x-circle.png';

export default function Home() {
  return (
    <main className="container ml-auto mr-auto">
      <section className="bg-size-[1536] bg-no-repeat bg-top" style={{ backgroundImage: "url('/images/back.png')" }}>
        <div className='grid bg-linear-to-t to-white pt-20'>
          <h1 className='text-6xl text-slate-900 font-bold text-center mt-10'>Самый большой автопарк Москвы</h1>
          <p className='max-w-100 text-slate-900 mt-10 text-center ml-auto mr-auto xl:max-w-290'>Мы предлагаем аренду автомобилей, которые идеально подойдут для любых вкусов и предпочтений. У нас вы найдете авто для любой ситуации и настроения, от экономичных до роскошных моделей. Наслаждайтесь комфортом и свободой передвижения с нашей широкой линейкой транспортных средств.</p>
          <Link href="/register" className='ml-auto mr-auto mt-10 bg-blue-600 px-12 py-2 rounded-lg'>Начать пользоваться</Link>
          <Image className='ml-auto mr-auto'
            src={carImage}
            width={1000}
            alt='Car'
          />
        </div>
      </section>
      <section>
        <div>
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
      </section>
      <section className='bg-white pb-20'>
        <h2 className='text-slate-900 font-bold text-5xl text-center pt-20 mt-20'>Наши преимущества</h2>
        <div className='grid gap-10 pt-10'>
          <div className='flex justify-center gap-10'>
            <div className='py-4 px-4 border-2 border-gray-200 rounded-lg'>
              <Image 
                src={Sixth}
                width={40}
                alt=''
              />
              <p className='text-xl font-bold text-slate-900 max-w-90 pt-10'>Новые автомобили</p>
              <p className='text-slate-500 max-w-90 pt-4 pb-6'>Все наши автомобили — новейшие модели, обеспечивающие комфорт и безопасность на дорогах.</p>
            </div>
            <div className='hidden
            xl:flex gap-10'>
              <div className='py-4 px-4 border-2 border-gray-200 rounded-lg'>
                <Image 
                  src={First}
                  width={40}
                  alt=''
                />
                <p className='text-xl font-bold text-slate-900 max-w-90 pt-10'>Поддержка 24-часа</p>
                <p className='text-slate-500 max-w-90 pt-4 pb-6'>Мы доступны 24/7, чтобы помочь вам в любое время дня и ночи.</p>
              </div>
              <div className='py-4 px-4 border-2 border-gray-200 rounded-lg'>
                <Image 
                  src={Second}
                  width={40}
                  alt=''
                />
                <p className='text-xl font-bold text-slate-900 max-w-90 pt-10'>Удобное расположение</p>
                <p className='text-slate-500 max-w-90 pt-4 pb-6'>Наши точки аренды находятся в удобных локациях по всему городу, включая аэропорты и железнодорожные станции.</p>
              </div>
            </div>
          </div>
          <div className='flex justify-center gap-10'>
            <div className='py-4 px-4 border-2 border-gray-200 rounded-lg'>
              <Image 
                src={Third}
                width={40}
                alt=''
              />
              <p className='text-xl font-bold text-slate-900 max-w-90 pt-10'>Страховка на случай ДТП</p>
              <p className='text-slate-500 max-w-90 pt-4 pb-6'>Каждый арендуемый автомобиль защищён страховкой от ДТП, покрывающей основные риски.</p>
            </div>
            <div className='hidden
            xl:flex gap-10'>
              <div className='py-4 px-4 border-2 border-gray-200 rounded-lg'>
                <Image 
                  src={Fourth}
                  width={40}
                  alt=''
                />
                <p className='text-xl font-bold text-slate-900 max-w-90 pt-10'>Экономьте до 50% на дальних поездках</p>
                <p className='text-slate-500 max-w-90 pt-4 pb-6'>Используйте наши специальные тарифы для длительных поездок и экономьте до 50%.</p>
              </div>
              <div className='py-4 px-4 border-2 border-gray-200 rounded-lg'>
                <Image 
                  src={Fifth}
                  width={40}
                  alt=''
                />
                <p className='text-xl font-bold text-slate-900 max-w-90 pt-10'>Бесплатная отмена за 48 часов</p>
                <p className='text-slate-500 max-w-90 pt-4 pb-6'>Предоставляем возможность бесплатной отмены брони за 48 часов до начала аренды.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className='mt-20 mb-20'>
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
      <div className='bg-white xl:p-20'>
        <div className='grid items-center justify-center bg-no-repeat bg-cover' style={{ backgroundImage: "url('/images/BG.png')" }}>
          <h2 className='text-slate-900 text-6xl font-bold text-center pt-20'>Не нашли ответы на свои вопросы?</h2>
          <p className='text-slate-500 max-w-90 text-center ml-auto mr-auto mt-8 xl:max-w-250'>Наши специалисты готовы ответить на все ваши вопросы по аренде авто 🚗💬! Свяжитесь с нами через форму ниже или позвоните, чтобы получить консультацию и выбрать идеальный автомобиль. Мы здесь, чтобы помочь!</p>
          <Link href="/" className='ml-auto mr-auto mt-10 bg-blue-600 px-12 py-2 rounded-lg mb-10'>Смотреть всё</Link>
        </div>
      </div>
    </main>
  );
}
