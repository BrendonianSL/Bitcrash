export type GridItemContentType = 'review' | 'article';

export interface GridItemProps {
    title: string,
    desc: string,
    contentType?: GridItemContentType
}