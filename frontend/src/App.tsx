import { useSelector } from 'react-redux';
import CadastrarFavoritoPage from './pages/CadastrarFavoritoPage';
import EditarFavoritoPage from './pages/EditarFavoritoPage';
import ErroPage from './pages/ErroPage';
import ListarFavoritosPage from './pages/ListarFavoritoPage';
import NotFoundPage from './pages/NotFoundPage';
import { RootState } from './store';

function App() {
  const page = useSelector((state: RootState) => state.page.page);

  return (
    <>
      {
        page === 'cadastro' ? <CadastrarFavoritoPage /> :
        page == 'edicao' ? <EditarFavoritoPage /> :
        page === 'erro' ? <ErroPage /> :
        page === 'lista' ? <ListarFavoritosPage /> :
        <NotFoundPage />
      }
    </>
  );
}

export default App
