import { Suspense } from "react";
import Footer from "./components/Footer";
import IssuesManagement from "./components/IssuesManagement";
import Navbar from "./components/navbar";

const fetchIssues = async () => {
  const result = await fetch('/data.json');
  return result.json();
};

function App() {
  const fetchPromise = fetchIssues();
  return (
    <div>
      <Navbar></Navbar>
      <Suspense>
        <IssuesManagement fetchPromise={fetchPromise}></IssuesManagement>
      </Suspense>
      <Footer></Footer>
    </div>
  );
}

export default App;
