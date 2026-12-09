import Hero from "../components/landing/Hero";
import FeaturedRecipes from "../components/landing/FeaturedRecipes";
import Categories from "../components/landing/Categories";
import CommunitySection from "../components/landing/CommunitySection";
import CallToAction from "../components/landing/CallToAction";

export default function Home() {
  return (
    <div className="mx-auto my-6 w-full max-w-[1280px] px-4 sm:px-6 lg:px-0">
      <div className="flex flex-col gap-16 rounded-2xl bg-white px-5 py-8 sm:px-10 sm:py-12">
        <Hero />
        <FeaturedRecipes />
        <Categories />
        <CommunitySection />
        <CallToAction />
      </div>
    </div>
  );
}
