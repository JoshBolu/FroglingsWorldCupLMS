import './globals.css';import type { Metadata } from 'next';import { Web3Provider } from '@/lib/web3/config';import { Nav } from '@/components/Nav';
export const metadata:Metadata={title:'Froglings Last Man Standing',description:'World Cup Survivor Pool DApp'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className="dark"><body><Web3Provider><Nav/>{children}</Web3Provider></body></html>}
