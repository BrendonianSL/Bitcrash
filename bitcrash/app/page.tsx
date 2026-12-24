import Image from "next/image";
import ReviewCard from './GridItem/review-card'
import ArticleCard from './GridItem/article-card'

export default function Home() {
  return (
    <div className='w-screen grid grid-cols-4 p-4 gap-4'>
      <ReviewCard title='Sea of Stars' desc='Something something something' />
      <ArticleCard title='Sea of Stars' desc='Something something something' />
    </div>
  );
}
