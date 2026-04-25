import Header from "./components/Header";
import Footer  from "./components/Footer";
import TaskInput from "./components/TaskInput";
function App(){

  return (
    <div className = "min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl shadow-md w-96">
        <Header/>
        <TaskInput/>
        <Footer/>
      </div>
    </div>
      
  );
}

export default App;