const App = () => {
  return (
    <div>
      <input
        id='title'
        maxLength={15}
        placeholder='Search'
        disabled={false}
        className='title'
      />
    </div>
  );
};

export default App;
