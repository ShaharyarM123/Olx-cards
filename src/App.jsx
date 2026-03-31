
import Card from './components/Card'
import './App.css'


function App() {
  return (  
    <>
      <h1 className='main-title'>
        Mobile Phones
      </h1>
      
      <div className="cards-container">
        {/* Card 1 - Iphone */}

        <Card
        imageUrl="https://images.olx.com.pk/thumbnails/604320898-800x600.webp"
        price = "Rs 1.14 Lac"
        title="Iphone 13 128GB Pta"
        subtitle="Brand New"
        location="RehmanBad, Rawalpindi"
        timeago="2 weeks ago"
        />

        {/* Card 2 - One plus */}
        <Card
        imageUrl="https://images.olx.com.pk/thumbnails/599152800-800x600.webp"
        price="Rs 20,00"
        title="Oppo Find X9 Pro"
        subtitle="New"
        location="Chowk Kumharanwala, Multan"
        timeago="4 weeks ago"
        />

        {/* Card 3 - Infinx */}

        <Card
        imageUrl="https://images.olx.com.pk/thumbnails/595114576-800x600.webp"
        price="Rs 39,999"
        title="Infinix 13T"
        subtitle="New"
        location="Gulshan-e-Iqbal, Karachi"
        timeago="1 month ago"
        banner="Best Seller"
        financing={{
          advance : "10,000",
          monthly : "6,400"
        }}
        
        
        
        
        
        
        
        
        
        />


        
        
        
        
        
        
        
        
        
        

      </div>
    </>
  )
}

export default App
