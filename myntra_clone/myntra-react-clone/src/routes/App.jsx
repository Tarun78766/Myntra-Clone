import { Outlet } from "react-router-dom";
import Footer from "../components/footer";
import Header from "../components/header";
import FetchItems from "../components/fetchitems";
import { useSelector } from "react-redux";
import Loading from "../components/loading";


function App() {

  const fetchStatus = useSelector((store) => store.fetchStatus);
  

  return (
    <>
      <Header />
      <FetchItems></FetchItems>
      {fetchStatus.currentlyFetching ? <Loading/> : <Outlet/> }
      
      <Footer />
    </>
  );
}

export default App;
