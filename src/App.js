import FieldSidebar from "./components/FieldSidebar";
import FormCanvas from "./components/FormCanvas";
import Header from "./components/Header";

function App() {
  return (
    <div>
      <Header/>
      <div style={{ display: "flex", gap: "20px" }}>
        <FieldSidebar />
        <FormCanvas />
        </div>
    </div>
  );
}

export default App;
