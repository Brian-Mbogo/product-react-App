import ProductCard from './components/product/ProductCard';
import './App.css';

const firstName = "Alex"; // Change to your first name

function App() {
  const showImage = firstName !== "";
  const welcomeImageSrc = `${process.env.PUBLIC_URL || ''}/logo192.png`;

  return (
    <div className="App">
      <div className="container mt-5">
        <ProductCard />

        <div className="greeting-section mt-4 text-center">
          <h1>Hello, {firstName || "there"}!</h1>
          {showImage && (
            <img 
              src={welcomeImageSrc} 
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
