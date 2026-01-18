import CallToAction from "@/components/CallToAction";
import FAQ from "@/components/FAQ";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import TopMobiles from "@/components/TobMobiles";


export default function Home() {
  return (
    <div className="">
      
      <Hero></Hero>
      <TopMobiles></TopMobiles>
      <Features></Features>
      <Testimonials></Testimonials>
      <FAQ></FAQ>
      <CallToAction></CallToAction>
    </div>
  );
}
