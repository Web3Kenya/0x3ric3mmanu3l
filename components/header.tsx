'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { useTheme } from './theme-provider';
const links=[['Home','/'],['About','/about'],['AI Engineering','/ai-engineering'],['Software','/software'],['Blockchain','/blockchain'],['Security','/security'],['Projects','/projects'],['Services','/services'],['Contact','/contact']];
export function Header(){const path=usePathname();const [open,setOpen]=useState(false);const {theme,toggle}=useTheme();return <header className="site-header"><div className="nav-wrap"><Link href="/" className="brand" onClick={()=>setOpen(false)}><Image src="/logo.webp" alt="0x3ric3mmanu3l logo" width={42} height={42}/><span>0x3ric3mmanu3l<span className="brand-dot">.</span></span></Link><nav className={open?'nav-links open':'nav-links'}>{links.map(([name,url])=><Link key={url} href={url} onClick={()=>setOpen(false)} className={path===url?'active':''}>{name}</Link>)}</nav><div className="nav-actions"><button className="icon-button" aria-label="Toggle color theme" onClick={toggle}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button><Link href="/contact" className="nav-cta">Let&apos;s talk <ArrowUpRight size={15}/></Link><button className="icon-button menu-toggle" aria-label="Toggle menu" onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button></div></div></header>}
