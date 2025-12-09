const MyMeaslAndIngredients = ({selectedDay, updateDay}) => {

const editMeal = (myInput, value) => {
    updateDay({
        ...selectedDay,
        [myInput]: value
    })
}

        if (!selectedDay) return <p>Plan you week ahead of time!</p>
    return(
        <div className="whole-plan">
            <div className="meal-editing">
                <input
                type="text"
                className="myInput"
                placeholder="Today is.."
                id="title"
                value={selectedDay.title}
                onChange={(e) => editMeal("title", e.target.value)}

                />

                <textarea 
                placeholder="Write your meal plan here"
                id = "mealForADay"
                value={selectedDay.mealForADay}
                onChange={(e) => editMeal("mealForADay", e.target.value)}

                />

                <textarea
                placeholder="Write the list of ingredients here"
                id= "ingredients"
                value={selectedDay.ingredients}
                onChange={(e) => editMeal("ingredients", e.target.value)}
                />
            </div>

        </div>
    )
}

export default MyMeaslAndIngredients;