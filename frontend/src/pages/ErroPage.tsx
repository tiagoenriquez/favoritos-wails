import { useDispatch, useSelector } from "react-redux";
import Menu from "../components/Menu";
import type { RootState } from '../store';
import { storePage } from "../store/pageSlice";

export default function ErroPage() {
  const erro = useSelector((state: RootState) => state.erro.erro);
  const dispatch = useDispatch();

  return (
    <>
      <Menu />
      <main>
        {erro ? <h1>Erro: { erro.mensagem } </h1> : null}
        <button onClick={() => dispatch(storePage('lista'))}>Resetar</button>
      </main>
    </>
  );
}
