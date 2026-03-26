import Header from './components/Header';
import Hero from './components/Hero';
import ArticleBody from './components/ArticleBody';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <main>
        <Hero />
        <ArticleBody />
      </main>
      <Footer />
    </div>
  );
}

export default App;
