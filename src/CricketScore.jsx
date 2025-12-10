import React, { useEffect, useState } from 'react'
import Image from './assets/cricket.jpg'


function CricketScore() {
    const [score,SetScore]=useState(0)
    const [balls,SetBalls]=useState(0)
    const [wickets,SetWickets]=useState(0)
    const [overs,SetOvers]=useState(0)
        const [total,SetTotal]=useState("")
    useEffect(()=>{
        if(balls>=6){
       SetOvers(overs+1)
       SetBalls(0)
        }
    },[balls])
    const AddScore=(runs)=>{
        SetScore(score+runs)
        SetBalls(balls+1)
    }
       
 const handleWicket=()=>{
    SetWickets(wickets+1)
     if(wickets==10){
    }
 }
 useEffect(()=>{
    if(wickets>=10){
     SetScore(0)
     SetBalls(0)
     SetOvers(0)
     setTimeout(()=>{
     SetTotal(score)
        },2000)
     setTimeout(()=>{
     SetWickets(0)
        },1000)
    }
    
 },[wickets])

  return (
    <>
    <h1 className='one'>CricketScore Board</h1>
    <div>
      <h2>Score:{score}</h2>
      <h2>Balls:{balls}</h2>
      <h2>Wickets:{wickets}</h2>
      <h2>Overs:{overs}</h2>
    </div>
    <div>
      <h3>Total Runs:{total}</h3>
    </div>
    <div className='btn'>
        <button onClick={()=>AddScore(1)}>1 Runs</button>
        <button onClick={()=>AddScore(2)}>2 Runs</button>
        <button onClick={()=>AddScore(3)}>3 Runs</button>
        <button onClick={()=>AddScore(4)}>4 Runs</button>
        <button onClick={()=>AddScore(6)}>6 Runs</button>
    </div>
    <br/>
    <div className='btn1'>
         <button className='btn2' onClick={handleWicket}>Wicket</button>
    </div>
    <br/>
    <img src={Image} className='img'/>
    </>
  );
}

export default CricketScore