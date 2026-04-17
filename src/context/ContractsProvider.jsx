import { createContext, useState } from "react";

export const ContractsContext = createContext();

const ContractsProvider = ({children}) => {

  const [contracts, setContracts] = useState([]);

  const data = {
    contracts,
    setContracts
  };

  return (
    <ContractsContext.Provider value={data}>
      {children}
    </ContractsContext.Provider>
  );
};

export default ContractsProvider;
