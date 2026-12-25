'use client';

import Header from './_blocks/Header';
import Footer from './_blocks/Footer';

const Page = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <Header />
            <main>
                {children}
            </main>
            <Footer />
        </>
    )
}

export default Page;