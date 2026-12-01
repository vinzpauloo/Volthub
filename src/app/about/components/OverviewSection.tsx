export default function OverviewSection() {
  return (
    <section className="py-6 md:py-8">
      <h1 className="text-3xl font-bold text-primary mb-6 text-center gradient-text">
        About VoltHub
      </h1>

     

      <p className="text-gray-700 leading-relaxed text-lg">
        <span className="font-bold text-gray-900">
          VoltHub Electronic Power Generation Services Corporation
        </span>{" "}
        (VoltHub.PH) is a DOE-accredited EV charging station provider in the
        Philippines. We build solar carports with EV chargers, supply AC and DC EV chargers and the VoltHub app and
        operator platform that helps site owners and partners run their EV
        charging stations, from driver payments and charger monitoring to
        pricing, revenue reports and settlement. We also install solar and
        battery storage for homes and businesses.
      </p>

      <p className="text-gray-700 leading-relaxed text-lg mt-4">
        <span className="font-bold text-gray-900">DOE accreditation:</span>{" "}
        The Department of Energy&apos;s EV Industry Portal lists VoltHub as an
        EVCS Provider (Service, Supplier and Operator) at National
        Accreditation Level, accreditation No.{" "}
        <a
          href="https://evindustry.ph/accreditation-details/DOE-EUMB-ANA-20260210003"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-primary underline underline-offset-4"
        >
          DOE-EUMB-ANA-20260210003
        </a>
        , valid until June 7, 2029. VoltHub was incorporated on January 17,
        2025 and is based in Bonifacio Global City, Taguig, serving clients
        across the Philippines.
      </p>

      <p className="text-gray-700 leading-relaxed text-lg mt-4">
        We provide end-to-end services, from design, engineering and
        installation to maintenance and system optimization, for commercial,
        residential and industrial clients. Our goal is to help communities and
        businesses build reliable, efficient and future-ready energy and EV
        charging infrastructure for a cleaner Philippines.
      </p>
    </section>
  );
}
