import About from "@/components/About";
import Admission from "@/components/Admission";
import Courses from "@/components/Courses";
import Facilities from "@/components/Facilities";
import Fees from "@/components/Fees";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import NavBar from "@/components/NavBar";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBar />
      <main>
        <Hero />
        <About />
        <Courses />
        <Admission />
        <Fees />
        <Facilities />
      </main>
      <Footer />
    </div>
  );
}
