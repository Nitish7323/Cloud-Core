import { useState } from "react";

import Hero from "../Components/hero/Hero";
import HeroEnd from "../Components/hero/HeroEnd";

import Stat from "../Stats/Stat";

import Services from "../Components/services/Services";
import Pricing from "../Components/pricing/Pricing";
import DedicatedServer from "../Components/DedicatedServers/DedicatedServers";

const Home = () => {

  const [serviceSelected, setServiceSelected] =
    useState("vps");

  return (
    <>
      <Hero />

      <Stat />

      <Services
        serviceSelected={serviceSelected}
        setServiceSelected={setServiceSelected}
      />

      <Pricing
        serviceSelected={serviceSelected}
      />

      <DedicatedServer />

      <HeroEnd />
    </>
  );
};

export default Home;