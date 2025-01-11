import 'instantsearch.css/themes/satellite.css';
import './App.css';
import { Search } from './components/Search';

const App = () => {
  return (
    <>
      <div className="flex items-center justify-center bg-gray-100">
        <h1 className="text-4xl font-extrabold p-4">Search My Discord</h1>
      </div>
      <Search />
    </>
  );
};

export default App;
