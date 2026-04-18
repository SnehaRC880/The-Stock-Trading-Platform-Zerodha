import React, {useState} from "react";
import BuyActionWindow from "./BuyActionWindows";

const GeneralContext = React.createContext({
    openBuyWindow: (uid) => {},
    closeBuyWindow: ()  => {},
 });

 export const GeneralContextProvider = (props) => {
    const[isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
    const[selectedStockUID, setselectedStockUID] = useState("");

    const handleOpenBuyWindow = (uid) => {
        setIsBuyWindowOpen(true);
        setselectedStockUID(uid);
    };

    const handleCloseBuyWindow = () => {
        setIsBuyWindowOpen(false);
        setselectedStockUID("");
    };

    return (
        <GeneralContext.Provider
         value={{
            openBuyWindow: handleOpenBuyWindow,
            closeBuyWindow:handleCloseBuyWindow ,
         }}
         >
          {props.children}
          {isBuyWindowOpen && <BuyActionWindow uid={selectedStockUID} />}
          
         </GeneralContext.Provider>
    );
 };

 export default GeneralContext;