import Img from "@/components/ui/Img";
import { permitGroups } from "@/data/services";

export default function PermitServices() {
  return (
    <section className="process process-border-top pt-70 pb-70 white-bg">
      <div className="container-lg">
        <div className="row gutter-60 align-items-center">
          <div className="col-12 col-xl-6">
            <div className="process__thumb scale-up">
              <Img src="/images/permit.webp" alt="Engineering permit services" className="flip-img" sizes="(max-width: 1200px) 100vw, 50vw" />
            </div>
          </div>
          <div className="col-12 col-xl-6">
            <div className="process__wrapper">
              <div className="process__intro fade-up">
                <h4 className="title-animation title-lg-sm mt-0 mb-10 fw-5">Engineering Permit Services</h4>
              </div>
              <div className="process__content">
                <div className="process__inner">
                  <div className="process__inner-left fade-up">
                    <div className="process__inner-left-tab-wrapper">
                      {permitGroups.map((group, i) => (
                        <div key={group.title} className="proces__inner-left-tab active">
                          <div className="process__inner-left-intro">
                            <h5 className={i > 0 ? "mt-20" : undefined}>{group.title}</h5>
                          </div>
                          <div className="process__inner-left-content">
                            <ul>
                              {group.items.map((item) => (
                                <li key={item}>
                                  <span className="text-lg">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
