import React from 'react';
import './App.css';

/**
 * StepCounter Component
 * 
 * PROPS vs STATE пояснение:
 * 
 * PROPS (initialValue, step) - данные от родителя к ребенку.
 * Только для чтения! Ребенок не может изменить props.
 * Используются для настройки компонента.
 * 
 * STATE (count, history, operationCount) - данные компонента.
 * Можно изменять через setState. Изменение вызывает перерисовку.
 */

function StepCounter({ initialValue = 0, step = 1 }) {
  // useState возвращает [текущее_значение, функция_для_изменения]
  const [count, setCount] = React.useState(initialValue);
  const [history, setHistory] = React.useState([initialValue]);
  const [operationCount, setOperationCount] = React.useState(0);

  // Увеличиваем счетчик
  const increment = () => {
    const newCount = count + step;
    setCount(newCount);
    // Добавляем в историю
    setHistory([...history, newCount]);
    // Увеличиваем счетчик операций
    setOperationCount(operationCount + 1);
  };

  // Уменьшаем счетчик
  const decrement = () => {
    const newCount = count - step;
    setCount(newCount);
    setHistory([...history, newCount]);
    setOperationCount(operationCount + 1);
  };

  // Сброс всего
  const reset = () => {
    setCount(initialValue);
    setHistory([initialValue]);
    setOperationCount(0);
  };

  // Берем последние 5 значений
  const lastFive = history.slice(-5);

  return (
    <div style={{ 
      border: '2px solid blue', 
      padding: '20px', 
      margin: '20px',
      borderRadius: '10px'
    }}>
      <h2>Счетчик (шаг: {step})</h2>
      
      {/* Текущее значение */}
      <div style={{ fontSize: '48px', margin: '20px' }}>
        {count}
      </div>

      {/* Кнопки управления */}
      <button onClick={decrement} style={{ margin: '5px', padding: '10px' }}>
        -{step}
      </button>
      <button onClick={increment} style={{ margin: '5px', padding: '10px' }}>
        +{step}
      </button>
      <button onClick={reset} style={{ margin: '5px', padding: '10px', backgroundColor: 'red', color: 'white' }}>
        Сброс
      </button>

      {/* Статистика */}
      <div style={{ marginTop: '20px', backgroundColor: '#f0f0f0', padding: '10px' }}>
        <p><strong>Всего операций:</strong> {operationCount}</p>
        <p><strong>Последние 5 значений:</strong> {lastFive.join(', ')}</p>
        <p><strong>Вся история ({history.length}):</strong> {history.join(' → ')}</p>
      </div>
    </div>
  );
}

// Родительский компонент - рендерит два счетчика
function App() {
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Lab 3.1: Step Counter</h1>
      
      {/* Первый счетчик: начало с 0, шаг 1 */}
      <StepCounter initialValue={0} step={1} />
      
      {/* Второй счетчик: начало с 10, шаг 5 */}
      <StepCounter initialValue={10} step={5} />
    </div>
  );
}

export default App;