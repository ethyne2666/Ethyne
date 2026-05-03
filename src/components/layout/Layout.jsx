import { Outlet } from "react-router-dom";
import Footer from "./SiteFooter";
import Header from "./SiteHeader";

export default function Layout() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-star-field opacity-90" />
      <div className="absolute inset-x-0 top-[-12rem] h-72 bg-[radial-gradient(circle,rgba(215,180,106,0.2),transparent_60%)] blur-3xl" />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

