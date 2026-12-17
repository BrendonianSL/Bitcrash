import { ComponentPropsWithoutRef } from "react";
import { MDXComponents } from 'mdx/types';

// Component Imports
import ContentHeading from './mdxComponents/ContentHeading';

// Type Imports
type HeadingProps = ComponentPropsWithoutRef<'h1'>;

export function Heading({ children, ...props }: HeadingProps) {
  return <h1 {...props}>{children}</h1>;
}

const components : MDXComponents = {
    h1: (props: HeadingProps) => {
        return <ContentHeading {...props} />
    }
}