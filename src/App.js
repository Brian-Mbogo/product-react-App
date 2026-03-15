import ProductCard from './components/product/ProductCard';
import './App.css';
import welcomeImage from './assets/welcome.svg';

const firstName = "Alex"; // Change to your first name

function App() {
  const showImage = firstName !== "";

  return (
    <div className="App">
      <div className="container mt-5">
        <ProductCard />

        <div className="greeting-section mt-4 text-center">
          <h1>Hello, {firstName || "there"}!</h1>
          {showImage && (
            <img 
              src={welcomeImage} 
              alt="Welcome" 
              className="welcome-img"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
