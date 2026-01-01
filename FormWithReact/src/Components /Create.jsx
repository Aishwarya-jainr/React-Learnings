import React from 'react'

const Create = () => {
    const [users, setusers] = useContext(usercontext);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const SubmitHandler = (data) => {
        data.id = nanoid();
        const copyusers = [...users];
        copyusers.push(data);
        setusers(copyusers);
        reset();
    };
  return (
    <div>
      <h1>React-Hook-Form</h1>
      <form onSubmit={handleSubmit(SubmitHandler)}>
      <input 
      {...register("fullname",{
        required: "input must not be empty",
      })}
      type='text'
      placeholder='fullname'
      />
       <input 
      {...register("Age",{
        required: "input must not be empty",
      })}
      type='text'
      placeholder='fullname'
      />
      <p>{errors?.fullname?.message}</p>
      <br /> 
      <button>Submit</button>
      </form>
    </div>
  )
}

export default Create
