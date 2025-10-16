import { useDispatch } from "react-redux";
import { storePage } from "../store/pageSlice";

export default function Menu() {
  const dispatch = useDispatch();

  return (
    <header>
      <button onClick={() => dispatch(storePage('lista'))}>Listar favoritos</button>
      <button onClick={() => dispatch(storePage('cadastro'))}>Cadastrar favorito</button>
    </header>
  );
}
