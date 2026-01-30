/**
 * @format
 */
import 'react-native-gesture-handler';
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
console.log('Running JS Engine:', global.HermesInternal ? 'Hermes' : 'JSC');
AppRegistry.registerComponent(appName, () => App);
