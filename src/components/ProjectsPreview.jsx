import "./ProjectsPreview.css";
import { Link } from "react-router-dom";

const ProjectsPreview = () => {
  return (
    <section className="home-projects">

      <div className="home-projects-header">
        <h2>Our Projects </h2>
        <p>Some of our recent green transformations</p>
      </div>

      <div className="home-projects-grid">
        <img src="/images/projects/p1.png" alt="" />
        <img src="/images/projects/p2.png" alt="" />
        <img src="/images/projects/p3.png" alt="" />
        <img src="/images/projects/p4.png" alt="" />
      </div>

      <div className="home-projects-btn">
        <Link to="/garden-services">View All Projects →</Link>
      </div>

    </section>
  );
};

export default ProjectsPreview;