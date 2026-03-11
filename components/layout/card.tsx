import Image from 'next/image';
import cardLogo from '@/public/images/Image.png';


export default function Card() {
    return (
        <div>
            <Image
                src={cardLogo}
                width={320}
                alt='Logo'
            />
            <div className='bg-white max-w-80 rounded-b-lg'>
                <div className='pl-8 text-slate-900 pt-4'>
                    <h4 className='text-xl font-bold'>Name</h4>
                    <div className='text-slate-500 pt-4 pb-4'>
                        <p>Двигатель:</p>
                        <p>Год:</p>
                        <p>Привод:</p>
                        <p>Коробка:</p>
                    </div>
                </div>
                <hr />
                <div className='pl-8 py-3 flex gap-2 text-slate-900 items-center'>
                    <p className='font-bold text-xl'>от 20 000</p>
                    <p className='text-xl'>/</p>
                    <p className='text-'>сутки</p>
                </div>
            </div>
        </div>
    );
}