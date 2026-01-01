import { createContext, useState } from "react";
export const datacontext = createContext(null);

const Wrapper = (props)=>{
    // const [data,setdata] = useState("Universal Data")
    const [data,setdata] = useState([])
     
    // console.log(props.children);
    return (   
    <datacontext.Provider value = {[data,setdata]}>
        {props.children}
    </datacontext.Provider>
    );
}
export default Wrapper;

// Higher Order Functions or Components --> it is used so that we can reuse the components and can also add extra features in it 