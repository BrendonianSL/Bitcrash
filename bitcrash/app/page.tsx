'use client';

import Page from '../components/Page';
import ReviewCard from '../components/GridItem/review-card'
import ArticleCard from '../components/GridItem/article-card'
import FiltersBar from '../components/FilterBar';
import useJournoStore from '@/state/JournoStore/journo-store';

export default function Home() {
  const { theme } = useJournoStore();
  return (
    <Page>
      <FiltersBar />
      <h1>{theme}</h1>
    </Page>
  );
}
