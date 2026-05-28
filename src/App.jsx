import Tabs from './Tabs';

function App() {
  
  const styles = {
    main: {
      padding: '20px',
    },
    title: {
      color: '#5C6AC4'
    },
  };

  return (
    <div style={styles.main}>
      <Tabs />
    </div>
  )
}

export default App
