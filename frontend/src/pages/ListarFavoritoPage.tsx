import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { AbrirFavorito, ExcluirFavorito, ListarFavoritos } from "../../wailsjs/go/main/App";
import { dtos } from "../../wailsjs/go/models";
import Menu from "../components/Menu";
import { storeErro } from "../store/erroSlice";
import { storeFavorito } from "../store/favoritoSlice";
import { storePage } from "../store/pageSlice";

export default function ListarFavoritosPage() {
  const [favoritos, setFavoritos] = useState<dtos.FavoritoListadoDto[]>([]);
  const dispatch = useDispatch();
  dispatch(storeErro(null));

  useEffect(() => {
    listar();
  }, []);

  function listar() {
    ListarFavoritos()
      .then((result) => {
        if (result.erro) {
          dispatch(storeErro(result.erro));
          dispatch(storePage("erro"));
        } else if (result.favoritos) {
          setFavoritos(result.favoritos);
        }
      });
  }

  listar();

  function abrir(url: string) {
    AbrirFavorito(url)
  }

  function editar(favorito: dtos.FavoritoListadoDto) {
    dispatch(storeFavorito(favorito));
    dispatch(storePage("edicao"));
  }

  function excluir(id: number) {
    ExcluirFavorito(id)
      .then(() => listar());
  }

  return (
    <>
      <Menu />
      <main>
        <h1>Lista de Favoritos</h1>
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>URL</th>
              <th colSpan={3}></th>
            </tr>
          </thead>
          <tbody>
            {favoritos.map((favorito) => (
              <tr key={favorito.id}>
                <td>{ favorito.nome }</td>
                <td>{ favorito.url }</td>
                <td>
                  <button
                    title="Abre o favorito no navegador padrão"
                    onClick={() => abrir(favorito.url)}
                  >
                    🌐
                  </button>
                </td>
                <td>
                  <button
                    title="Atualiza favorito"
                    onClick={() => editar(favorito)}
                  >
                    ✏️ 
                  </button>
                </td>
                <td>
                  <button
                    title="Exclui favorito"
                    onClick={() => excluir(favorito.id)}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </>
  );
}
