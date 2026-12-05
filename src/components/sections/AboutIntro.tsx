import Img from "@/components/ui/Img";

/** "Our Philosophy" block on the home page. */
export default function AboutIntro() {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-grid scale-wrapper">
          <div className="about-founder-image scale-up">
            <Img src="/images/about/aboutnew2.webp" alt="Founder" sizes="(max-width: 768px) 100vw, 40vw" />
          </div>

          <div className="about-philosophy scale-up">
            <h3>Our Philosophy</h3>
            <p>
              Treating each client as a valuable guest with maximum generosity and hospitality to satisfy their needs
              and utilizing our expertise and design techniques to reach the ultimate satisfaction limit of our clients
              as well as our design. Each of our project deliveries is tailored to client specific needs. We believe
              that your success is ours. Achieving that goal comes from our team expertise and innovative unique design
              and consistent quality of work. Keeping the project on budget and definitely on schedule by delivering
              all documents and work processes according to agreement between us and our clients.
            </p>

            <div className="philosophy-quote">
              <h4>
                Imagination is more
                <br />
                important than knowledge.
              </h4>
              <span>Albert Einstein</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
