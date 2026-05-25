import { Counter } from './components/Counter/Counter.tsx';
import { NameGreeting } from './components/NameGreeting/NameGreeting.tsx';

function App() {
  return (
    <div className="App">
      <NameGreeting />
      <Counter />
      <Counter />
      <Counter />
    </div>
  );
}

export default App
