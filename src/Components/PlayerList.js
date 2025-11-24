import players from "../players";
import Player from "./Player"


const PlayerList = () => {
  return players.map((el, i, t) =>  {
    return (<Player el={el}/>)
  } )
};
export default PlayerList;
