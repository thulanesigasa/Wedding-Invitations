export default function CityArtwork(){
 return <div className="city-art" role="img" aria-label="Original geometric Johannesburg-inspired city poster with a vermilion sun and black architectural silhouettes">
  <div className="sun"/>
  <div className="skyline">
   <div className="building block-a"><div className="windows">{Array.from({length:12},(_,i)=><i key={i}/>)}</div></div>
   <div className="building block-b"><div className="windows">{Array.from({length:15},(_,i)=><i key={i}/>)}</div></div>
   <div className="building block-c"><div className="spire"/><div className="windows">{Array.from({length:12},(_,i)=><i key={i}/>)}</div></div>
   <div className="building block-d"><div className="windows">{Array.from({length:12},(_,i)=><i key={i}/>)}</div></div>
   <div className="building block-e"><div className="windows">{Array.from({length:6},(_,i)=><i key={i}/>)}</div></div>
  </div>
  <div className="street"><i/><i/><i/></div>
  <span className="art-location">Johannesburg</span><span className="art-date">16.10.27</span>
 </div>;
}
