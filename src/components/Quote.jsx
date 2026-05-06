import {useState , useEffect} from 'react'

function Quote() {
   const[loading, setLoading] = useState(true); 
   const[quotes, setQuotes] = useState([]);

   async function getQuoteList() {
     try {
        setLoading(true);
        const res = await fetch("https://api.freeapi.app/api/v1/public/quotes");
        const data = await res.json();
        console.log(data.data.data)
        setQuotes(
           data?.data?.data.sort(() => Math.random() - 0.5)
       );
     }catch(err){
        console.log(err)
     } finally{
        setLoading(false)
     }
   } 

     useEffect(() => {
        getQuoteList()
     },[])
    
  return (
    <div>
    {loading ? (
        <p>Loading...</p>
    ) : (
    <div className='cards'>
    {quotes.map((quote) => (
    <div className='card' key={quote._id}>
        <h2 className='Author'>{quote.author}</h2>
        <p className='content'>{quote.content}</p>
    </div>  
    ))}
     <button onClick={getQuoteList}>Next Quotes</button>
    </div>
  )} 
  </div>
  )
}


export default Quote
