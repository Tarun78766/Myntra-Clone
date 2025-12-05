import { useSelector } from "react-redux";
import HomeItem from "../components/homeItems";

const Home = () =>{

  const items=useSelector( (store) => store.items);
  // console.log(items);
  

  return <main>
        <div className="items-container">
          {items.map( item =>
            <HomeItem item={item} key={item.id}/>
          )}
          
        </div>
      </main>
}
export default Home;