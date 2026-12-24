export interface IContentCardGrid {
    title: string,
    desc: string,
    img: string,
    contentType: ContentTypes
}

type ContentTypes = 'Article' | 'Review';

