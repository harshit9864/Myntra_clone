import { Outlet } from "react-router";
import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { Fetchitems } from "../components/Fetchitems";
import { useSelector } from "react-redux";
import LoadingSpinner from "../components/loadingspinner";

function App() {
  const fetchstatus = useSelector((store) => store.fetchstatus);
  return (
    <>
      <Header />
      <Fetchitems />
      {fetchstatus.currentlyfetching ? <LoadingSpinner /> : <Outlet />}
      <Footer />
    </>
  );
}

export default App;
