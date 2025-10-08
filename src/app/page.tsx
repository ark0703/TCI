import Image from "next/image";
import HeroTCI from "../components/tci_redesigned_homepage_react_tailwind-hero";
import AboutUsTCI from "../components/tci_redesigned_homepage_react_tailwind-about-us";
import ServicesTCI from "../components/tci_redesigned_homepage_react_tailwind-services";
import IndustriesTCI from "../components/tci_redesigned_homepage_react_tailwind-experince";
import ProcessAndStats from "@/components/ProcessAndStats";

export default function Home() {
  return (
        <div className="">
          {/* Render the TCI sections */}
          <HeroTCI />
          <AboutUsTCI />
          <ServicesTCI />
          <IndustriesTCI />
          <ProcessAndStats />
        </div>

  );}
