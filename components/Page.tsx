/*
 * All content copyright 2023 Examp, LLC
 *
 * This file is part of ETHRank.
 * 
 * ETHRank is free software: you can redistribute 
 * it and/or modify it under the terms of the GNU General Public 
 * License as published by the Free Software Foundation, either 
 * version 3 of the License, or (at your option) any later version.
 * 
 * ETHRank is distributed in the hope that it will 
 * be useful, but WITHOUT ANY WARRANTY; without even the implied warranty 
 * of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
*/


import type { NextPage } from 'next'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { ReactNode } from 'react'
// import ConnectButtonProvider from '../components/ConnectButtonProvider'
import Footer from '../components/Footer'
import { User } from '../lib/User.interface'
import styles from '../styles/Home.module.scss'
import dynamic from 'next/dynamic'
// import { useWeb3Modal } from './Web3ModalContext'

// add to this every new season
export const SEASONS = [
  'achievements_season1',
  'achievements_season2',
  'achievements_season3',
  'achievements_season4',
  'achievements_season5'
];


interface PageProps {
  children: ReactNode,
  title: string,
  user?: User
}

const Header = dynamic(() => import('../components/Header'), { ssr: false })

const Page = (props: PageProps) => {
  const path = useRouter().asPath.split(/[?#]/, 1)[0]


  return (
      <div className={styles.container}>
        
        <Head>
          <title>{path === "/" ? "Ethereum Achievements and Wallet Leaderboard | ETHRank" : props.title}</title>
          <link rel="canonical" href={"https://www.ethrank.io" + path} />
          <meta name="description" content="See what your Ethereum activity has earned you. Explore wallet achievements, compare scores, and access the open ETHRank API." />
          <link rel="icon" href="/favicon-96x96.png" sizes="96x96" type="image/png" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
          <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet" />
        </Head>

        <Header />

        <main className={styles.main}>
          {props.children}
        </main>

        <Footer />
      </div>
  )
}

export default Page
