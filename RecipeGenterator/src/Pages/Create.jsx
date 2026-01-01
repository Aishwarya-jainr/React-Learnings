import React from 'react'
import { useForm } from 'react-hook-form'

const CreateRecipe = () => {
  const{
    register,
    handleSubmit,
    reset,
    formState:{errors},
  }=useForm();
  return (
    <form>
      <input 
      {...register("image")}
      type='url'
      placeholder='Recipe image url'
      />
      <input 
      {...register("title")}
      type='text'
      placeholder='Recipe title'
      />
      <input 
      {...register("chef")}
      type='url'
      placeholder='Who is the Chef?'
      />
      <textarea
      {...register("desc")}
      placeholder='Recipe description here...'
      >
      </textarea>
      <textarea
      {...register("ingr")}
      placeholder='recipe ingredients here (seperated by comma)...'
      >
      </textarea>
      <textarea
      {...register("inst")}
      placeholder='recipe instructions here (seperated by comma)...'
      >
      </textarea>
      <select 
      {...register("category")}
      >
        <option value="breakfast">Breakfast</option>
        <option value="lunch">Lunch</option>
        <option value="supper">Supper</option>
        <option value="dinner">Dinner</option>
      </select>
      <button>Create Recipe</button>
    </form>
  )
}

export default CreateRecipe