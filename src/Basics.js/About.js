import React, { useEffect, useState } from 'react'
import axios from 'axios'
const About = () => {
  const[users,setUsers ]= useState([]);
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
    .then((res)=> setUsers(res.data)  )
    .catch((err) => console.error("Error fetching data:", err));
  })
  return (
    <div className ="container p-5">
      <h1>Basic read</h1>
      <ul>{
        users.map((user,index)=>{
          return(
            <li key={index} className="list-group-item">
              <h2>{user.name}</h2>
              <p>{user.email}</p>
              <p>{user.phone}</p>
              <p>{user.website}</p>
              <p>{user.address.city}</p>
              <p>{user.company.name}</p>
              <p>{user.company.catchPhrase}</p>
              <p>{user.company.bs}</p>
              <p>{user.address.street}</p>
              <p>{user.address.suite}</p>
              <p>{user.address.zipcode}</p>
              <p>{user.address.geo.lat}</p>
              <p>{user.address.geo.lng}</p>
              <p>{user.username}</p>
              <p>{user.id}</p> 
              <p>{user.email}</p>
              <p>{user.website}</p>
              <p>{user.phone}</p>
            </li>
          )
        })
        
        
        }</ul>
      
    </div>
  )
}

export default About
