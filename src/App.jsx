import React from "react"; 
import { useState } from "react";
import "./index.css";


function App() {
  
  const faqs = [
    {
      title:'WHerer are these chairs asssembled?',
      text:"Lorem ipsum feuifheufheufiefuehfuehfeiffejfief"
    },
    {
      title:'WHerer are these chairs asssembled?',
      text:"Lorem ipsum feuifheufheufiefuehfuehfeiffejfief"
    },
    {
      title:'WHerer are these chairs asssembled?',
      text:"Lorem ipsum feuifheufheufiefuehfuehfeiffejfief"
    }
  ]

  return (
    <>
      <Accordion data={faqs}/>
    </>
  )
} 

function Accordion({data}){
  return <div className='accordioan'>
    {data.map((el,i)=>(
      <AccordionItem title={el.title} text={el.text} num={i}/>))}
  </div>
}
function AccordionItem ({num,title,text}){
  return <div className="item">
    <p className='number'>{num < 9 ? `0${num+1}` :  num + 1}</p>
    <p className='text'>{title}</p>
    <p className='icon'>-</p>
    <div className='content-box'>{text}</div>
  </div>
}
export default App
