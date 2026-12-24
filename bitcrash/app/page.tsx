import FiltersBar from '@/components/FiltersBar';

export default function Home() {
  return (
    <div className='w-full h-screen bg-ui-light-background'>
      <FiltersBar />
      <h1 className='font-satoshi text-white'>Satoshi</h1>
    </div>
  );
}
