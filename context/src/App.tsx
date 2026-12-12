import Demo from './index'
import EffectDemo from "./EffectDemo.tsx";
import MemoDemo from "../../videos/long/learn-react-hooks-useMemo";
import CallbackDemo from "../../videos/long/learn-react-hooks-useCallback/index.tsx";

function App() {
  return (
    <>
      <h1>hello world</h1>
      <Demo />
        <EffectDemo/>
        <MemoDemo/>
        <CallbackDemo/>
    </>
  )
}

export default App