//Always use tsrfc not tsrafc
import { useState } from 'react'
import styles from './card_2.module.css'

type Props = {
title: string,
text: string,
image: string
}

  const words = ["Chocolate", "Vanilla", "Strawberry", "Caramel", "Banana", "Cookies", "Mint", "Peanut", "Cinnamon", "Blueberry"]

export default function Sweets({title, text, image}: Props) {
  const [counter, setCounter] = useState(0)
  const [random, setRandom] = useState(Math.random)
  const [randomwords, setRandomwords] = useState(words[Math.floor(Math.random() * words.length)])
 
  return (
     <div className={styles.candy} onClick={()=>{
      let newValue = counter + 1;
      setCounter(newValue);
      console.log(counter);
     }} >
        <h2>{title}</h2>
        <img src={image + "?" + random} />
        <p>{text}</p>
        <p>{random}</p>
        <button onClick={()=>{setRandom(Math.random)}}>Change Image</button>
        <p>{randomwords}</p>
        <button onClick={()=>{setRandomwords(words[Math.floor(Math.random() * words.length)])}}>Change Flavor</button>
        <p>Amount of Clicks: {counter}</p>
      </div>
  )
}