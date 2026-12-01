import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import App from './App';

jest.mock('./components/firebase', () => ({}));
jest.mock('@google-pay/button-react', () => () => null);

const desserts = [
  { id: 1, name: 'Rasmalai', price: 45, rating: '4', type: 'Milk Deserts', pic: '', quantitydisplay: '1 pc', qty: 0 },
  { id: 2, name: 'Gulab Jamun', price: 50, rating: '4.5', type: 'Fried', pic: '', quantitydisplay: '2 pc', qty: 0 },
];

beforeEach(() => {
  window.matchMedia =
    window.matchMedia ||
    (() => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }));
  global.fetch = jest.fn(() => Promise.resolve({ json: () => Promise.resolve(desserts) }));
});

const renderAt = (path) =>
  render(
    <ThemeProvider theme={theme}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </ThemeProvider>
  );

test('home page shows the brand and top-rated desserts', async () => {
  renderAt('/');
  expect(screen.getAllByText(/The Great Indian Dessert/i).length).toBeGreaterThan(0);
  expect(await screen.findByText('Gulab Jamun')).toBeInTheDocument();
});

test('menu page groups items by category', async () => {
  renderAt('/menu');
  expect(await screen.findByRole('heading', { name: /Fried/ })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Milk Deserts/ })).toBeInTheDocument();
});

test('adding to cart while signed out opens the sign-in drawer', async () => {
  renderAt('/menu');
  const [addButton] = await screen.findAllByRole('button', { name: /Add Rasmalai to cart/i });
  fireEvent.click(addButton);
  expect(await screen.findByText(/Please sign in to add items/i)).toBeInTheDocument();
  expect(screen.getByText('Welcome back')).toBeInTheDocument();
});
