import { createStore } from 'redux';


const initialState = { count: 0 };

function counterReducer(state = initialState, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

const store = createStore(counterReducer);

const countEl = document.getElementById('count');
const incBtn = document.getElementById('increment');
const decBtn = document.getElementById('decrement');

function render() {
  countEl.textContent = store.getState().count;
}

store.subscribe(render);
render();

incBtn.addEventListener('click', () => store.dispatch({ type: 'INCREMENT' }));
decBtn.addEventListener('click', () => store.dispatch({ type: 'DECREMENT' }));
