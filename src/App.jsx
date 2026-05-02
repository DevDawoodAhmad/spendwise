import './app.css'
import Summarycard from './Summary_card.jsx'
import TransactionForm from './TransactionForm.jsx'
function App() {
  return (
    <div className='app-container'>
      <header className="app-header">
        <h1>SpendWise</h1>
        <p>Your beautiful personal finance tracker</p>
      </header>

      <div className="summary-grid">
        <Summarycard title="Income" value="9000"></Summarycard>
        <Summarycard title="Expense" value="2500"></Summarycard>
        <Summarycard title="Balance" value="6500"></Summarycard>
      </div>

      <div className="main-content">
        <TransactionForm onAddTransaction={(tx) => console.log('App received new transaction:', tx)} />
      </div>
    </div>
  )
}

export default App;