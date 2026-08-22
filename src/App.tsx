import Home from './pages/Home'
import NoInetrnet from './components/errors/NoInetrnet';
import useOnlineStatus from './hooks/useOnlineStatus';

function App() { 

  const { isOnline } = useOnlineStatus();

  return (
    <main>        
      { isOnline ? <Home/> : <NoInetrnet/> }
    </main>
  )
}

export default App
