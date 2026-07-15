import certifications from "../data/certifications";
import SectionHeading from "./common/SectionHeading";
import CertificateCard from "./common/CertificateCard";

function Certifications() {
  return (
    <section
      id="certifications"
      className="py-24 bg-gradient-to-b from-white to-slate-50"
    >
      <div className="max-w-7xl mx-auto px-8">

        <SectionHeading
          subtitle="CERTIFICATIONS"
          title="Certifications & Learning"
          description="Committed to continuous learning through industry-recognized certifications and professional development."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {certifications.map((certificate) => (
            <CertificateCard
              key={certificate.title}
              certificate={{
                title: certificate.title,
                organization: certificate.issuer,
                date: certificate.date,
              }}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;