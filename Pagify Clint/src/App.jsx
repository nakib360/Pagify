import axios from "axios"
import { useEffect } from "react";
import { useState } from "react";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/photoCards?page=4&limit=12")
    // axios.get("https://api.unsplash.com/photos?client_id=fFj1uZZu1T8e0lczB4KEDFa42UGB-hGwoEhMCP-4Bq4&per_page=30&page=1")
      .then(res => {
        setData(res.data.data)
        console.log(res.data)
      });
  }, []);

  return (
    <>
      <div className="p-5">
        <div className="grid grid-cols-3 gap-3">
          {
            data.map(cardContent => {
              return <div key={cardContent.id} className="space-y-4">
                <img className="w-130 h-80 object-cover" src={cardContent.urls.regular} alt="" />
                <div className="flex items-start gap-3">
                  <img className="rounded-full" src={cardContent.user.profile_image.small} alt="" />
                  <p>{cardContent.alt_description}</p>
                </div>
              </div>
            })
          }
        </div>
      </div>
    </>
  )
}

export default App
