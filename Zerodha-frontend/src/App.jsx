import './App.css'
function App() {
  return (
    <>
      <section style={{textAlign:"center",padding:"20px"}}>
        <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 20px",backgroundColor:"#f5f5f5"}}>
          <img src="https://zerodha.com/static/images/logo.svg" alt="logo" height="30px" width="100px"/>
          <nav style={{display:"flex",gap:"20px"}}>
            <a href="">Signup</a>
            <a href="">About</a>
            <a href="">Pricing</a>
            <a href="">Products</a>
            <a href="">Support</a>  
          </nav>
        </header>
        <img src="https://zerodha.com/static/images/landing.svg" alt="" />
        <h2>Invest in Everything</h2>
        <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
        <button id="SignUp">SignUp</button>
      </section>

    </>
  );
}

export default App
