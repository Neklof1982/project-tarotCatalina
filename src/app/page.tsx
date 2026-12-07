import NavBar from "@/components/navbar";
import Introduction from "@/components/introduction";
import DrawCards from "@/components/draw-cards";
import AboutMe from "@/components/about-me";
import Lectures from "@/components/lectures";
import Testimonials from "@/components/testimonials";
import Contact from "@/components/contact";


export default function Home() {

  return (
    <div className="mx-auto flex w-full max-w-[96rem] flex-col gap-10 px-4 pb-14 pt-6 sm:gap-14 sm:px-6 md:gap-16 md:pt-4 lg:gap-20 lg:px-10 lg:pb-20 2xl:px-16">
      <NavBar />
      <Introduction />
      <DrawCards />
      <AboutMe />
      <Lectures />
      <Testimonials />
      <Contact />
    </div>
  );
}




