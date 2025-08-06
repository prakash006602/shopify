import React from 'react'


const Cars = () => {
    const data =[
  {
    "type": "car",
    "brand": "Audi",
    "model": "A8 L",
    "category": "luxury sedan",
    "pricePerDay": 250,
    "description": "Premium full-size luxury sedan with spacious interior and quattro all-wheel drive.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "BMW",
    "model": "7 Series",
    "img":"https://i.pinimg.com/736x/5b/06/1e/5b061ee75f7f0b56b7e4954e0dfd37ad.jpg",
    "category": "luxury sedan",
    "pricePerDay": 240,
    "description": "Flagship BMW sedan offering advanced technology and superior ride comfort.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Mercedes-Benz",
    "model": "S-Class",
    "category": "luxury sedan",
    "pricePerDay": 270,
    "description": "Benchmark of luxury with cutting-edge safety and infotainment features.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Porsche",
    "model": "Panamera",
    "category": "luxury sports sedan",
    "pricePerDay": 300,
    "description": "A performance sedan with Porsche DNA and premium comfort.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Jaguar",
    "model": "XJ",
    "category": "luxury sedan",
    "pricePerDay": 220,
    "description": "British luxury with a dynamic driving experience and elegance.",
    "year": 2022
  },
  {
    "type": "car",
    "brand": "Lexus",
    "model": "LS 500",
    "category": "luxury sedan",
    "pricePerDay": 230,
    "description": "Japanese luxury at its finest, offering refinement and tech.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Rolls-Royce",
    "model": "Ghost",
    "category": "ultra luxury",
    "pricePerDay": 1000,
    "description": "Exquisite craftsmanship and ultimate exclusivity.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Bentley",
    "model": "Flying Spur",
    "category": "ultra luxury",
    "pricePerDay": 950,
    "description": "Luxurious and powerful grand touring sedan.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Tesla",
    "model": "Model S Plaid",
    "category": "electric luxury",
    "pricePerDay": 280,
    "description": "Blazing-fast electric luxury sedan with cutting-edge tech.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Maserati",
    "model": "Quattroporte",
    "category": "luxury sedan",
    "pricePerDay": 260,
    "description": "Italian style and performance in a luxury package.",
    "year": 2023
  },

  {
    "type": "car",
    "brand": "BMW",
    "model": "X7",
    "category": "luxury SUV",
    "pricePerDay": 280,
    "description": "Flagship BMW SUV with third-row seating and luxury features.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Audi",
    "model": "Q8",
    "category": "luxury SUV",
    "pricePerDay": 260,
    "description": "Sporty, luxurious coupe-style SUV with quattro drive.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Land Rover",
    "model": "Range Rover",
    "category": "luxury SUV",
    "pricePerDay": 300,
    "description": "A go-anywhere SUV with unmatched luxury and refinement.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Lamborghini",
    "model": "Urus",
    "category": "luxury sports SUV",
    "pricePerDay": 600,
    "description": "Super SUV with the heart of a supercar.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Mercedes-Benz",
    "model": "GLE 63 S AMG",
    "category": "luxury performance SUV",
    "pricePerDay": 320,
    "description": "Luxury SUV with AMG performance and refinement.",
    "year": 2023
  },

  {
    "type": "car",
    "brand": "Porsche",
    "model": "911 Carrera",
    "category": "sports coupe",
    "pricePerDay": 450,
    "description": "Iconic sports car with timeless design and thrilling drive.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Ferrari",
    "model": "Roma",
    "category": "luxury grand tourer",
    "pricePerDay": 900,
    "description": "Elegant and fast GT with Italian flair.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Aston Martin",
    "model": "DB11",
    "category": "grand tourer",
    "pricePerDay": 850,
    "description": "British GT masterpiece blending power and grace.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "McLaren",
    "model": "GT",
    "category": "luxury performance",
    "pricePerDay": 950,
    "description": "Exotic styling with daily drivability and supercar DNA.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "Genesis",
    "model": "G90",
    "category": "luxury sedan",
    "pricePerDay": 210,
    "description": "South Korean luxury with impressive design and value.",
    "year": 2023
  },
  {
    "type": "car",
    "brand": "GenesPRASADis",
    "model": "G90",
    "category": "luxury sedan",
    "pricePerDay": 210,
    "description": "South Korean luxury with impressive design and value.",
    "year": 2023
  }


  // 30 more similar cars can be added to reach 50
]


  return (
    <div className="Container p-5">
      <div className="text-center mb-5">
{/* <h1> {data.length}+ Cars</h1> */}
<div className="row">
    {
        data.map((car,Index)=>{
           return(
            <div key={Index } className="col-md-4 mb=3">  
            <div className="card p-3 mb-3">
                <img src={car.img} alt=""/>
                <h4 className='card-title'>{car.type}</h4>
                <p className="card-text">{car.brand}</p>
                <p className="card-text">{car.model}</p>
                <p className="card-text">{car.pricePerDay}</p>
                <p className="card-text">{car.description}</p>
                <p className="card-text">{car.year}</p>
            </div>
   </div>
           ) 
        })
    }
</div>



      </div>
    </div>
  )
}

export default Cars
