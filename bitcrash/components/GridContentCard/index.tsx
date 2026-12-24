import { useState } from 'react';
import { IContentCardGrid } from './content-card-grid-types';

const ContentCardGrid = ({ ...props } : IContentCardGrid) => {
    return (
        <div style={{
            backgroundColor: 'red',
            backgroundPosition: 'cover',
        }} className='w-full rounded-lg'>
            <h3>{props.title}</h3>
            <p>{props.desc}</p>
        </div>
    )
}

export default ContentCardGrid;