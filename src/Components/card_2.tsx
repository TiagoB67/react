//Always use tsrfc not tsrafc
import styles from './card_2.module.css'

type Props = {
title: string,
text: string,
image: string
}

  const words = ["Chocolate", "Vanilla", "Strawberry", "Caramel", "Banana", "Cookies", "Mint", "Peanut", "Cinnamon", "Blueberry"]

export default function Sweets({title, text, image}: Props) {
  const random = Math.random();
  const randomWords = words[Math.floor(random * words.length)]
  return (
     <div className={styles.candy}> 
        <h2>{title}</h2>
        <img src={image + "?" + random} />
        <p>{text}</p>
        <p>{random}</p>
        <p>{randomWords}</p>
      </div>
  )
}