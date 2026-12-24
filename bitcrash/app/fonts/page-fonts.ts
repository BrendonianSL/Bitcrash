import localFont from 'next/font/local';

// File Is Responsible For Holding All The Fonts For The Project 
const satoshi = localFont({
    src: [
    {
      path: './Satoshi-Light.otf',
      style: 'normal',
      weight: '300',
    },
    {
      path: './Satoshi-Regular.otf',
      style: 'normal',
      weight: '400',
    },
    {
      path: './Satoshi-Medium.otf',
      style: 'normal',
      weight: '500',
    },
    {
      path: './Satoshi-Bold.otf',
      style: 'normal',
      weight: '700',
    },
    {
      path: './Satoshi-Black.otf',
      style: 'normal',
      weight: '900',
    }
  ],
    variable: '--font-satoshi',
    }
)

export { satoshi }