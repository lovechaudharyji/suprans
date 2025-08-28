// import CantonNavbar from "../components/cantonChina/CantonNavbar";
import CantonFair from "../components/cantonChina/CantonFair";
import AboutCantonFair from "../components/cantonChina/AboutCantonFair";
import TravelPlans from "../components/cantonChina/TravelPlans";
// import HeroSection from "../components/cantonChina/HeroSection";
import WhyJoinUs from "../components/cantonChina/WhyJoinUs";
import CantonFairPlan from "../components/cantonChina/CantonFairPlan";
import PlanCards from "../components/cantonChina/PlanCards";
import PhotoDump from "../components/homecomponents/PhotoDump";
import FAQ from "../components/homecomponents/FAQ";
import SalesTeam from "../components/cantonChina/SalesTeam";
import ToggleFAQ from "../components/cantonChina/ToggleFAQ";
import TravelBanner from "../components/cantonChina/TravelBanner";
import CantonDelegation from "../components/cantonChina/CantonDelegation";

export default function Cantonchinatravel() {
  return (
   <>
   
   {/* <CantonNavbar/> */}
   <CantonDelegation/>

    <TravelPlans/>
   
   <AboutCantonFair/>
   <CantonFair/>
   <WhyJoinUs/>
   <CantonFairPlan/>
   <PlanCards/>
      {/* <HeroSection/> */}
   <TravelBanner/>
   <PhotoDump/>
  <ToggleFAQ/>
   <SalesTeam/>
   
  
   
   </>
  )
}

