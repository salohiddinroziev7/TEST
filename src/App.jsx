import React from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import Catalog from "./components/Catalog";
import NewArtifacts from "./components/NewArtifacts";
import Footer from "./components/Footer";
import "./index.css";

function App() {
  return (
    <>
      <Header />
      <Banner />
      <Catalog />
      <NewArtifacts />
      <Footer />
    </>
  );
}

export default App;
