import './App.css'
import { Header } from './components/header/Header'
import { Footer } from './components/Footer/Footer'
import { Stats } from './components/Stats/Stats'
import { Features } from './components/Features/Features'
import { Hero } from './components/hero/Hero'
import { ClassifierCard } from './components/ClassifierCard/ClassifierCard'
import { Motion } from './components/Motion/Motion'
function App() {
  return (
    <>
     <Motion>
        <Header />
      </Motion>

      <Motion delay={0.1}>
        <Hero />
      </Motion>

      <Motion delay={0.2}>
        <ClassifierCard />
      </Motion>

      <Motion delay={0.3}>
        <Stats />
      </Motion>

      <Motion delay={0.4}>
        <Features />
      </Motion>

      <Motion delay={0.5}>
        <Footer />
      </Motion>
    </>
  )
}

export default App
