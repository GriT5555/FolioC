import Navbar from "../components/Navbar";
import Intro from "../components/Intro";
import Journey from "../components/Journey";
import CardsContainer from "../components/CardsContainer";
import Skillblocks from "../components/Skillblocks";
import ContactBlock from "../components/Contact";
import Footer from "../components/Footer";

export default function Home(){
    return(
        <>  
            <header> 
            <Navbar/>
            </header>
                <main className="guts">
                    <section className="Mes">
                        <section className="Prev">
                            <Intro/>
                            <Journey />
                        </section>
                        <Skillblocks/>
                    </section> 
                    <CardsContainer id="Builds"/>
                    <ContactBlock/>
                </main>
            <Footer />
        </>
    );
}