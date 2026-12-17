/** Entry point of the 404 page in the browser. */
import { mountPage } from './lib/mountPage';
import { NotFoundPage } from './pages/NotFoundPage';
import './styles/not-found-page.css';

mountPage(<NotFoundPage />);
