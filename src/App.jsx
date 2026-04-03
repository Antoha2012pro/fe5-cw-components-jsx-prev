import './App.css';
import recipies from './recipies.json';
import RecipesList from './components/RecipesList';


function App() {
  return (
    <div>
      <RecipesList arr={recipies} />
    </div>
  );
}

export default App;
