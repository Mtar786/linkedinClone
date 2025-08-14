import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Feed from '../components/Feed';

/**
 * Home page is the main landing page for authenticated users. It
 * composes the Header, Sidebar and Feed components to mimic the
 * familiar LinkedIn layout: a top navigation bar, a left sidebar
 * with profile info and a central feed of posts. In a full-featured
 * clone you might include a right-hand widgets column here as well.
 */
const Home = () => {
  return (
    <div>
      <Header />
      <main className="container flex mt-4">
        <Sidebar />
        <Feed />
      </main>
    </div>
  );
};

export default Home;