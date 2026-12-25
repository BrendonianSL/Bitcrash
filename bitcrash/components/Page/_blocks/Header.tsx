import JournoLogo from '../../../public/JournoLogo';
import { Eclipse } from 'lucide-react';
import useJournoStore from '@/state/JournoStore/journo-store';

const Header = () => {
    return (
        <header className='p-5 border-b flex items-center justify-between'>
            <JournoLogo />
            <Eclipse onClick={() => useJournoStore.setState((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' }))} className='lg:hover:cursor-pointer' />
        </header>
    )
}

export default Header;