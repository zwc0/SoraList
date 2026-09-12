// import { render } from 'preact';

// import preactLogo from './assets/preact.svg';
// import './style.css';

import {render} from 'preact';
import Home from './pages/home';
import PWABanner from './components/pwa-banner';
// import { ThemeProvider } from './context/ThemeContext';
// import { tryParseJson } from './utils/utils';

const App = () => {
    return (
        <>
        {/* // <ThemeProvider initState={tryParseJson(localStorage.getItem('shoppingListDark') || false) || false}> */}
            <Home />
            <PWABanner />
        {/* // </ThemeProvider> */}
        </>
    );
}

render(<App />, document.getElementById('app') as HTMLElement);