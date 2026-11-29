import React from 'react';
import ReactDOM, { Root } from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import App from '@app/ui/App';

const queryClient = new QueryClient();

const root: Root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
    <React.StrictMode>
        <QueryClientProvider client={queryClient}>
            <App />
            {process.env.NODE_ENV === 'development' ? (
                <ReactQueryDevtools initialIsOpen={false} buttonPosition={'top-right'} />
            ) : null}
        </QueryClientProvider>
    </React.StrictMode>,
);

reportWebVitals();
