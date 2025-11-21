import { Route, Switch } from "wouter"; // Importamos el enrutador de Wouter
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import MentorsPage from "./pages/MentorsPage";
import LeadsPage from "./pages/LeadsPage";
import Contact from "./pages/Contact";
import ShopPage from "./pages/ShopPage";
import Carts from "./pages/Carts";
import DetailPage from "./pages/DetailPage";
import "./App.css";
import Schedule from "./pages/SchedulePage";
import SpeakersPage from "./pages/SpeakersPage";

const App = () => {
  return (
    <div className="bg-clientLightPrimary dark:bg-clientDarkPrimary min-h-screen">
      {/* Componente Header */}
      <Header />
      {/* Componente principal de la aplicación */}
      <main>
        {/* Definimos las rutas utilizando Switch de Wouter */}
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/Shop" component={ShopPage} />
          <Route path="/Credential" component={Carts} />
          <Route path="/leads" component={LeadsPage} />
          <Route path="/mentor" component={MentorsPage} />
          <Route path="/dev/:id" component={DetailPage} />
          <Route path="/contact" component={Contact} />
          <Route path="/schedule" component={Schedule} />
           <Route path="/creators" component={SpeakersPage} />
        </Switch>
      </main>
      {/* Componente Footer */}
      <Footer />
    </div>
  );
};

export default App;
