'use client';

import { GridItemProps } from './_types/grid-item-types';
import { motion } from 'motion/react';

const ReviewCard = ({ title, desc, contentType }: GridItemProps) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            style={{
            backgroundImage: `url('https://seaofstarsgame.co/assets/dist/images/img-sos-sunset-xl.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
        }} className='relative p-6 rounded-xl w-full h-full flex flex-col justify-end lg:hover:cursor-pointer overflow-hidden shadow-lg aspect-3/4'>
            <div className='absolute top-0 left-0 w-full h-full bg-linear-to-b from-transparent to-black/50' />
            <div className='relative z-10 text-white'>
                <h2 className='text-2xl font-bold'>{title}</h2>
                <p className='line-clamp-2 text-balance text-sm'>{desc}</p>
            </div>
        </motion.div>
    )
}

export default ReviewCard;