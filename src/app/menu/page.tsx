import MenuHighlights from "@/components/MenuHighlights";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-beige selection:bg-olive selection:text-white">
      <Navbar />
      <div className="pt-20">
        <MenuHighlights />
      </div>
      <Footer />
    </main>
  );
}
