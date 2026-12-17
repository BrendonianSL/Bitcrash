import { ComponentPropsWithoutRef } from "react";

const ContentHeading = ({...props}: ComponentPropsWithoutRef<'h1'>) => {
    return <h1 className='' {...props} />
}

export default ContentHeading;