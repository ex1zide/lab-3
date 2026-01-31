import React from 'react';
import './App.css';

/**
 * UserProfile Component
 * 
 * useEffect с зависимостями:
 * - Пустой массив []: эффект выполнится 1 раз при монтировании
 * - [userId]: эффект выполнится при изменении userId
 * - Cleanup функция: вызывается при размонтировании или перед новым эффектом
 */

function UserProfile({ userId }) {
  // Состояния для данных, загрузки и ошибок
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  // useEffect для загрузки данных
  React.useEffect(() => {
    console.log(`Загружаем пользователя ${userId}...`);
    
    // AbortController для отмены запроса
    const controller = new AbortController();
    const signal = controller.signal;

    // Функция загрузки
    const fetchUser = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`,
          { signal } // Передаём signal для возможности отмены
        );
        
        if (!response.ok) {
          throw new Error(`Ошибка HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Проверяем, не был ли запрос отменён
        if (!signal.aborted) {
          setUser(data);
          setLoading(false);
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          console.log(`Запрос для пользователя ${userId} отменён`);
          return;
        }
        
        if (!signal.aborted) {
          setError(err.message);
          setLoading(false);
        }
      }
    };

    fetchUser();

    // CLEANUP функция - вызывается при размонтировании или изменении userId
    return () => {
      console.log(`Cleanup: отменяем запрос для ${userId}`);
      controller.abort();
    };
  }, [userId]); // Зависимость - при изменении userId эффект перезапустится

  // Отображение загрузки
  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', fontSize: '24px' }}>
        ⏳ Загрузка пользователя {userId}...
      </div>
    );
  }

  // Отображение ошибки
  if (error) {
    return (
      <div style={{ 
        padding: '20px', 
        color: 'red', 
        backgroundColor: '#ffeeee',
        borderRadius: '10px'
      }}>
        <h3>❌ Ошибка загрузки пользователя {userId}</h3>
        <p>{error}</p>
      </div>
    );
  }

  // Отображение данных пользователя
  if (!user) {
    return <div>Нет данных</div>;
  }

  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid green',
      borderRadius: '10px',
      backgroundColor: '#f0fff0'
    }}>
      <h2>👤 {user.name}</h2>
      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Username:</strong> @{user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Телефон:</strong> {user.phone}</p>
      <p><strong>Сайт:</strong> {user.website}</p>
      
      <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#e6f3ff' }}>
        <h4>🏢 Компания:</h4>
        <p>{user.company.name}</p>
        <p style={{ fontStyle: 'italic' }}>"{user.company.catchPhrase}"</p>
      </div>
    </div>
  );
}

// Родительский компонент с навигацией
function App() {
  const [userId, setUserId] = React.useState(1);

  // Случайный пользователь (1-10)
  const randomUser = () => {
    const random = Math.floor(Math.random() * 10) + 1;
    setUserId(random);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>Lab 3.2: User Profile (useEffect)</h1>
      
      {/* Кнопки навигации */}
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setUserId(1)} style={{ margin: '5px', padding: '10px' }}>
          Пользователь 1
        </button>
        <button onClick={() => setUserId(2)} style={{ margin: '5px', padding: '10px' }}>
          Пользователь 2
        </button>
        <button onClick={() => setUserId(3)} style={{ margin: '5px', padding: '10px' }}>
          Пользователь 3
        </button>
        <button onClick={randomUser} style={{ margin: '5px', padding: '10px', backgroundColor: 'orange' }}>
          🎲 Случайный (1-10)
        </button>
      </div>

      <div style={{ marginBottom: '15px', color: 'gray' }}>
        Текущий ID: <strong>{userId}</strong>
      </div>

      {/* Компонент профиля */}
      <UserProfile userId={userId} />
    </div>
  );
}

export default App;