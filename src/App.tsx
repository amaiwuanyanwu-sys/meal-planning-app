import { useState } from 'react'
import './App.css'

interface Meal {
  id: string
  name: string
  day: string
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'
}

function App() {
  const [meals, setMeals] = useState<Meal[]>([])
  const [mealName, setMealName] = useState('')
  const [selectedDay, setSelectedDay] = useState('Monday')
  const [selectedMealType, setSelectedMealType] = useState<Meal['mealType']>('breakfast')

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const mealTypes: Meal['mealType'][] = ['breakfast', 'lunch', 'dinner', 'snack']

  const addMeal = () => {
    if (mealName.trim()) {
      const newMeal: Meal = {
        id: Date.now().toString(),
        name: mealName,
        day: selectedDay,
        mealType: selectedMealType
      }
      setMeals([...meals, newMeal])
      setMealName('')
    }
  }

  const deleteMeal = (id: string) => {
    setMeals(meals.filter(meal => meal.id !== id))
  }

  const getMealsForDay = (day: string) => {
    return meals.filter(meal => meal.day === day)
  }

  return (
    <div className="app">
      <header>
        <h1>Meal Planner</h1>
      </header>

      <div className="meal-form">
        <h2>Add New Meal</h2>
        <input
          type="text"
          placeholder="Meal name"
          value={mealName}
          onChange={(e) => setMealName(e.target.value)}
        />
        <select value={selectedDay} onChange={(e) => setSelectedDay(e.target.value)}>
          {daysOfWeek.map(day => (
            <option key={day} value={day}>{day}</option>
          ))}
        </select>
        <select value={selectedMealType} onChange={(e) => setSelectedMealType(e.target.value as Meal['mealType'])}>
          {mealTypes.map(type => (
            <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
          ))}
        </select>
        <button onClick={addMeal}>Add Meal</button>
      </div>

      <div className="weekly-plan">
        <h2>Weekly Meal Plan</h2>
        <div className="days-grid">
          {daysOfWeek.map(day => (
            <div key={day} className="day-card">
              <h3>{day}</h3>
              <div className="meals-list">
                {getMealsForDay(day).length === 0 ? (
                  <p className="no-meals">No meals planned</p>
                ) : (
                  getMealsForDay(day).map(meal => (
                    <div key={meal.id} className="meal-item">
                      <div>
                        <span className="meal-type">{meal.mealType}</span>
                        <span className="meal-name">{meal.name}</span>
                      </div>
                      <button onClick={() => deleteMeal(meal.id)} className="delete-btn">×</button>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
