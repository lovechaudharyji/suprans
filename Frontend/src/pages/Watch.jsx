
import React, { useRef } from "react";
import WatchShowcase from "../components/watchcomponents/WatchShowcase";
import BulkEnquiryForm from "../components/watchcomponents/BulkEnquiryForm";
import ProductCard from "../components/watchcomponents/ProductCard";
import Watchphotovideo from "../components/watchcomponents/watchphotovideo";

export default function Watch() {
  const formRef = useRef(null);

  const scrollToForm = () => {
    // scroll into view smoothly
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <WatchShowcase scrollToForm={scrollToForm} />
      <Watchphotovideo />
      
      {/* Attach ref here */}
      <div ref={formRef}>
        <BulkEnquiryForm />
      </div>

      <ProductCard />
    </>
  );
}
