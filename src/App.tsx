import About from "./About";
import"./App.css";
import TeamSection from "./Team";
import Belifesandbuild from "./Belifes and build";
import Ceo from "./CEO";
import HeroSection from "./Herosection1";
import Navbar from "./Navbar";
import People from "./Slid-show";
import Hero from "./Who We are";
import Pricing from "./Payment";
import FeaturedWorks from "./featured work";
import FaqSection from "./Faq";
import Articles from "./ARTICLES";
import Feedback from "./Feedback";
import JoinUs from "./Join us";
import Footer from "./Footer";


function App() {
  return (<>
    <Navbar></Navbar>
    <HeroSection></HeroSection>
    <About></About>
    <Ceo></Ceo>
    <Hero></Hero>
    <Belifesandbuild></Belifesandbuild>
    <People></People>
    <TeamSection></TeamSection>
    <FeaturedWorks></FeaturedWorks>
    <Pricing></Pricing>
    <FaqSection></FaqSection>
    <Feedback></Feedback>
    <Articles></Articles>
    <JoinUs></JoinUs>
    <Footer></Footer>
    
    

  </>
);
}
export default App;