import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/es/integration/react';
import { store, persistor } from './src/redux/store';
import MainRouter from './src/navigation/MainRouter';
import { decode, encode } from 'base-64';

if (!global.atob) {
  global.atob = decode;
}

if (!global.btoa) {
  global.btoa = encode;
}

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <MainRouter />
      </PersistGate>
    </Provider>
  );
};

export default App;
