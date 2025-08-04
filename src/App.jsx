import React, { useState, useEffect } from 'react';
import Search from './components/Search';
import FoodList from './components/FoodList';
import Nav from './components/Nav';
import Container from './components/Container';
import InnerContainer from './components/InnerContainer';
import FoodDetail from './components/FoodDetail';
import style from './styles/App.module.css';

function App() {
  const [foodItems, setFoodItems] = useState([]);
  const [foodId, setFoodId] = useState("");

  return (
    <div>
      <Nav />
      <Search foodItems={foodItems} setFoodItems={setFoodItems} />
      <Container>
        <InnerContainer>
          <FoodList foodItems={foodItems} setFoodItems={setFoodItems} setFoodId={setFoodId} />
        </InnerContainer>
        <InnerContainer>
          <FoodDetail foodId={foodId} />
        </InnerContainer>
      </Container>
    </div>
  );
}

export default App;
