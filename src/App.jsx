import { useEffect, useState } from 'react'

import './App.css'
import MyList from './MyList';
import MyMeaslAndIngredients from './MyMealsAndIngredients';
import uuid from 'react-uuid';

function App() {
 


const [mealPlans, setMealPlans] = useState(() => {
    const storedPlans = localStorage.getItem("mealPlans");
    
    if (storedPlans) {
      try {
        return JSON.parse(storedPlans);
      } catch (e) {
        console.error("Failed to parse mealPlans from localStorage:", storedPlans, e);
        return [];
      }
    }
    return [];
  });

  const [selectedDay, setSelectedDay] = useState(false);

  useEffect(() =>{
    localStorage.setItem("mealPlans", JSON.stringify(mealPlans))
  }, [mealPlans])

  const addMeal = () =>{
    const newMeal = {
      title: "Today is..",
      id: uuid(),
      mealForADay: "",
      ingredients: ""
    }
    setMealPlans([newMeal, ...mealPlans]);
    setSelectedDay(newMeal.id);
    
  }

  const deleteDay = (mealId) => {
    setMealPlans(mealPlans.filter(({id}) => id !== mealId))

  }

  const updateDay = (myUpdatedMeal) =>{
    const updatedMeals = mealPlans.map((mealPlan) => {
      if (mealPlan.id === myUpdatedMeal.id) {
        return myUpdatedMeal;
      }
      return mealPlan;
    })
    setMealPlans(updatedMeals);
  }

  const getActiveMeal = () => {
    return mealPlans.find(({id}) => id === selectedDay)
  }
  return (
    <div className='app'>
      <MyList 
      addMeal={addMeal} 
      deleteDay={deleteDay}
      selectedDay={getActiveMeal()}
      setSelectedDay={setSelectedDay}
      mealPlans={mealPlans}
      />
      <MyMeaslAndIngredients
      selectedDay={getActiveMeal}
      updateDay={updateDay}/>
    </div>
  )
}

export default App
