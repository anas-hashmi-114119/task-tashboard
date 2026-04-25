import TaskInput from "./components/TaskInput";
import Header from "./components/Header";
import Footer from "./components/Footer";
function App(){

  return (
    <section className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-center items-center min-h-screen">
          <div className="w-full max-w-2xl">
            <div className="bg-gray-50 rounded-2xl shadow-lg p-6 md:p-8">
              <Header/>
              <TaskInput/>
              <Footer/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default App;