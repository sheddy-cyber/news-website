import { Provider } from 'react-redux';
import store from './store/store';
import AppContent from './AppContent';
import './styles/globals.css';

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}