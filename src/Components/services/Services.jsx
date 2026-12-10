import { services } from "./ServicesData";
import ServiceCard from "./ServiceCard";

const Services = ({
  serviceSelected,
  setServiceSelected,
}) => {

  return (

    <section className="py-24">

      <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">

        {services.map((service) => (

          <ServiceCard
            key={service.id}
            service={service}
            serviceSelected={serviceSelected}
            setServiceSelected={setServiceSelected}
          />

        ))}

      </div>

    </section>

  );
};

export default Services;