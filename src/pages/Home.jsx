import { Fragment } from "react";
import Landing from "../components/Landing"; // Adjust the path as necessary
import Features from "../components/Features"; // Adjust the path as necessary
import StayProductive from "../components/StayProductive"; // Adjust the path as necessary
import Testimonials from "../components/Testimonials"; // Adjust the path as necessary
import GetStarted from "../components/GetStarted"; // Adjust the path as necessary

function Home() {
  return (
    <Fragment>
      <Landing/>
      <Features/>
      <StayProductive/>
      <Testimonials/>
      <GetStarted/>
    </Fragment>

  );
}
export default Home;