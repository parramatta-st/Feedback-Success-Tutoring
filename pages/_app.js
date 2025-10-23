
import '../styles.css';
import { DataProvider } from '../lib/data-context';
import Head from 'next/head';
import { useEffect } from 'react';

export default function App({ Component, pageProps }) {
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const next = saved || (prefersDark ? 'dark' : 'light');
    const root = document.documentElement;
    const body = document.body;
    root.classList.toggle('dark', next === 'dark');
    body.classList.toggle('dark', next === 'dark');
  }, []);

  return (
    <DataProvider>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="icon" href="/favicon.png" />
        <meta name="color-scheme" content="light dark" />
      </Head>
      <Component {...pageProps} />
    </DataProvider>
  );
}
