
import './App.css';
import Counter from './features/demo/api/act/Counter';
import CacheApp from './features/demo/api/cache/CahceApp';
import LazyApp from './features/demo/api/lazy/LazyApp';
import UseApp from './features/demo/api/use/UseApp';
import FormExample from './features/demo/component/Form/FormExample';
import Dashboard from './features/demo/component/pages/Dashboard';
import Parent from './features/demo/component/prop/childtoparent/Parent';
import ParentUserProfile from './features/demo/component/prop/parenttochild/ParentUserProfile';
import App1 from './features/demo/hooks/actionstate/AddToCartForm';
import CounterCallback from './features/demo/hooks/callback/CounterCallback';
import Test from './features/demo/hooks/callback/Test';
import WithoutCallback from './features/demo/hooks/callback/WithoutCallback';
import MyApp from './features/demo/hooks/context/MyApp';
import UseDeferredValue from './features/demo/hooks/deferredvalue/UseDeferredValue';
import ChatApp from './features/demo/hooks/effect/chat-room/ChatApp';
import Map from './features/demo/hooks/effect/map/Map';
import MapApp from './features/demo/hooks/effect/map/MapApp';
import UseFormStatus from './features/demo/hooks/formstatus/UseFormStatus';
import UseId from './features/demo/hooks/id/UseId';
import UseInsertion from './features/demo/hooks/insertion/UseInsertion';
import UseLayoutEffect from './features/demo/hooks/layouteffect/UseLayoutEffect';
import ExpensiveComponent from './features/demo/hooks/memo/ExpensiveComponent';
import OptimisticHook from './features/demo/hooks/optimistic/OptimisticHook';
import ReducerApp from './features/demo/hooks/reducer/ReducerApp';
import UseRef from './features/demo/hooks/ref/UseRef';
import UseSyncExternalStore from './features/demo/hooks/syncexternalstore/UseSyncExternalStore';
import UseTransition from './features/demo/hooks/transition/UseTransition';

function App() {
  return (
    <div className="App">
      <h1>App</h1>
      {/* <Counter count={0}></Counter>
      <Hello name="Welcome To Demo App"></Hello>
      <Greeting name="Gaurav" age={20}></Greeting> */}
      {/* <ParentUserProfile></ParentUserProfile> */}
      {/* <Parent></Parent>
      <App1></App1> */}
      {/* <CounterCallback></CounterCallback>
      <WithoutCallback></WithoutCallback>
      <Test></Test> */}
      {/* <MyApp></MyApp> */}
      {/* <ChatApp></ChatApp> */}
      {/* <MapApp></MapApp> */}
      {/* <ExpensiveComponent number={1}></ExpensiveComponent> */}
      {/* <OptimisticHook></OptimisticHook> */}
      {/* <ReducerApp></ReducerApp> */}
      {/* <UseId></UseId> */}
      {/* <UseInsertion></UseInsertion> */}
      {/* <UseLayoutEffect></UseLayoutEffect> */}
      {/* <UseRef></UseRef> */}
      {/* <UseDeferredValue></UseDeferredValue> */}
      {/* <UseTransition></UseTransition> */}
      {/* <UseSyncExternalStore></UseSyncExternalStore> */}
      {/* <UseFormStatus></UseFormStatus> */}
      {/* <FormExample></FormExample> */}
      <Dashboard></Dashboard>

      {/*----------------------- API--------------------- */}
      {/* <CacheApp></CacheApp> */}
      {/* <Counter></Counter> */}
      {/* <LazyApp></LazyApp> */}
      {/* <UseApp></UseApp> */}

      {/** Routing **/}
    </div>
  );
}

export default App;
