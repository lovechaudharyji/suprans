import { Personalized } from "../components/Videocallcomponents/Personalized"
import WhatYouGetSection from "../components/Videocallcomponents/WhatYouGetSection"
import BookCallSteps from "../components/Videocallcomponents/BookCallSteps"
import VideoGridMarquee from "../components/Videocallcomponents/VideoGridMarquee"
import GlobeTrustSection from "../components/Videocallcomponents/GlobeTrustSection"
import SpotlightSection from "../components/Videocallcomponents/SpotlightSection"
import NewsletterSubscribe from "../components/usllc/NewsletterSubscribe"
export default function Videocall() {
  return (
   <>
   <Personalized/>
   <WhatYouGetSection/>
   <BookCallSteps/>
   <VideoGridMarquee/>
   <GlobeTrustSection/>
   <SpotlightSection/>
   <NewsletterSubscribe/>
   </>
  )
}
