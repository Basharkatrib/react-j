function Card({name, des, price}){
    return(
        <div className="bg-gray-400">
           <h1 className="text-2xl font-black">{name}</h1>
           <p>{des}</p>
           <p>{price}$</p>
        </div>
    );
}
export default Card;