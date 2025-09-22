import ShoppingList from './components/ShoppingList'
import ProductList from './components/ProductList'
import MenuCategories from './components/MenuCategories'
import BookList from './components/BookList'
import AnimalFilter from './components/AnimalFilter'
import StudentGroups from './components/StudentGroups'
import MessagesList from './components/MessageList'
import './App.css'

function App() {

  return (
    <>
      <div className="app">
        <div className="section">
          <ShoppingList />
        </div>
        <div className="section">
          <ProductList />
        </div>
        <div className="section">
          <MenuCategories />
        </div>
        <div className="section">
          <BookList />
        </div>
        <div className="section">
          <AnimalFilter />
        </div>
        <div className="section">
          <StudentGroups />
        </div>
        <div className="section">
          <MessagesList />
        </div>
      </div>
    </>
  )
}

export default App
