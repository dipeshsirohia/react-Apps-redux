import { useState } from 'react'
import Header from './Header'
import MainPage from './MainPage'
function App() {
   const [bgColor, setBgColor] = useState('white');
  const Data = {
    pages:["Tiger","Lion","Crocodile","Elephant","Cheetah"],
    blogData:[{
      heading:"National Animal",
      description:{
        des1:"Tigers are large, powerful, striped cats, primarily found in Asia. They are known for their distinctive orange coat with black stripes, which provides excellent camouflage in their natural habitats. Tigers are solitary hunters, relying on their strength and agility to stalk and ambush prey. ",
        des2:"Throughout the tiger's range, it inhabits mainly forests, from coniferous and temperate broadleaf and mixed forests in the Russian Far East and Northeast China to tropical and subtropical moist broadleaf forests on the Indian subcontinent and Southeast Asia. The tiger is an apex predator and preys mainly on ungulates, which it takes by ambush. It lives a mostly solitary life and occupies home ranges, defending these from individuals of the same sex. The range of a male tiger overlaps with that of multiple females with whom he mates. Females give birth to usually two or three cubs that stay with their mother for about two years. When becoming independent, they leave their mother's home range and establish their own."
      },
      image:"https://static.vecteezy.com/system/resources/thumbnails/036/324/708/small/ai-generated-picture-of-a-tiger-walking-in-the-forest-photo.jpg"

    },
     {
    heading: "King of the Jungle",
    name: "Lion",
    description: {
      des1:
        "Lions are large carnivorous mammals known for their strength and majestic appearance. Male lions have a prominent mane, while females do not. They live in social groups called prides, which is unique among big cats.",
      des2:
        "Lions inhabit savannas, grasslands, and open woodlands of sub-Saharan Africa. They are apex predators and hunt large herbivores such as zebras, wildebeests, and buffaloes. Females do most of the hunting, while males protect the pride's territory. Lions are also known for their powerful roar that can be heard up to 8 km away."
    },
    image:"https://www.lionstigersandbears.org/wp-content/uploads/2023/10/Lion-on-savannah-grass-illustrating-the-significance-of-mane-for-mating-dominance-and-as-health-indicators_161967581.jpg"
  },
  {
    heading: "Water Predator",
    name: "Crocodile",
    description: {
      des1:
        "Crocodiles are large aquatic reptiles known for their long jaws, sharp teeth, and armored skin. They are excellent swimmers and ambush predators that hunt by waiting motionless in water.",
      des2:
        "Crocodiles are found in tropical regions of Africa, Asia, the Americas, and Australia. They live in rivers, lakes, wetlands, and even saltwater. Their diet includes fish, birds, mammals, and occasionally larger prey. Crocodiles are ancient reptiles that have existed for millions of years, with little evolutionary change."
    },
    image:"https://www.balisafarimarinepark.com/wp-content/uploads/2022/10/GettyImages-123529247-2a29d6c-1200x900-cropped.jpg"
  },
  {
    heading: "Largest Land Animal",
    name: "Elephant",
    description: {
      des1:
        "Elephants are the largest land animals on Earth, known for their intelligence, memory, and strong social bonds. They have long trunks used for breathing, smelling, drinking, and grabbing things.",
      des2:
        "Elephants are found in Africa and Asia. African elephants are larger, with bigger ears, while Asian elephants are smaller and more docile. Elephants live in herds led by a matriarch. They feed on grasses, fruits, and bark. Sadly, they are endangered due to habitat loss and poaching for ivory."
    },
    image:"https://i.natgeofe.com/k/e7ba8001-23ac-457f-aedb-abd5f2fdda62/moms5_4x3.png"
  },
  {
    heading: "Fastest Land Animal",
    name: "Cheetah",
    description: {
      des1:
        "Cheetahs are the fastest land animals, capable of reaching speeds up to 100 km/h (62 mph). They have slender bodies, deep chests, and long legs built for explosive acceleration.",
      des2:
        "Cheetahs live in the grasslands and savannas of Africa. Unlike other big cats, they hunt during the day using their exceptional eyesight to spot prey. Their claws are non-retractable, giving them better grip while running. Despite their speed, cheetahs are vulnerable due to low genetic diversity and habitat loss."
    },
    image:"https://cdn.britannica.com/98/152298-050-8E45510A/Cheetah.jpg"
  }
  ]
}
const [data,setData]=useState(Data.blogData[0])

  return (
    <>
    <Header setBgColor={setBgColor} />
      <MainPage bgColor={bgColor} data={data} setData={setData} Data={Data} />
    
    </>
  )
}

export default App
