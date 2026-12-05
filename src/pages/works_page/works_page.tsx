import Header from "../../components/header";
import Footer from "../../components/footer";
import WorkSection from "./works_section";

export default function Works() {
  return (
    <>
      <Header />
      <main>
        <header className="my-12 space-y-4 text-center">
          <h1 className="text-5xl font-bold">My Works</h1>
          <p className="mx-auto w-11/12 text-xl md:max-w-2xl">
            Mobile apps, web products, and open-source tools I’ve helped build.
          </p>
        </header>
        <div className="mx-auto my-14 w-[90%]">
          <WorkSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
