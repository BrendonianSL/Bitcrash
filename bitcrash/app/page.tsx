import Page from '../components/Page';
import ReviewCard from '../components/GridItem/review-card'
import ArticleCard from '../components/GridItem/article-card'
import FiltersBar from '../components/FilterBar';

export default function Home() {
  return (
    <Page>
      <FiltersBar />
    </Page>
  );
}
