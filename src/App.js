import './App.css';
import TextForm from './components/TextForm';

function App() {
  return (
    <div className="App">
      <TextForm heading="Heading2"/>
    </div>
  );
}

export default App;

//To keep the content of he text area as a variable we will have to use State concept. Jaise hi ye variable update ho, jaha jaha wo variable use ho rha h wo bhi update ho.
