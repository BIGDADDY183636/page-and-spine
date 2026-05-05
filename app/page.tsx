import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Departments from "@/components/Departments";
import OnOurTables from "@/components/OnOurTables";
import Events from "@/components/Events";
import About from "@/components/About";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Departments />
        <OnOurTables />
        <Events />
        <About />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
