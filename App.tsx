import React from 'react';
import { RootNavigator } from '@Navigation';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from '@Redux';
import { PaperProvider } from 'react-native-paper';
import { theme } from './App/Theme';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
const App: React.FC = () => {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
    <ReduxProvider store={store}>
      <PaperProvider theme={theme as any}>
        <RootNavigator />
      </PaperProvider>
    </ReduxProvider>
    </GestureHandlerRootView>
  );
};

export default App;
