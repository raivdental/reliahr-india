import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ApplyForm from "@/components/ApplyForm";

export const metadata = {
  title: "Apply — relia careers",
  description: "Apply to work with leading North American companies through Relia. No fees, ever.",
};

export default function ApplyPage() {
  return (
    <main>
      <Nav />
      <section className="apply-hero">
        <div className="wrap">
          <span className="eyebrow on-navy">Careers at Relia</span>
          <h1>Apply to <em>relia.</em></h1>
          <p>One application is all it takes. Tell us about yourself and our team will take it from there — no fees, ever.</p>
        </div>
      </section>
      <section className="apply-body">
        <div className="wrap narrow">
          <ApplyForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
