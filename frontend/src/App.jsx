import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Parking Lot Allocation System</h1>
        </header>
        <Routes>
          <Route path="/" element={<div>Welcome!</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
